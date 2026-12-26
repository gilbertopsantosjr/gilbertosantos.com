'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Script from 'next/script'
import { CONTACT_TOPICS } from '@/app/lib/contact'

// Cloudflare's always-pass test site key, used when no real key is configured.
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '1x00000000000000000000AA'

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string
  reset: (widgetId: string) => void
  remove: (widgetId: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

type Status = { state: 'idle' | 'sending' | 'sent' } | { state: 'error'; message: string }

export default function ContactSection() {
  const widgetRef = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)
  const [scriptReady, setScriptReady] = useState(false)
  const [token, setToken] = useState('')
  const [status, setStatus] = useState<Status>({ state: 'idle' })

  useEffect(() => {
    if (!scriptReady || !widgetRef.current || !window.turnstile || widgetId.current) return
    widgetId.current = window.turnstile.render(widgetRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: 'light',
      size: 'flexible',
      callback: (t: string) => setToken(t),
      'expired-callback': () => setToken(''),
      'error-callback': () => setToken(''),
    })
    return () => {
      if (widgetId.current) window.turnstile?.remove(widgetId.current)
      widgetId.current = null
    }
  }, [scriptReady])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!token) {
      setStatus({ state: 'error', message: 'Please complete the spam check.' })
      return
    }
    const form = event.currentTarget
    setStatus({ state: 'sending' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), turnstileToken: token }),
      })
      const result = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(result.error ?? 'Your message could not be sent.')
      form.reset()
      setStatus({ state: 'sent' })
    } catch (err) {
      setStatus({ state: 'error', message: err instanceof Error ? err.message : 'Your message could not be sent.' })
    } finally {
      // A Turnstile token is single use, so get a fresh one for the next attempt.
      setToken('')
      if (widgetId.current) window.turnstile?.reset(widgetId.current)
    }
  }

  const sent = status.state === 'sent'

  return (
    <section className="band pale" id="contact">
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="lazyOnload"
        onReady={() => setScriptReady(true)}
      />
      <div className="wrap two">
        <div>
          <h2>Where would 10x help most?</h2>
          <p className="lead soft mt-[24px]">
            Describe the job that takes too many hours. The first call takes 30 minutes and it’s free. You’ll find out
            if AI is a good fit, and also if it isn’t.
          </p>
          <p className="mt-[28px]">
            Prefer email? <a href="mailto:chat@gilbertosantos.com">chat@gilbertosantos.com</a>
          </p>
          <div className="host">
            <Image src="/images/site/portrait.jpg" width={128} height={128} alt="Portrait of Gilberto Santos" />
            <p>
              <b>Gilberto Santos</b>
              <span className="soft">Your first call is with Gilberto.</span>
            </p>
          </div>
        </div>

        <div>
          {sent && (
            <div className="sent" role="status">
              <h3>Thanks, your message is on its way.</h3>
              <p>The reply will go to the email address you gave.</p>
              <button type="button" className="btn" onClick={() => setStatus({ state: 'idle' })}>
                Send another message
              </button>
            </div>
          )}

          {/* Stays mounted after sending, so the spam check keeps working for a second message. */}
          <form onSubmit={handleSubmit} hidden={sent}>
            <label>
              Name
              <input name="name" required maxLength={100} autoComplete="name" />
            </label>
            <label>
              Work email
              <input name="email" type="email" required maxLength={254} autoComplete="email" />
            </label>
            <label className="full">
              What do you need?
              <select name="topic" defaultValue={CONTACT_TOPICS[0]}>
                {CONTACT_TOPICS.map((topic) => (
                  <option key={topic}>{topic}</option>
                ))}
              </select>
            </label>
            <label className="full">
              What happens today, and how often?
              <textarea name="message" required minLength={10} maxLength={5000} rows={4} />
            </label>

            {/* Honeypot: hidden from people, often filled in by bots. */}
            <div className="trap" aria-hidden="true">
              <label>
                Company
                <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div ref={widgetRef} className="full min-h-[65px]" />

            <div className="full">
              {status.state === 'error' && (
                <p role="alert" className="form-error mb-[14px]">
                  {status.message}
                </p>
              )}
              <button type="submit" className="btn" disabled={status.state === 'sending'}>
                {status.state === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
