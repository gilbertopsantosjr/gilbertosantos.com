import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const send = vi.hoisted(() => vi.fn())
vi.mock('resend', () => ({
  Resend: class {
    emails = { send }
  },
}))

import { POST } from '@/app/api/contact/route'

const valid = {
  name: 'Ana Silva',
  email: 'ana@example.com',
  topic: 'Team training',
  message: 'We would like to train ten engineers.',
  turnstileToken: 'token',
}

const post = (body: unknown) =>
  POST(
    new Request('http://localhost/api/contact', {
      method: 'POST',
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  )

const turnstile = vi.fn()

beforeEach(() => {
  vi.stubEnv('RESEND_API_KEY', 'test')
  vi.stubEnv('TURNSTILE_SECRET_KEY', 'test')
  vi.stubGlobal('fetch', turnstile)
  turnstile.mockResolvedValue(Response.json({ success: true }))
  send.mockResolvedValue({ error: null })
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

describe('POST /api/contact', () => {
  it('sends a valid message with the sender as reply-to', async () => {
    expect((await post(valid)).status).toBe(200)
    expect(send).toHaveBeenCalledOnce()
    expect(send.mock.calls[0][0]).toMatchObject({
      replyTo: 'Ana Silva <ana@example.com>',
      subject: '[Team training] Ana Silva',
    })
  })

  it.each([
    ['no name', { ...valid, name: ' ' }],
    ['a bad email', { ...valid, email: 'ana@' }],
    ['an unknown topic', { ...valid, topic: 'Other' }],
    ['a short message', { ...valid, message: 'Hi' }],
    ['broken JSON', '{'],
  ])('rejects %s', async (_, body) => {
    expect((await post(body)).status).toBe(400)
    expect(send).not.toHaveBeenCalled()
  })

  it('rejects a failed spam check', async () => {
    turnstile.mockResolvedValue(Response.json({ success: false }))
    expect((await post(valid)).status).toBe(400)
    expect(send).not.toHaveBeenCalled()
  })

  it('drops messages that fill the hidden field', async () => {
    expect((await post({ ...valid, company: 'Bot Ltd' })).status).toBe(200)
    expect(send).not.toHaveBeenCalled()
  })

  it('escapes HTML in the email', async () => {
    await post({ ...valid, message: '<script>alert(1)</script>' })
    expect(send.mock.calls[0][0].html).not.toContain('<script>')
  })

  it('refuses to run in production without the spam check secret', async () => {
    vi.stubEnv('TURNSTILE_SECRET_KEY', undefined)
    vi.stubEnv('NODE_ENV', 'production')
    expect((await post(valid)).status).toBe(500)
    expect(send).not.toHaveBeenCalled()
  })

  it('reports an email that could not be sent', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    send.mockResolvedValue({ error: { message: 'down' } })
    expect((await post(valid)).status).toBe(502)
  })
})
