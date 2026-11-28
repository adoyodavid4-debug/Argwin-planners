import type { MetadataRoute } from 'next'
import { createServiceRoleClient } from '@/lib/supabase/server'

const BASE = 'https://www.arwignplanners.com'

export const revalidate = 3600 // regenerate every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createServiceRoleClient()

  const [
    { data: products },
    { data: categories },
    { data: posts },
    { data: magnets },
  ] = await Promise.all([
    supabase.from('products').select('slug, updated_at, category_id').eq('status', 'active'),
    supabase.from('categories').select('id, slug'),
    supabase.from('blog_posts').select('slug, updated_at').eq('status', 'published'),
    supabase.from('lead_magnets').select('slug, updated_at').eq('is_active', true),
  ])

  // lastModified must be the page's last REAL change, not the build time
  // (stamping every URL with "now" teaches crawlers to ignore the field).
  // Static pages: the date their content last changed — update the entry when
  // you edit that page. Listing pages: the newest change among what they list.
  const CONTENT_UPDATED: Record<string, string> = {
    '/':                         '2026-10-02',
    '/shop':                     '2026-11-28',
    '/shop/bundles':             '2026-11-28',
    '/best-sellers':             '2026-09-26',
    '/new-arrivals':             '2026-09-26',
    '/notebooks':                '2026-09-26',
    '/notebooks/personalized':   '2026-11-28',
    '/notebooks/general':        '2026-09-26',
    '/calendar':                 '2026-10-02',
    '/calendar/subscribe/plus':  '2026-11-28',
    '/calendar/subscribe/teams': '2026-11-28',
    '/about':                    '2026-11-28',
    '/contact':                  '2026-11-28',
    '/blog':                     '2026-09-29',
    '/faq':                      '2026-11-28',
    '/privacy':                  '2026-11-28',
    '/terms':                    '2026-11-28',
    '/refund':                   '2026-11-28',
  }
  const newest = (...dates: (string | null | undefined)[]) => {
    const ts = dates.filter(Boolean).map((d) => new Date(d as string).getTime()).filter((n) => !Number.isNaN(n))
    return ts.length ? new Date(Math.max(...ts)) : undefined
  }
  const latestProduct = newest(...(products ?? []).map((p) => p.updated_at))
  const latestPost    = newest(...(posts ?? []).map((p) => p.updated_at))
  const page = (path: string, extra?: Date) => newest(CONTENT_UPDATED[path], extra?.toISOString())

  // URLs use the clean public paths (what page canonicals declare), NOT the
  // internal /site/* routes those rewrite onto.
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: page('/', latestProduct), changeFrequency: 'daily', priority: 1 },
    { url: `${BASE}/shop`, lastModified: page('/shop', latestProduct), changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE}/shop/bundles`, lastModified: page('/shop/bundles'), changeFrequency: 'weekly', priority: 0.6 },
    { url: `${BASE}/best-sellers`, lastModified: page('/best-sellers', latestProduct), changeFrequency: 'weekly', priority: 0.6 },
    { url: `${BASE}/new-arrivals`, lastModified: page('/new-arrivals', latestProduct), changeFrequency: 'weekly', priority: 0.6 },
    { url: `${BASE}/notebooks`, lastModified: page('/notebooks'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE}/notebooks/personalized`, lastModified: page('/notebooks/personalized'), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/notebooks/general`, lastModified: page('/notebooks/general'), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/calendar`, lastModified: page('/calendar'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/calendar/subscribe/plus`, lastModified: page('/calendar/subscribe/plus'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/calendar/subscribe/teams`, lastModified: page('/calendar/subscribe/teams'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/about`, lastModified: page('/about'), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/contact`, lastModified: page('/contact'), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${BASE}/blog`, lastModified: page('/blog', latestPost), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/faq`, lastModified: page('/faq'), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${BASE}/privacy`, lastModified: page('/privacy'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/terms`, lastModified: page('/terms'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/refund`, lastModified: page('/refund'), changeFrequency: 'yearly', priority: 0.3 },
  ]

  const productPages: MetadataRoute.Sitemap = (products ?? []).map((p) => ({
    url: `${BASE}/shop/${p.slug}`, lastModified: new Date(p.updated_at), changeFrequency: 'weekly' as const, priority: 0.8,
  }))

  // Empty categories are noindexed by their page — keep them out of the
  // sitemap too until they have at least one active product.
  const categoryPages: MetadataRoute.Sitemap = (categories ?? [])
    .map((c) => {
      const inCat = (products ?? []).filter((p) => p.category_id === c.id)
      return { c, inCat }
    })
    .filter(({ inCat }) => inCat.length > 0)
    .map(({ c, inCat }) => ({
      url: `${BASE}/shop/category/${c.slug}`,
      lastModified: newest(...inCat.map((p) => p.updated_at)),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))

  const blogPages: MetadataRoute.Sitemap = (posts ?? []).map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(p.updated_at),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const magnetPages: MetadataRoute.Sitemap = (magnets ?? []).map((m) => ({
    url: `${BASE}/free/${m.slug}`,
    lastModified: new Date(m.updated_at),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticPages, ...productPages, ...categoryPages, ...blogPages, ...magnetPages]
}
