// lib/chat/diagnose.test.ts
import { describe, expect, it } from 'vitest'
import { describeApiKey, diagnoseChatError } from './diagnose'
import { GroqApiError } from './groq'

describe('diagnoseChatError (Groq)', () => {
  it.each([
    [401, 'invalid_api_key', 'Invalid API Key', 'authentication'],
    [403, 'permission_denied', 'Permission denied for this model', 'permission'],
    [404, 'model_not_found', 'The model `llama-x` does not exist or you do not have access to it.', 'model'],
    [400, 'model_decommissioned', 'The model `llama-3.1-8b-instant` has been decommissioned.', 'model'],
    [429, 'rate_limit_exceeded', 'Rate limit reached for model `openai/gpt-oss-20b` on tokens per minute (TPM).', 'rate_limit'],
    [503, 'internal_server_error', 'Groq is currently over capacity. Please try again.', 'overloaded'],
    [498, 'capacity_exceeded', 'Flex tier capacity exceeded.', 'overloaded'],
    [400, 'invalid_request_error', "'max_completion_tokens' must be less than or equal to 65536", 'bad_request'],
    [500, 'internal_server_error', 'An internal error has occurred.', 'server'],
    [504, 'gateway_timeout', 'Gateway timeout.', 'timeout'],
  ])('classifies HTTP %i %s as %s', (status, code, message, kind) => {
    const failure = diagnoseChatError(new GroqApiError({ status, code, message }))
    expect(failure).toMatchObject({ kind, status, type: code })
    expect(failure.message).toContain(message)
    expect(failure.hint.length).toBeGreaterThan(10)
  })

  it('classifies network failures separately from API errors', () => {
    expect(diagnoseChatError(new TypeError('fetch failed')).kind).toBe('connection')
  })

  it('classifies anything else as a runtime failure in our own code', () => {
    expect(diagnoseChatError(new RangeError('bad index'))).toMatchObject({ kind: 'runtime', message: 'RangeError: bad index' })
  })

  it('never lets an API key reach the logs, even if one appears in an error message', () => {
    const leaked = 'gsk_' + 'B'.repeat(48)
    const failure = diagnoseChatError(new GroqApiError({ status: 401, message: `key=${leaked} rejected; Authorization: Bearer ${leaked}` }))
    expect(JSON.stringify(failure)).not.toContain(leaked)
    expect(failure.message).toContain('[redacted]')
  })
})

describe('describeApiKey', () => {
  it('reports the shape of a Groq key without revealing it', () => {
    expect(describeApiKey(undefined)).toBe('missing')
    expect(describeApiKey('gsk_Example123')).toBe('ok')
    expect(describeApiKey(' gsk_Example123')).toBe('has-whitespace-or-quotes')
    expect(describeApiKey('"gsk_Example123"')).toBe('has-whitespace-or-quotes')
    expect(describeApiKey('AIzaSyExample123')).toBe('unexpected-prefix')
  })
})
