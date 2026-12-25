import Link from 'next/link'

export default function Logo() {
  return (
    <Link className="logo" href="/">
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
        <path d="M13 4 4 20h18z" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="13" cy="4" r="4" fill="#ff8fa3" />
        <circle cx="4" cy="21" r="4" fill="currentColor" />
        <circle cx="22" cy="21" r="4" fill="currentColor" />
      </svg>
      <span>Gilberto Santos</span>
    </Link>
  )
}
