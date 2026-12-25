import type { Metadata } from 'next'

export const SITE_URL = 'https://gilbertosantos.com'

/** Metadata for one page. Open Graph fields are not merged by Next.js, so each page sets them all. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  const images = [
    {
      url: '/images/site/og.jpg',
      width: 1200,
      height: 630,
      alt: 'Help your team do 10x more with AI. Gilberto Santos',
    },
  ]
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'en_US', siteName: 'Gilberto Santos', url: path, title, description, images },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}
