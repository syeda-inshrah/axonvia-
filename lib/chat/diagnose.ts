import { GroqApiError } from '@/lib/chat/groq'

export type ChatFailureKind =
  | 'authentication'
  | 'permission'
  | 'billing'
  | 'model'
  | 'rate_limit'
  | 'overloaded'
  | 'bad_request'
  | 'server'
  | 'connection'
  | 'timeout'
  | 'runtime'

export interface ChatFailure {
  kind: ChatFailureKind
  status?: number
  /** Groq's error type or code, e.g. "invalid_api_key" or "rate_limit_exceeded". */
  type?: string
  /** Sanitized and truncated; never contains the API key. */
  message: string
  hint: string
}

const HINTS: Record<ChatFailureKind, string> = {
  authentication:
    'GROQ_API_KEY was rejected. Create a key at console.groq.com/keys and paste it into .env.local or Vercel (no quotes or spaces), then restart or redeploy.',
  permission: 'The API key is not allowed to use this model or organization. Check the key’s organization and project in the Groq console.',
  billing: 'Groq refused the request for an account or billing reason. Check the organization’s plan and limits in the Groq console.',
  model: 'The model is not available to this API key or has been retired. Check the model ID against console.groq.com/docs/models.',
  rate_limit: 'The free-tier rate limit (requests or tokens per minute/day) was reached. It resets on its own; see console.groq.com/settings/limits.',
  overloaded: 'Groq is temporarily over capacity. Retrying shortly usually succeeds.',
  bad_request: 'Groq rejected a request parameter. See the message for the parameter name.',
  server: 'Groq returned a server error. Retry; if it persists, check groqstatus.com.',
  connection: 'The server could not reach the Groq API (network or DNS failure).',
  timeout: 'The request to Groq timed out.',
  runtime: 'A failure in the chat route itself, not a Groq API error.',
}

// Groq API keys start with "gsk_"; scrub anything that looks like one (or a bearer token) before logging.
const KEY_PATTERN = /gsk_[0-9A-Za-z_-]{10,}|Bearer\s+\S+/g

function sanitize(text: string): string {
  return text.replace(KEY_PATTERN, '[redacted]').slice(0, 300)
}

function classify(status: number, code: string | undefined, message: string): ChatFailureKind {
  if (status === 401 || code === 'invalid_api_key') return 'authentication'
  if (status === 402 || /billing|payment/i.test(message)) return 'billing'
  if (status === 403 || code === 'permission_denied') return 'permission'
  if (status === 404 || code === 'model_not_found' || code === 'model_decommissioned') return 'model'
  if (status === 429 || code === 'rate_limit_exceeded') return 'rate_limit'
  // 498: Groq's "capacity exceeded"; 502/503: temporarily unavailable or overloaded.
  if (status === 498 || status === 502 || status === 503 || /over capacity|overloaded/i.test(message)) return 'overloaded'
  if (status === 504) return 'timeout'
  if (status === 400 || status === 413 || status === 422) return 'bad_request'
  return 'server'
}

export function diagnoseChatError(error: unknown): ChatFailure {
  if (error instanceof GroqApiError) {
    const code = error.code ?? error.type
    const kind = classify(error.status, code, error.message)
    return { kind, status: error.status, type: code, message: sanitize(error.message), hint: HINTS[kind] }
  }

  const err = error instanceof Error ? error : new Error(String(error))
  // fetch() reports network/DNS failures as a TypeError("fetch failed"); aborts as AbortError/TimeoutError.
  if (err.name === 'TypeError' && /fetch failed|network/i.test(err.message)) {
    return { kind: 'connection', message: sanitize(err.message), hint: HINTS.connection }
  }
  if (err.name === 'AbortError' || err.name === 'TimeoutError') {
    return { kind: 'timeout', message: sanitize(err.message), hint: HINTS.timeout }
  }
  return { kind: 'runtime', message: sanitize(`${err.name}: ${err.message}`), hint: HINTS.runtime }
}

/** The key's shape only (never its value): catches the common "pasted with quotes or a newline" mistake. */
export function describeApiKey(key: string | undefined): 'missing' | 'ok' | 'has-whitespace-or-quotes' | 'unexpected-prefix' {
  if (!key) return 'missing'
  if (/[\s"']/.test(key)) return 'has-whitespace-or-quotes'
  return key.startsWith('gsk_') ? 'ok' : 'unexpected-prefix'
}
