// lib/seo.ts — shared metadata helpers.
//
// Next.js replaces (not merges) a child's `openGraph` / `twitter` objects, so a
// page that sets neither inherits the ROOT values — which made every such page
// share the homepage's og:url and X card. Build both from one place instead.
import type { Metadata } from 'next'

export const SITE_URL = 'https://www.arwignplanners.com'
export const SITE_NAME = 'Arwign Planners'
export const DEFAULT_OG_IMAGES = [
  { url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: 'Arwign Planners' },
]

export interface PageMetaInput {
  /** Page title WITHOUT the brand suffix — the root template appends it. */
  title: string
  description: string
  /** Clean public path, e.g. "/faq". Used for canonical and og:url. */
  path: string
  images?: { url: string; width?: number; height?: number; alt?: string }[]
  robots?: Metadata['robots']
}

export function pageMeta({ title, description, path, images, robots }: PageMetaInput): Metadata {
  const url = `${SITE_URL}${path === '/' ? '' : path}`
  const ogTitle = `${title} | ${SITE_NAME}`
  const imgs = images && images.length ? images : DEFAULT_OG_IMAGES
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: SITE_NAME, url, title: ogTitle, description, images: imgs },
    twitter: { card: 'summary_large_image', title: ogTitle, description, images: imgs.map((i) => i.url) },
    ...(robots ? { robots } : {}),
  }
}
