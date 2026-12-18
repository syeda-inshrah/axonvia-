import { z } from 'zod'
import { describeApiKey, diagnoseChatError } from '@/lib/chat/diagnose'
import { GroqApiError, streamGroqChat, type GroqMessage } from '@/lib/chat/groq'
import { buildSystemPrompt } from '@/lib/chat/system-prompt'
import { clientIp } from '@/lib/client-ip'
import { getPublishedFaqs } from '@/lib/queries/content'
import { withCoreFaqs } from '@/lib/faq-content'
import { createRateLimiter } from '@/lib/rate-limit'

// Streams can take a few seconds; give the function room on Vercel.
// 60s is the most Vercel's Hobby plan allows. Replies stay inside REPLY_DEADLINE_MS.
export const maxDuration = 60

// Groq production model on the free tier (Dec 2026). The Llama models this kind of site used to run on were retired
// in Aug 2026; check console.groq.com/docs/deprecations before switching.
const MODEL = 'openai/gpt-oss-20b'
// A cap, not a target: answers are short. gpt-oss reasons before answering and those tokens count toward it,
// so reasoning is kept low (fast, and light on the free tier's tokens-per-minute limit).
const MAX_OUTPUT_TOKENS = 1024
const REASONING_EFFORT = 'low' as const

// Finish reason that means the model's content filter stopped the answer.
const BLOCKED = ['content_filter']

const UNAVAILABLE = 'The chat assistant is unavailable right now. Please use the contact form below and we’ll reply by email.'
const DECLINED = 'I can’t help with that here. For anything about working with Axonvia, please use the contact form below.'
const INTERRUPTED = '\n\nSorry, something went wrong while answering. Please try again, or use the contact form below.'
const BUSY = '\n\nThe assistant is busy right now. Please try again in a moment, or use the contact form below.'

// Groq's "over capacity" errors (498/503) are usually gone within a second or two. Before any text has been sent,
// an overloaded attempt is retried after these pauses. A rate-limit (429) is retried only when Groq says it resets
// within MAX_RATE_LIMIT_WAIT_S; longer limits (e.g. the daily cap) get the friendly busy message straight away.
const OVERLOAD_RETRY_DELAYS_MS = [500, 1200]
const MAX_RATE_LIMIT_WAIT_S = 3

// The whole reply, retries included, must finish inside this budget (well under maxDuration), so a slow model
// ends in the friendly BUSY message rather than the platform's timeout page. Overridable for operations/tests.
const DEFAULT_REPLY_DEADLINE_MS = 45_000
const replyDeadlineMs = () => Number(process.env.CHAT_REPLY_DEADLINE_MS) || DEFAULT_REPLY_DEADLINE_MS
const TOO_SLOW = '\n\nSorry, that took too long to finish. Please try again, or use the contact form below.'

// 20 messages per visitor per 10 minutes: plenty for a conversation, a ceiling on API spend.
const limiter = createRateLimiter({ limit: 20, windowMs: 10 * 60 * 1000 })

const requestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().trim().min(1).max(1000),
      })
    )
    .min(1)
    .max(20)
    .refine((messages) => messages[0]?.role === 'user' && messages.at(-1)?.role === 'user', {
      message: 'The conversation must start and end with a visitor message.',
    }),
})

function json(status: number, error: string) {
  return Response.json({ error }, { status })
}

export async function POST(request: Request) {
  // Browsers send Origin on cross-site requests; only this site may spend the API budget.
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) return json(403, 'Forbidden')

  // Read on the server only; never sent to the browser or logged.
  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) return json(503, UNAVAILABLE)

  if (!limiter.hit(clientIp(request.headers)).allowed) {
    return json(429, 'You’ve sent a lot of messages. Please wait a few minutes, or use the contact form below.')
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return json(400, 'Invalid request.')
  }
  const parsed = requestSchema.safeParse(body)
  if (!parsed.success) return json(400, 'Invalid request.')

  const systemInstruction = buildSystemPrompt(withCoreFaqs(await getPublishedFaqs()))
  // The site knowledge goes first as the system message, then the visitor's whole conversation so far.
  const messages: GroqMessage[] = [{ role: 'system', content: systemInstruction }, ...parsed.data.messages]

  const encoder = new TextEncoder()
  // Set when the visitor disconnects (closes the chat or the tab): stop pulling tokens from Groq, and don't
  // treat the closed stream as a failure.
  let disconnected = false
  const reply = new ReadableStream<Uint8Array>({
    async start(controller) {
      let wroteText = false
      const deadline = new AbortController()
      const timer = setTimeout(() => deadline.abort(), replyDeadlineMs())
      try {
        for (let attempt = 0; ; attempt++) {
          try {
            const stream = streamGroqChat({
              apiKey,
              model: MODEL,
              messages,
              maxCompletionTokens: MAX_OUTPUT_TOKENS,
              reasoningEffort: REASONING_EFFORT,
              signal: deadline.signal,
            })

            let blocked = false
            for await (const chunk of stream) {
              if (disconnected) return
              if (deadline.signal.aborted) throw new Error('reply deadline')
              if (chunk.text) {
                controller.enqueue(encoder.encode(chunk.text))
                wroteText = true
              }
              if (chunk.finishReason && BLOCKED.includes(chunk.finishReason)) blocked = true
            }

            if (blocked) controller.enqueue(encoder.encode(wroteText ? `\n\n${DECLINED}` : DECLINED))
            return
          } catch (error) {
            const kind = diagnoseChatError(error).kind
            const retryAfter = error instanceof GroqApiError ? error.retryAfter : undefined
            const shortRateLimit = kind === 'rate_limit' && retryAfter !== undefined && retryAfter <= MAX_RATE_LIMIT_WAIT_S
            const retryable =
              !wroteText && !deadline.signal.aborted && attempt < OVERLOAD_RETRY_DELAYS_MS.length && (kind === 'overloaded' || shortRateLimit)
            if (!retryable || disconnected) throw error
            const pauseMs = shortRateLimit ? retryAfter! * 1000 : OVERLOAD_RETRY_DELAYS_MS[attempt]
            await new Promise((resolve) => setTimeout(resolve, pauseMs))
          }
        }
      } catch (error) {
        if (disconnected) return
        if (deadline.signal.aborted) {
          console.error(JSON.stringify({ event: 'chat_api_error', provider: 'groq', kind: 'timeout', model: MODEL, deadlineMs: replyDeadlineMs(), partial: wroteText }))
          controller.enqueue(encoder.encode(wroteText ? TOO_SLOW : BUSY))
          return
        }
        // One JSON line per failure (Vercel → Logs): HTTP status and Groq error code, plus the key's shape
        // so a mis-pasted key is obvious. Never the key itself, headers, or the visitor's messages.
        const failure = diagnoseChatError(error)
        console.error(
          JSON.stringify({
            event: 'chat_api_error',
            provider: 'groq',
            ...failure,
            model: MODEL,
            keyFormat: describeApiKey(apiKey),
          })
        )
        const transient = failure.kind === 'overloaded' || failure.kind === 'rate_limit'
        controller.enqueue(encoder.encode(transient ? BUSY : INTERRUPTED))
      } finally {
        clearTimeout(timer)
        if (!disconnected) controller.close()
      }
    },
    cancel() {
      disconnected = true
    },
  })

  return new Response(reply, {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
  })
}
