import { Download, Link2, Tablet, Printer } from 'lucide-react'

// Factual product attributes only. The rotating customer quotes that used to
// sit here were placeholders, not real reviews, so they've been removed; real
// testimonials appear in the homepage Testimonials section once added in Admin.
export default function SocialProof() {
  const stats = [
    { icon: Download, value: 'Instant', label: 'Download' },
    { icon: Link2, value: 'Hyperlinked', label: 'PDF navigation' },
    { icon: Tablet, value: 'GoodNotes', label: '& Notability ready' },
    { icon: Printer, value: 'Print-ready', label: 'Sizes listed per product' },
  ]

  return (
    <section className="border-b py-8" style={{ borderColor: 'var(--border)', background: 'var(--bg-card)' }} aria-label="Why Arwign">
      <div className="container-site">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-5">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col">
              <span className="inline-flex items-center gap-1.5 font-display text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                <Icon size={16} style={{ color: 'var(--gold)' }} /> {value}
              </span>
              <span className="text-[11px] uppercase tracking-widest mt-0.5" style={{ color: 'var(--text-muted)', letterSpacing: '0.08em' }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
