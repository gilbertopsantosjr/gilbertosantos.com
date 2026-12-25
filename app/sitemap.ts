import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/app/lib/metadata'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/partnership', '/training'].map((path) => ({ url: `${SITE_URL}${path}` }))
}
