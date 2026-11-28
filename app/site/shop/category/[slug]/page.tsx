import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import { notFound } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { BreadcrumbSchema, FaqSchema } from '@/components/seo/JsonLd'
import { categorySeo } from '@/lib/category-seo'
import CategoryClient from './CategoryClient'

const BASE = 'https://www.arwignplanners.com'

interface Props {
  params: { slug: string }
}

export const revalidate = 300

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = createServerSupabaseClient()
  const { data: cat } = await supabase
    .from('categories')
    .select('id, name, description')
    .eq('slug', params.slug)
    .single()

  if (!cat) return { title: 'Not Found', robots: { index: false, follow: false } }

  // An empty category is a thin page — keep it reachable but out of the index
  // (the sitemap drops it too) until it has products.
  const { count } = await supabase
    .from('products')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'active')
    .eq('category_id', cat.id)

  const seo = categorySeo(params.slug)
  return pageMeta({
    title: seo?.title ?? `Shop ${cat.name}`,
    description:
      seo?.description ??
      cat.description ??
      `Shop our full collection of ${cat.name}. Instant download, PDF & GoodNotes ready. Designed for productivity.`,
    path: `/shop/category/${params.slug}`,
    robots: (count ?? 0) === 0 ? { index: false, follow: true } : undefined,
  })
}

export default async function CategoryPage({ params }: Props) {
  const supabase = createServerSupabaseClient()

  // ── Fetch category ────────────────────────────────────────
  const { data: category } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', params.slug)
    .single()

  if (!category) notFound()
  const seo = categorySeo(params.slug)

  // ── Fetch the full active product set for this category ───
  //    (client handles filtering / sorting / pagination for
  //     an instant, no-reload experience). Capped for safety.
  const { data: products } = await supabase
    .from('products')
    .select('*, category:categories(name, slug)')
    .eq('status', 'active')
    .eq('category_id', category.id)
    .order('display_order', { ascending: true, nullsFirst: false })
    .limit(200)
    .then((r) => ({ data: r.error ? [] : r.data }))

  // ── Related categories ────────────────────────────────────
  const { data: relatedCategories } = await supabase
    .from('categories')
    .select('*')
    .neq('slug', params.slug)
    .eq('is_featured', true)
    .order('sort_order')
    .limit(8)
    .then((r) => ({ data: r.error ? [] : r.data }))

  return (
    <>
      <BreadcrumbSchema items={[
        { name: 'Home', url: BASE },
        { name: 'Shop', url: `${BASE}/shop` },
        { name: category.name, url: `${BASE}/shop/category/${category.slug}` },
      ]} />
      {seo && seo.faqs.length > 0 && (
        <FaqSchema items={seo.faqs.map((f) => ({ question: f.q, answer: f.a }))} />
      )}
      <CategoryClient
        seo={seo}
        category={category}
        products={products ?? []}
        relatedCategories={relatedCategories ?? []}
      />
    </>
  )
}
