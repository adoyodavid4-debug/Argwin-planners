import type { Metadata } from 'next'
import { DEFAULT_OG_IMAGES } from '@/lib/seo'
import PersonalizedClient from './PersonalizedClient'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.arwignplanners.com'

export const metadata: Metadata = {
  title: { absolute: 'Personalised Notebooks — Designed Around You | Arwign Planners' },
  description: 'Custom-made digital notebooks built to order. Choose your colourway, size, motif and templates — we design a hyperlinked notebook just for you. GoodNotes & Notability ready.',
  alternates: { canonical: `${BASE_URL}/notebooks/personalized` },
  openGraph: {
    title: 'Personalised Notebooks — Arwign Planners',
    description: 'Custom-made digital notebooks built to order — choose your colourway, size and motif.',
    url: `${BASE_URL}/notebooks/personalized`,
    type: 'website',
    images: DEFAULT_OG_IMAGES,
  },
}

export default function PersonalizedNotebooksPage() {
  return <PersonalizedClient />
}
