// lib/site-config.ts — one source of truth for business facts that appear on
// many pages (footer, legal pages, FAQ, schema). Change them here, not inline.

export const CONTACT = {
  supportEmail: 'support@arwignplanners.com',
  social: {
    instagram: 'https://instagram.com/arwignplanners',
    youtube:   'https://youtube.com/@arwignplanners',
    pinterest: 'https://pinterest.com/arwignplanners',
    tiktok:    'https://tiktok.com/@arwignplanners',
  },
} as const

// What checkout actually offers (app/site/checkout/CheckoutClient.tsx):
// PayPal is always on; card payments run through Paystack (Visa/Mastercard)
// once NEXT_PUBLIC_PAYSTACK_ENABLED=true. Stripe is not used for digital
// orders. Keep every page's wording in sync with this.
export const PAYMENTS = {
  short:     'PayPal · Visa · Mastercard',
  sentence:  'PayPal, or Visa and Mastercard cards (processed by Paystack)',
  providers: 'PayPal and Paystack',
} as const

// Legal seller details for Terms/Privacy (GDPR Art. 13 requires the data
// controller's identity and contact details). Fill these in — sections that
// need them render only once they're set.
export const LEGAL = {
  /** Registered business or trading name of the person/company selling, e.g. "Jane Doe trading as Arwign Planners". */
  sellerName: '' as string,
  /** Postal address for legal notices. */
  address: '' as string,
  /** e.g. "Kenya" or "England and Wales". */
  governingLaw: '' as string,
} as const
