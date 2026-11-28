import type { Metadata } from 'next'
import { DEFAULT_OG_IMAGES } from '@/lib/seo'
import { BreadcrumbSchema } from '@/components/seo/JsonLd'
import ContactClient from './ContactClient'

const BASE = 'https://www.arwignplanners.com'

export const metadata: Metadata = {
  title: { absolute: 'Contact Us — Arwign Planners' },
  description:
    'Get in touch with the Arwign Planners team — questions about orders, products, or ideas for new planners. We reply to every message within 1–2 business days.',
  alternates: { canonical: 'https://www.arwignplanners.com/contact' },
  openGraph: {
    title: 'Contact Arwign Planners',
    description: 'Questions about an order, a product, or an idea you’d like to share? Get in touch — we reply to every message.',
    images: DEFAULT_OG_IMAGES,
    url: 'https://www.arwignplanners.com/contact',
  },
}

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema items={[
        { name: 'Home', url: BASE },
        { name: 'Contact', url: `${BASE}/contact` },
      ]} />
      <ContactClient />
    </>
  )
}
