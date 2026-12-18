// lib/chat/groq.test.ts
import { afterEach, describe, expect, it, vi } from 'vitest'
import { GroqApiError, streamGroqChat } from './groq'

function streamOf(pieces: string[]) {
  const encoder = new TextEncoder()
  return new ReadableStream<Uint8Array>({
    start(controller) {
      for (const piece of pieces) controller.enqueue(encoder.encode(piece))
      controller.close()
    },
  })
}

const request = { apiKey: 'gsk_test', model: 'openai/gpt-oss-20b', messages: [{ role: 'user' as const, content: 'Hi' }], maxCompletionTokens: 100 }

async function collect(pieces: string[]) {
  vi.stubGlobal('fetch', vi.fn(async () => new Response(streamOf(pieces), { status: 200 })))
  const texts: string[] = []
  for await (const event of streamGroqChat(request)) texts.push(event.text)
  return texts.join('')
}

const delta = (content: string) => `data: ${JSON.stringify({ choices: [{ delta: { content }, finish_reason: null }] })}\n\n`

describe('streamGroqChat', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('yields the answer text from server-sent events and stops at [DONE]', async () => {
    expect(await collect([delta('Hello'), delta(', world'), 'data: [DONE]\n\n', delta('ignored')])).toBe('Hello, world')
  })

  it('reassembles events split across network packets, with CRLF line endings', async () => {
    const event = delta('Split answer').replace(/\n/g, '\r\n')
    expect(await collect([event.slice(0, 7), event.slice(7, 20), event.slice(20), 'data: [DONE]\r\n\r\n'])).toBe('Split answer')
  })

  it('skips keep-alive comments and role-only chunks', async () => {
    const roleOnly = `data: ${JSON.stringify({ choices: [{ delta: { role: 'assistant' } }] })}\n\n`
    expect(await collect([': keep-alive\n\n', roleOnly, delta('ok'), 'data: [DONE]\n\n'])).toBe('ok')
  })

  it('raises an error event sent mid-stream as a GroqApiError', async () => {
    const error = `data: ${JSON.stringify({ error: { message: 'Internal error', type: 'internal_server_error' } })}\n\n`
    await expect(collect([delta('partial'), error])).rejects.toBeInstanceOf(GroqApiError)
  })

  it('turns an HTTP error into a GroqApiError with its status, code and retry-after', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () =>
        Response.json({ error: { message: 'Rate limit reached', type: 'tokens', code: 'rate_limit_exceeded' } }, { status: 429, headers: { 'retry-after': '7' } })
      )
    )
    const failure = await (async () => {
      try {
        for await (const _ of streamGroqChat(request)) void _
      } catch (error) {
        return error
      }
    })()
    expect(failure).toBeInstanceOf(GroqApiError)
    expect(failure).toMatchObject({ status: 429, code: 'rate_limit_exceeded', retryAfter: 7, message: 'Rate limit reached' })
  })

  it('asks for a streamed answer without the model’s hidden reasoning', async () => {
    const fetchMock = vi.fn(async () => new Response(streamOf(['data: [DONE]\n\n']), { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)
    for await (const _ of streamGroqChat({ ...request, reasoningEffort: 'low' })) void _
    const init = (fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1]
    expect(JSON.parse(String(init.body))).toMatchObject({ stream: true, reasoning_effort: 'low', include_reasoning: false, max_completion_tokens: 100 })
    expect(new Headers(init.headers).get('authorization')).toBe('Bearer gsk_test')
  })
})
