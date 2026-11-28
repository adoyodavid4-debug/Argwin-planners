import { notFound, permanentRedirect, redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import {
  ProductSchema,
  BreadcrumbSchema,
  FaqSchema,
  ItemListSchema,
} from '@/components/seo/JsonLd'
import ProductDetailClient from './ProductDetailClient'
import TrackView from '@/components/analytics/TrackView'
import { getImageSizes } from '@/lib/image-size'
import { descriptionExcerpt, descriptionTagline } from '@/lib/richtext'
import { productSizes, productPageCount, joinList } from '@/lib/product-specs'

const BASE = 'https://www.arwignplanners.com'

interface Props { params: { slug: string } }

async function getProduct(slug: string) {
  const supabase = createServerSupabaseClient()
  const { data } = await supabase
    .from('products')
    .select(`
      id, title, slug, description, price, compare_price, currency,
      images, thumbnail, preview_pages, og_image,
      file_formats, planner_files, page_count, file_size_mb, delivery_type,
      is_bundle, bundle_items, is_new, is_bestseller, tags, category_id,
      rating_avg, rating_count, status, updated_at, meta_title, meta_description,
      category:categories(name, slug),
      product_faqs(question, answer, sort_order)
    `)
    .eq('slug', slug)
    .eq('status', 'active')
    .single()
  return data
}

async function getBundleItems(ids: string[]) {
  if (!ids.length) return []
  const supabase = createServerSupabaseClient()
  const { data } = await supabase.from('products').select('id, title, slug, thumbnail, price, currency').in('id', ids)
  return data ?? []
}

async function getRelated(categoryId: string | null, excludeId: string) {
  if (!categoryId) return []
  const supabase = createServerSupabaseClient()
  const { data } = await supabase
    .from('products')
    .select('id, title, slug, thumbnail, price, currency, rating_avg, rating_count, is_bestseller, is_new')
    .eq('status', 'active').eq('category_id', categoryId).neq('id', excludeId)
    .order('download_count', { ascending: false }).limit(6)
    .then((r) => ({ data: r.error ? [] : r.data }))
  return data ?? []
}

async function getReviews(productId: string) {
  const supabase = createServerSupabaseClient()
  const { data } = await supabase
    .from('reviews')
    .select('id, reviewer_name, rating, title, body, verified, created_at')
    .eq('product_id', productId).eq('status', 'approved')
    .order('created_at', { ascending: false }).limit(12)
    .then((r) => ({ data: r.error ? [] : r.data }))
  return data ?? []
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct(params.slug)
  if (!p) return { title: 'Product not found' }
  // Admin-written meta description wins; otherwise a clean ~155-char excerpt
  // that ends on a sentence or whole word.
  const plainDesc = (p.meta_description && p.meta_description.trim()) || descriptionExcerpt(p.description, 158)
  const ogImageUrl = p.og_image
    ?? `${BASE}/api/og?title=${encodeURIComponent(p.title)}&subtitle=${encodeURIComponent(descriptionTagline(p.description, 110))}&image=${encodeURIComponent(p.thumbnail ?? '')}`
  return {
    // Long product names drop the " | Arwign Planners" suffix so the name
    // itself isn't truncated in results (Google shows the site name anyway).
    title: (() => {
      const t = (p.meta_title && p.meta_title.trim()) || p.title
      return t.length > 42 ? { absolute: t } : t
    })(),
    description: plainDesc,
    alternates: { canonical: `${BASE}/shop/${p.slug}` },
    openGraph: {
      title: p.title,
      description: plainDesc,
      url: `${BASE}/shop/${p.slug}`,
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: p.title }],
      siteName: 'Arwign Planners',
    },
    // A single og:type (product). openGraph.type is left unset on purpose so
    // Next.js doesn't emit a second, conflicting og:type="website".
    other: {
      'og:type': 'product',
      'product:price:amount': String(p.price),
      'product:price:currency': p.currency ?? 'USD',
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const p = await getProduct(params.slug)
  if (!p) {
    // Two products moved from underscore to hyphen slugs. Redirect between the
    // spellings so links work both before and after the DB rename is applied.
    const alt = params.slug.includes('_') ? params.slug.replace(/_/g, '-') : params.slug.replace(/-/g, '_')
    if (alt !== params.slug && (await getProduct(alt))) {
      // Underscore → hyphen is the permanent move; the reverse is only a
      // stop-gap until the rename lands, so it must not be cached as permanent.
      if (alt.includes('_')) redirect(`/shop/${alt}`)
      permanentRedirect(`/shop/${alt}`)
    }
    notFound()
  }

  const cat = p.category as unknown as { name: string; slug: string } | null
  const faqs = ((p.product_faqs as Array<{ question: string; answer: string; sort_order: number }> | null) ?? [])
    .sort((a, b) => a.sort_order - b.sort_order)

  // Real pixel sizes for the gallery so the browser reserves the right space
  // (no layout shift while images load). Same order/dedupe as the client.
  const galleryUrls = Array.from(new Set(
    [p.thumbnail, ...((p.images as string[] | null) ?? []), ...((p.preview_pages as string[] | null) ?? [])]
      .filter((u): u is string => Boolean(u)),
  ))
  const [bundleItems, related, reviews, sizesList] = await Promise.all([
    p.is_bundle ? getBundleItems((p.bundle_items as string[] | null) ?? []) : Promise.resolve([]),
    getRelated(p.category_id ?? null, p.id),
    getReviews(p.id),
    getImageSizes(galleryUrls),
  ])
  const imageSizes: Record<string, { width: number; height: number }> = {}
  galleryUrls.forEach((u, i) => { const sz = sizesList[i]; if (sz) imageSizes[u] = sz })

  const productUrl = `${BASE}/shop/${p.slug}`
  const sizes = productSizes(p.planner_files, p.description)
  const pages = productPageCount(p.page_count, p.description)
  const howToSteps = [
    { name: 'Purchase & download', text: 'Add to cart, complete checkout — receive an instant download link.' },
    { name: 'Open the file', text: `Open the PDF in your preferred app (${(p.file_formats as string[] | null)?.join(', ') ?? 'PDF'}).` },
    { name: 'Print or use digitally', text: sizes.length
        ? `Print at home (${joinList(sizes)}) or use it on your tablet in GoodNotes / Notability.`
        : 'Print it at home or use it on your tablet in GoodNotes / Notability.' },
    { name: 'Start filling it in', text: 'Write on the pages with your stylus or a pen, and use the tabs to move between sections.' },
  ]

  // normalised, serialisable product for the client template
  const product = {
    id: p.id, title: p.title, slug: p.slug, description: p.description ?? '',
    price: p.price, compare_price: p.compare_price, currency: p.currency ?? 'USD',
    images: (p.images as string[] | null) ?? [], thumbnail: p.thumbnail ?? null,
    preview_pages: (p.preview_pages as string[] | null) ?? [],
    file_formats: (p.file_formats as string[] | null) ?? [], planner_files: (p.planner_files as any) ?? {},
    page_count: p.page_count ?? null, file_size_mb: p.file_size_mb ?? null, delivery_type: p.delivery_type ?? null,
    rating_avg: p.rating_avg ?? 0, rating_count: p.rating_count ?? 0,
    is_new: p.is_new ?? false, is_bestseller: p.is_bestseller ?? false, tags: (p.tags as string[] | null) ?? [],
    is_bundle: p.is_bundle ?? false, updated_at: p.updated_at,
    category: cat ? { name: cat.name, slug: cat.slug } : null,
  }

  return (
    <>
      <ProductSchema name={p.title} description={descriptionExcerpt(p.description, 5000)} images={(p.images as string[] | null) ?? []}
        price={p.price} currency={p.currency ?? 'USD'} url={productUrl} sku={p.id}
        category={cat?.name}
        comparePrice={p.compare_price}
        properties={[
          { name: 'Format', value: ((p.file_formats as string[] | null) ?? ['PDF']).join(', ') },
          ...(sizes.length ? [{ name: 'Size', value: sizes.join(', ') }] : []),
          ...(pages ? [{ name: 'Pages', value: String(pages) }] : []),
          { name: 'Delivery', value: 'Instant digital download' },
        ]}
        reviews={reviews.filter((r) => r.body).map((r) => ({ author: r.reviewer_name, rating: r.rating, body: r.body, date: r.created_at }))}
        ratingValue={p.rating_count ? p.rating_avg ?? undefined : undefined} reviewCount={p.rating_count || undefined} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: BASE },
        { name: 'Shop', url: `${BASE}/shop` },
        ...(cat ? [{ name: cat.name, url: `${BASE}/shop/category/${cat.slug}` }] : []),
        { name: p.title, url: productUrl },
      ]} />
      {faqs.length > 0 && <FaqSchema items={faqs.map((f) => ({ question: f.question, answer: f.answer }))} />}
      {bundleItems.length > 0 && (
        <ItemListSchema name={`What's included in ${p.title}`} url={productUrl}
          items={bundleItems.map((item, i) => ({ name: item.title, url: `${BASE}/shop/${item.slug}`, position: i + 1 }))} />
      )}

      <TrackView type="product" id={p.id} />

      <ProductDetailClient
        product={product as any}
        related={related as any}
        reviews={reviews as any}
        bundleItems={bundleItems as any}
        faqs={faqs}
        howToSteps={howToSteps}
        imageSizes={imageSizes}
      />
    </>
  )
}
