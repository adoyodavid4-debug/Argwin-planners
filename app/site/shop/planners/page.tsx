import { permanentRedirect } from 'next/navigation'

export default function PlannersShortcut({ searchParams }: { searchParams: Record<string, string> }) {
  const qs = new URLSearchParams(searchParams as Record<string, string>).toString()
  permanentRedirect(`/shop/category/digital-planners${qs ? `?${qs}` : ''}`)
}
