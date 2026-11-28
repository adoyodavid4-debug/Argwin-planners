// app/site/shop/page.tsx
import type { Metadata } from 'next'
import { DEFAULT_OG_IMAGES } from '@/lib/seo'
import ShopClient from './ShopClient'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { BreadcrumbSchema } from '@/components/seo/JsonLd'

const BASE = 'https://www.arwignplanners.com'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Shop All Digital & Printable Planners',
  description: 'Browse our full collection of premium digital planners, printable planners, budget trackers, habit trackers, and wellness planners. Instant download.',
  alternates: { canonical: 'https://www.arwignplanners.com/shop' },
  openGraph: {
    title: 'Shop Premium Planners — Arwign Planners',
    description: 'Download premium digital and printable planners. GoodNotes, iPad, PDF ready.',
    url: 'https://www.arwignplanners.com/shop',
    images: DEFAULT_OG_IMAGES,
  },
}

export default async function ShopPage() {
  const supabase = createServerSupabaseClient()

  const [{ data: products }, { data: categories }] = await Promise.all([
    supabase
      .from('products')
      .select('*, category:categories(name, slug)')
      .eq('status', 'active')     // full catalogue — every active product, grouped under its category
      .order('download_count', { ascending: false })
      .limit(1000)
      .then((r) => ({ data: r.error ? [] : r.data })),
    supabase.from('categories').select('*').order('sort_order').then((r) => ({ data: r.error ? [] : r.data })),
  ])

  const items = (products ?? []) as any[]
  // categories that actually have products
  const present = new Set(items.map((p) => p.category?.slug).filter(Boolean))
  const usedCategories = (categories ?? []).filter((c) => present.has(c.slug))
  const featured = items.filter((p) => p.is_bestseller).slice(0, 10)

  return (
    <>
      <BreadcrumbSchema items={[
        { name: 'Home', url: BASE },
        { name: 'Shop', url: `${BASE}/shop` },
      ]} />
      <ShopClient products={items} categories={usedCategories} featured={featured} />
    </>
  )
}
