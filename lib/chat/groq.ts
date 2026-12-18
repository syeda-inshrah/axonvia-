// Minimal Groq chat client: Groq's API is OpenAI-compatible, so plain fetch + server-sent events is all the chat
// route needs (no SDK dependency). Server-only: the API key is sent in the Authorization header and never leaves
// the server.

export const GROQ_CHAT_URL = 'https://api.groq.com/openai/v1/chat/completions'

export type GroqMessage = { role: 'system' | 'user' | 'assistant'; content: string }

export interface GroqChatRequest {
  apiKey: string
  model: string
  messages: GroqMessage[]
  maxCompletionTokens: number
  /** For reasoning models (openai/gpt-oss-*): how much hidden reasoning to do before answering. */
  reasoningEffort?: 'low' | 'medium' | 'high'
  signal?: AbortSignal
}

/** A non-2xx response from Groq, with the details needed to classify it (never the key). */
export class GroqApiError extends Error {
  readonly status: number
  readonly type?: string
  readonly code?: string
  /** Seconds, from the retry-after header Groq sends with a 429. */
  readonly retryAfter?: number

  constructor(init: { status: number; message: string; type?: string; code?: string; retryAfter?: number }) {
    super(init.message)
    this.name = 'GroqApiError'
    this.status = init.status
    this.type = init.type
    this.code = init.code
    this.retryAfter = init.retryAfter
  }
}

export type GroqStreamEvent = { text: string; finishReason?: string | null }

async function toApiError(response: Response): Promise<GroqApiError> {
  let message = `${response.status} ${response.statusText}`.trim()
  let type: string | undefined
  let code: string | undefined
  try {
    const body = (await response.json()) as { error?: { message?: string; type?: string; code?: string } }
    if (body.error?.message) message = body.error.message
    type = body.error?.type
    code = body.error?.code
  } catch {
    // Not JSON: keep the status line.
  }
  // Seconds; "0" is valid (retry now), so only a missing or non-numeric header counts as unknown.
  const header = response.headers.get('retry-after')
  const seconds = header === null || header.trim() === '' ? NaN : Number(header)
  const retryAfter = Number.isFinite(seconds) && seconds >= 0 ? seconds : undefined
  return new GroqApiError({ status: response.status, message, type, code, retryAfter })
}

/**
 * Streams a chat completion from Groq, yielding answer text as it arrives. Reasoning text is excluded
 * (include_reasoning: false), so only the visible answer is yielded. Throws GroqApiError for API errors.
 */
export async function* streamGroqChat(request: GroqChatRequest): AsyncGenerator<GroqStreamEvent> {
  const response = await fetch(GROQ_CHAT_URL, {
    method: 'POST',
    headers: { authorization: `Bearer ${request.apiKey}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      model: request.model,
      messages: request.messages,
      max_completion_tokens: request.maxCompletionTokens,
      stream: true,
      ...(request.reasoningEffort ? { reasoning_effort: request.reasoningEffort, include_reasoning: false } : {}),
    }),
    signal: request.signal,
  })
  if (!response.ok || !response.body) throw await toApiError(response)

  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader()
  let buffer = ''
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) return
      buffer += value
      // Server-sent events are separated by a blank line; each carries "data: <json>" (or "data: [DONE]").
      let boundary: number
      while ((boundary = buffer.search(/\r?\n\r?\n/)) !== -1) {
        const event = buffer.slice(0, boundary)
        buffer = buffer.slice(boundary).replace(/^\r?\n\r?\n/, '')
        for (const line of event.split(/\r?\n/)) {
          if (!line.startsWith('data:')) continue
          const data = line.slice(5).trim()
          if (data === '[DONE]') return
          const chunk = JSON.parse(data) as {
            choices?: { delta?: { content?: string | null }; finish_reason?: string | null }[]
            error?: { message?: string; type?: string; code?: string }
          }
          // Groq reports failures that happen mid-stream as an error event rather than an HTTP status.
          if (chunk.error) {
            throw new GroqApiError({ status: 500, message: chunk.error.message ?? 'Stream error', type: chunk.error.type, code: chunk.error.code })
          }
          const choice = chunk.choices?.[0]
          yield { text: choice?.delta?.content ?? '', finishReason: choice?.finish_reason }
        }
      }
    }
  } finally {
    // Stop downloading when the caller stops early (visitor left, deadline passed).
    reader.cancel().catch(() => {})
  }
}
