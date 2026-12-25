'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Logo from './Logo'

const LINKS = [
  { label: 'Use cases', href: '/#cases' },
  { label: 'Promptfy', href: '/#promptfy' },
  { label: 'Partnership', href: '/partnership' },
  { label: 'Training', href: '/training' },
  { label: 'Results', href: '/#numbers' },
]

export default function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header>
      <div className="wrap">
        <nav aria-label="Main" className={open ? 'open' : undefined}>
          <Logo />
          <button
            className="menu"
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="main-links"
            onClick={() => setOpen(!open)}
          >
            <svg width="26" height="16" viewBox="0 0 26 16" aria-hidden="true">
              <path d="M0 2h26M0 14h26" stroke="currentColor" strokeWidth="2.4" />
            </svg>
          </button>
          <ul id="main-links">
            {LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} onClick={() => setOpen(false)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <a className="btn" href="#contact">
            Book a first call
          </a>
        </nav>
      </div>
    </header>
  )
}
