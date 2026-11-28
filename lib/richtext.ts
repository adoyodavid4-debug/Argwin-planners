/**
 * Helpers for product descriptions that may be either legacy plain text
 * or rich HTML produced by the admin editor (Tiptap).
 */

/** True when the string contains HTML markup (rich description). */
export function isRichText(value: string | null | undefined): boolean {
  if (!value) return false
  return /<\/?[a-z][^>]*>/i.test(value)
}

/**
 * Strip tags and decode common entities so rich HTML can be reused as
 * plain text (taglines, meta descriptions, search haystacks, OG images).
 * Regex-based on purpose — it must run on the server without a DOM.
 */
export function stripHtml(value: string | null | undefined): string {
  if (!value) return ''
  return value
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|div|li|h[1-6]|blockquote|tr)>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Plain-text excerpt of a description regardless of its format. Never cuts a
 * word in half: it ends on the last full sentence that fits, else the last
 * whole word (with an ellipsis). Result length ≤ maxLength.
 */
export function descriptionExcerpt(value: string | null | undefined, maxLength = 160): string {
  const text = stripHtml(value)
  if (text.length <= maxLength) return text
  const window = text.slice(0, maxLength)
  // Prefer a sentence end, as long as it keeps at least ~60% of the budget.
  const sentenceEnd = Math.max(window.lastIndexOf('. '), window.lastIndexOf('! '), window.lastIndexOf('? '))
  if (sentenceEnd >= maxLength * 0.6) return window.slice(0, sentenceEnd + 1)
  const cut = window.slice(0, maxLength - 1)
  const lastSpace = cut.lastIndexOf(' ')
  const words = (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:—–-]+$/, '')
  return `${words}…`
}

/**
 * A short tagline from a description: the opening sentence(s), extended until
 * it reads as a full thought (≥ 40 chars), capped on a word boundary.
 */
export function descriptionTagline(value: string | null | undefined, maxLength = 140): string {
  const sentences = stripHtml(value).split(/(?<=[.!?])\s+/).filter(Boolean)
  let out = ''
  for (const s of sentences) {
    out = out ? `${out} ${s}` : s
    if (out.length >= 40) break
  }
  return descriptionExcerpt(out, maxLength)
}
