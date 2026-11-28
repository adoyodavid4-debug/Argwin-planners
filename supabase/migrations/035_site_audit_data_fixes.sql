-- ============================================================
--  035 — Data fixes from the November 2026 site audit.
--  Safe to re-run: every statement is idempotent.
--
--  Code-side fixes ship in the same commit; these are the parts
--  that live in the database. Review each block before running.
-- ============================================================

-- 1. Announcement bar: "Free instant download…" read as if the planners
--    were free. Only replaces the old default, never a custom message.
UPDATE site_settings
SET    value = to_jsonb('✦ Instant download on every digital planner · Shop Now ✦'::text)
WHERE  key = 'announcement_text'
AND    value = to_jsonb('✦ Free instant download on all digital planners · Shop Now ✦'::text);

-- 2. Placeholder testimonials seeded by migration 013 / SETUP_FROM_ZERO.
--    They are labelled "Verified buyer" but are not real customers
--    (FTC 16 CFR Part 465 bans fake reviews). Hide them; add real ones
--    in Admin → Testimonials. Matched on the exact seeded quotes so a
--    real customer who happens to share a name is never touched.
UPDATE testimonials
SET    is_active = FALSE
WHERE  is_active = TRUE
AND    quote IN (
  'Genuinely the most beautiful planner I have ever used. The hyperlinks make it so fast to navigate that I have finally stuck to a routine — and it looks gorgeous on my iPad every single morning.',
  'Downloaded it in seconds and had it set up before my coffee was ready. Worth every penny.',
  'I have bought planners I never opened. This one I actually look forward to — the design just makes you want to plan.',
  'The layouts are gorgeous and the tabs just work. Easily my favourite purchase this year.',
  'A game-changer for my study system — everything finally lives in one tidy, hyperlinked notebook.',
  'Changed how I plan my entire week. I keep recommending it to everyone at work.'
);

-- 3. Duplicate listing: /shop/the-weekly-table-2 is identical to
--    /shop/the-weekly-table. next.config.js now 301s the duplicate URL;
--    archive the row so it leaves listings, search and the sitemap.
--    Same for /shop/the-whole-picture, an identical copy (same PDF) of
--    /shop/the-whole-picture-budget-planner, which is kept because it has orders.
--    (Applied to production 2026-11-28.)
UPDATE products
SET    status = 'archived'
WHERE  slug IN ('the-weekly-table-2', 'the-whole-picture')
AND    status = 'active'
AND    NOT EXISTS (SELECT 1 FROM order_items oi WHERE oi.product_id = products.id);

-- 4. Applied to production 2026-11-28 (owner-approved):
--    • 5 descriptions (in-bloom, what-works, yes-i-do-wedding-planner, show-up,
--      paid) changed from "A5, A4 and US Letter / six files" to A4 only — each
--      product ships a single A4 hyperlinked PDF.
--    • New category wedding-planners; yes-i-do-wedding-planner moved into it
--      (was under business-planners).
--    • site_settings.social_pinterest = https://pinterest.com/arwignplanners
INSERT INTO categories (name, slug, description, icon, sort_order, is_featured)
VALUES ('Wedding Planners', 'wedding-planners',
        'Hyperlinked digital wedding planners to organise the day, the budget and everything around it. Instant download, GoodNotes and Notability ready.',
        'heart', 15, FALSE)
ON CONFLICT (slug) DO NOTHING;
UPDATE products SET category_id = (SELECT id FROM categories WHERE slug = 'wedding-planners')
WHERE slug = 'yes-i-do-wedding-planner';
UPDATE site_settings SET value = to_jsonb('https://pinterest.com/arwignplanners'::text)
WHERE key = 'social_pinterest';

-- 5. Underscore slugs — owner-approved; run AFTER this branch is deployed
--    (the product page redirects between _ and - spellings either way):
--    UPDATE products SET slug = replace(slug, '_', '-')
--    WHERE slug IN ('wisdom_the_scope_of_understanding', 'open_tabs_adhd_mental_load_planner');

-- ------------------------------------------------------------
-- NOT automated (needs a human decision) — run these SELECTs and fix by hand:
--
-- a) room-to-breathe ×3 were checked: three different PDFs, so they are
--    distinct products (consider clearer titles), not duplicates.
--
-- c) Products whose description names sizes the uploaded files don't have
--    (e.g. "A5, A4 and US Letter" with only an A4 file). Either upload the
--    missing size files or correct the description:
--    SELECT slug, planner_files, page_count FROM products
--    WHERE status = 'active' AND description ~* '(A5|US Letter)'
--    AND NOT (planner_files ? 'a5' OR planner_files ? 'us_letter');
--
-- d) Fill in page_count where it's NULL (the product page now falls back to
--    the "N pages" in the description, but the column is the source of truth).
--
-- ------------------------------------------------------------
