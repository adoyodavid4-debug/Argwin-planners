import type { Metadata } from 'next'
import { DEFAULT_OG_IMAGES } from '@/lib/seo'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { BreadcrumbSchema } from '@/components/seo/JsonLd'
import AboutClient from './AboutClient'

const BASE = 'https://www.arwignplanners.com'

export const metadata: Metadata = {
  title: { absolute: 'About Us — The Story Behind Arwign Planners' },
  description:
    'Meet the maker behind Arwign Planners: one designer creating premium digital and printable planners that are intentional, beautiful and built to be used.',
  alternates: { canonical: 'https://www.arwignplanners.com/about' },
  openGraph: {
    title: 'About Arwign Planners',
    description: 'Premium digital planners designed with intention. Learn the story behind the brand.',
    images: DEFAULT_OG_IMAGES,
    url: 'https://www.arwignplanners.com/about',
  },
}

export const revalidate = 3600

async function getStats() {
  try {
    const supabase = createServerSupabaseClient()
    const { data } = await supabase.from('products').select('category_id').eq('status', 'active')
    const rows = data ?? []
    return { products: rows.length, collections: new Set(rows.map((r) => r.category_id).filter(Boolean)).size }
  } catch {
    return { products: 0, collections: 0 }
  }
}

export default async function AboutPage() {
  const stats = await getStats()
  return (
    <>
      <BreadcrumbSchema items={[
        { name: 'Home', url: BASE },
        { name: 'About', url: `${BASE}/about` },
      ]} />
      <AboutClient stats={stats} />
    </>
  )
}
