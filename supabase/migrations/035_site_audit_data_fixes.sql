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
UPDATE products
SET    status = 'archived'
WHERE  slug = 'the-weekly-table-2'
AND    status = 'active'
AND    EXISTS (SELECT 1 FROM products WHERE slug = 'the-weekly-table' AND status = 'active');

-- ------------------------------------------------------------
-- NOT automated (needs a human decision) — run these SELECTs and fix by hand:
--
-- a) Other possible duplicates (room-to-breathe ×3, the-whole-picture ×2):
--    SELECT slug, title, price, status, created_at FROM products
--    WHERE slug ~ '^(room-to-breathe|the-whole-picture)(-\d+)?$' ORDER BY slug;
--    Archive the copies, then add a 301 for each in next.config.js.
--
-- b) Wedding planner filed under Business Planners:
--    SELECT p.slug, c.slug FROM products p JOIN categories c ON c.id = p.category_id
--    WHERE p.title ILIKE '%wedding%';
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
-- e) Underscore slugs (wisdom_the_scope_of_understanding,
--    open_tabs_adhd_mental_load_planner): rename to hyphens, then add 301s
--    from the old slugs in next.config.js in the same deploy.
--
-- f) site_settings.social_pinterest — the footer uses it (pinterest.com/adoyodavid)
--    while code/schema use pinterest.com/arwignplanners. Pick one and set
--    both this row and CONTACT.social.pinterest in lib/site-config.ts.
-- ------------------------------------------------------------
