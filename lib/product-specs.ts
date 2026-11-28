// lib/product-specs.ts — product facts derived from each product's OWN data.
//
// The product page, its "At a glance" box, HowTo schema and FAQ fallbacks all
// read from here, so nothing on the page claims a size, page count or layout
// the product doesn't actually have.
import { stripHtml } from '@/lib/richtext'

const SIZE_LABELS: Record<string, string> = { a4: 'A4', a5: 'A5', us_letter: 'US Letter' }
const SIZE_ORDER = ['a4', 'a5', 'us_letter']

/** Sizes a product ships in. Source of truth: the uploaded size files
 *  (planner_files). Older products without per-size uploads fall back to the
 *  sizes their description names. Empty when neither says. */
export function productSizes(plannerFiles: unknown, description?: string | null): string[] {
  const files = (plannerFiles ?? {}) as Record<string, unknown>
  const fromFiles = SIZE_ORDER.filter((k) => files[k]).map((k) => SIZE_LABELS[k])
  if (fromFiles.length) return fromFiles

  const text = stripHtml(description ?? '')
  const found: string[] = []
  if (/\bA4\b/i.test(text)) found.push('A4')
  if (/\bA5\b/i.test(text)) found.push('A5')
  if (/\bUS[\s-]?Letter\b|\bLetter[\s-]size\b/i.test(text)) found.push('US Letter')
  return found
}

/** Page count: the explicit field, else the "N pages" the description states. */
export function productPageCount(pageCount: number | null | undefined, description?: string | null): number | null {
  if (pageCount && pageCount > 0) return pageCount
  const m = stripHtml(description ?? '').match(/\b(\d{2,4})\s*\+?\s*(?:-\s*)?pages?\b/i)
  return m ? Number(m[1]) : null
}

/** "A4, A5 and US Letter" */
export function joinList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? ''
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}
