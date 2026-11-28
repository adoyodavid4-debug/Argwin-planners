// lib/category-seo.ts — search-focused copy for each category page.
//
// One place for a category's <title>, meta description, H1, intro, long-form
// section and FAQs (the FAQs also feed FAQPage structured data). Keyword
// targets come from Search Console + keyword research (Nov 2026); every claim
// here must hold for EVERY product in that category — per-product facts
// (pages, sizes, formats) belong on the product page.
//
// Categories without an entry fall back to the DB name/description.

export interface CategorySeo {
  /** <title> without the brand suffix (the layout template adds it). ≤ 45 chars. */
  title: string
  /** Meta description, ~140–155 chars. */
  description: string
  h1: string
  /** Short line above the H1. */
  eyebrow: string
  /** 1–2 sentences under the H1. */
  intro: string
  /** Long-form section near the bottom of the page. */
  sections: { heading: string; body: string[] }[]
  faqs: { q: string; a: string }[]
  /** Products named in the copy — rendered as links (internal linking). */
  picks?: { label: string; slug: string }[]
  /** Related blog guides. */
  guides?: { label: string; slug: string }[]
}

const FORMAT_FAQ = {
  q: 'What file do I get, and which apps does it work in?',
  a: 'A hyperlinked A4 PDF, delivered as an instant download. It opens in GoodNotes, Notability, Noteshelf, Xodo and any PDF annotation app on iPad, Android tablets and computers, and you can print it at home.',
}

export const CATEGORY_SEO: Record<string, CategorySeo> = {
  'adhd-planners': {
    title: 'ADHD Planners for Adults — Digital & Printable',
    description: 'ADHD planners for adults, built for how your brain actually works: task starters, brain dumps, routines and energy planning. Hyperlinked A4 PDF.',
    h1: 'ADHD Planners for Adults',
    eyebrow: 'Built for ADHD brains',
    intro: 'Planners designed around executive function, not against it — fewer boxes to fill, more help getting started, and room for the days that don’t go to plan.',
    sections: [
      {
        heading: 'What makes a planner ADHD-friendly?',
        body: [
          'Most planners assume you will sit down every morning, fill in every box and remember to come back. ADHD brains rarely work that way. A good ADHD planner lowers the cost of starting, makes the important things visible, and forgives the gaps when life gets loud.',
          'Each Arwign ADHD planner is built around one real problem — starting tasks, the mental load of a household, hyperfocus, morning routines, work, health admin or a late diagnosis — so you are not wading through pages that are not for you.',
        ],
      },
      {
        heading: 'Which ADHD planner should I choose?',
        body: [
          'If getting started is the hardest part, look at The First Five Minutes or Now, Not Later. If the problem is everything you are holding in your head, Open Tabs and Everything, Eventually give it somewhere to go. Working parents usually start with The Juggle; office days are what The Nine to Five Brain is for; and Second Act is written for adults diagnosed later in life.',
          'They are hyperlinked digital planners, so you tap a tab instead of scrolling, and none of them are pre-dated — miss a week and simply carry on.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the best planner for ADHD?', a: 'The one that matches the problem you actually have. Choose a task-starter planner if beginning is hard, a mental-load planner if you are holding too much in your head, or a routine planner if mornings and evenings fall apart. Every Arwign ADHD planner focuses on one of these instead of trying to do everything.' },
      { q: 'Are these ADHD planners dated?', a: 'No. None of them have pre-printed dates, so you can start any day and skip days without wasted pages or guilt.' },
      { q: 'Do ADHD planners work for women and mums?', a: 'Yes. Several are written with ADHD women and parents in mind — The Juggle for working parents and Open Tabs for the household mental load are the most popular starting points.' },
      FORMAT_FAQ,
    ],
    picks: [
      { label: 'The First Five Minutes', slug: 'the-first-five-minutes-adhd-task-starter-planner' },
      { label: 'Now, Not Later', slug: 'now-not-later-adhd-anti-procrastination-planner' },
      { label: 'Open Tabs', slug: 'open-tabs-adhd-mental-load-planner' },
      { label: 'Everything, Eventually', slug: 'everything-eventually-adhd-master-planner' },
      { label: 'The Juggle', slug: 'the-juggle-adhd-working-parent-planner' },
      { label: 'The Nine to Five Brain', slug: 'the-nine-to-five-brain-adhd-work-planner' },
      { label: 'Second Act', slug: 'second-act-adhd-late-diagnosed-adult-planner' },
    ],
    guides: [
      { label: 'ADHD-friendly planning: what actually works', slug: 'adhd-friendly-planning-what-works' },
      { label: 'The mental load, explained', slug: 'mental-load-household-cognitive-labour' },
    ],
  },

  'wellness-planners': {
    title: 'Wellness & Self-Care Planners',
    description: 'Wellness, self-care and mental health planners for calmer days: mood, energy, gratitude, recovery and routines. Hyperlinked A4 PDF for GoodNotes.',
    h1: 'Wellness & Self-Care Planners',
    eyebrow: 'Mind, body & rest',
    intro: 'Gentle planners for looking after yourself — energy and mood tracking, gratitude, recovery, faith and routines that hold up on hard days.',
    sections: [
      {
        heading: 'A wellness planner for the season you are in',
        body: [
          'Self-care looks different in a burnout year than in a fresh-start year. That is why this collection covers specific seasons of life: rebuilding after a crisis, living with fatigue or chronic illness, anxiety, grief, new beginnings, faith and gratitude, and simply wanting calmer, steadier days.',
          'Each planner keeps the structure light. Short daily check-ins, weekly reflections and space to notice patterns in your energy and mood — without turning rest into another to-do list.',
        ],
      },
      {
        heading: 'Digital wellness planning on your tablet',
        body: [
          'Every planner is a hyperlinked PDF: tap the tabs to move between sections, write with your stylus in GoodNotes or Notability, and duplicate any page you want more of. Prefer paper? Print the pages you use most.',
        ],
      },
    ],
    faqs: [
      { q: 'What is a wellness planner?', a: 'A planner focused on how you are doing rather than only what you are doing — tracking things like mood, energy, sleep, gratitude and rest alongside your plans, so you can spot patterns and look after yourself.' },
      { q: 'Is a wellness planner a substitute for therapy?', a: 'No. These planners are reflection and organisation tools. If you are struggling, please speak to a doctor or mental health professional — a planner can sit alongside that support, not replace it.' },
      { q: 'Which wellness planner is best for low energy or chronic illness?', a: 'Start with Ebb & Flow (energy and fatigue) or One Spoon at a Time (chronic illness and spoon theory). Both plan around the energy you actually have.' },
      FORMAT_FAQ,
    ],
    picks: [
      { label: 'Ebb & Flow', slug: 'ebb-flow-energy-fatigue-planner' },
      { label: 'One Spoon at a Time', slug: 'one-spoon-at-a-time-a-chronic-illness-spoonie-wellness-planner' },
    ],
    guides: [
      { label: 'Spoon theory planning for a low-energy week', slug: 'spoon-theory-planning-low-energy-week' },
    ],
  },

  'digital-planners': {
    title: 'Undated Digital Planners for iPad & GoodNotes',
    description: 'Undated digital planners for iPad, GoodNotes and Notability. Hyperlinked monthly planners in beautiful cover designs — instant download, start any month.',
    h1: 'Undated Digital Planners',
    eyebrow: 'Hyperlinked · GoodNotes ready',
    intro: 'Hyperlinked monthly planners for iPad and tablets. Pick a cover you love, open it in GoodNotes or Notability, and start in any month of the year.',
    sections: [
      {
        heading: 'How a hyperlinked digital planner works',
        body: [
          'A digital planner is a PDF with built-in links. Tap a month tab and you jump straight to it; tap the index and you are back where you started. Open it in GoodNotes, Notability or any PDF annotation app and write on it with your stylus, just like paper — but you can undo, duplicate pages and never run out of space.',
          'Because these planners are undated, you are never a few weeks behind. Start whenever you like, skip a month without wasting pages, and keep using the same file year after year.',
        ],
      },
      {
        heading: 'Choosing your digital planner',
        body: [
          'The planners in this collection share the same practical monthly layout, so the choice is about how it looks and feels: botanicals, florals, deep jewel tones, starry skies or clean modern patterns. Choose the one you will enjoy opening every day.',
        ],
      },
    ],
    faqs: [
      { q: 'Do I need an iPad to use a digital planner?', a: 'No. An iPad with GoodNotes or Notability is the most popular setup, but the planners also work on Android tablets, Windows and Mac computers with any PDF app that supports links and handwriting or typing.' },
      { q: 'What does undated mean?', a: 'The pages have no pre-printed dates. You write the month and dates in yourself, so you can start at any point in the year and never waste pages.' },
      { q: 'How do I import a planner into GoodNotes?', a: 'Download the PDF, tap Share and choose “Open in GoodNotes” (or import it from the Files app inside GoodNotes). The tabs and links come across automatically.' },
      FORMAT_FAQ,
    ],
    guides: [
      { label: 'How to set up a digital planner in GoodNotes', slug: 'how-to-set-up-digital-planner-goodnotes' },
      { label: 'Digital vs paper planners: an honest comparison', slug: 'digital-vs-paper-planners-honest-comparison' },
    ],
  },

  'student-planners': {
    title: 'Student & Study Planners — Digital and Printable',
    description: 'Student and study planners for school, college and university: deadlines, revision, exam stress and student wellbeing. Hyperlinked A4 PDF.',
    h1: 'Student & Study Planners',
    eyebrow: 'For school, college & university',
    intro: 'Planners for getting through the term in one piece — study plans, deadlines and revision, with real room for stress, self-doubt and rest.',
    sections: [
      {
        heading: 'A study planner that cares how you are doing',
        body: [
          'Student life is not only assignments. This collection pairs study planning with the things that actually derail a term: procrastination, exam anxiety, burnout, moving somewhere new and the pressure to keep up. Pick the planner that fits the stretch you are in.',
          'Use them for school, college, university or postgraduate study, on your tablet with a stylus or printed at home.',
        ],
      },
      {
        heading: 'Popular picks',
        body: [
          'Beating My Tight Study Deadlines and The One Step Ahead focus on getting work done on time. Exam Season — Calm and The Anxious Student’s Companion are for revision periods. Settling In and New School, New Start help with fresh starts, and Living through the Burnout is for the terms that take more than they give.',
        ],
      },
    ],
    faqs: [
      { q: 'What should a student planner include?', a: 'Somewhere to see deadlines at a glance, a weekly plan for study sessions, and space to break big assignments into steps. The best ones also make room for rest and stress, because that is usually what derails a plan.' },
      { q: 'Are these planners dated to the academic year?', a: 'No. They are undated, so they work for any school or university calendar and you can start mid-term.' },
      { q: 'Can I use a digital study planner on a laptop?', a: 'Yes. Any PDF app that supports links and annotations works, though most students use an iPad or tablet with a stylus.' },
      FORMAT_FAQ,
    ],
    picks: [
      { label: 'Beating My Tight Study Deadlines', slug: 'beating-my-tight-study-deadlines' },
      { label: 'The One Step Ahead', slug: 'the-one-step-ahead-a-warm-anti-procrastination-planner-for-university-and-college-students' },
      { label: 'Exam Season — Calm', slug: 'exam-season-calm' },
      { label: 'The Anxious Student’s Companion', slug: 'the-anxious-students-companion' },
      { label: 'Settling In', slug: 'settling-in-a-warm-companion-for-finding-your-feet-somewhere-new' },
      { label: 'New School, New Start', slug: 'new-school-new-start' },
      { label: 'Living through the Burnout', slug: 'living-through-the-burnout' },
    ],
    guides: [
      { label: 'Why revision timetables fail', slug: 'why-revision-timetables-fail' },
    ],
  },

  'meal-planners': {
    title: 'Meal Planners — Weekly Digital Meal Planning',
    description: 'Digital meal planners for weekly menus, shopping lists, batch cooking, budgets and low-energy cooking. Hyperlinked A4 PDF — print or plan on your tablet.',
    h1: 'Meal Planners',
    eyebrow: 'Plan · shop · cook',
    intro: 'Weekly meal planners for real kitchens — feeding a family on a budget, batch cooking, low-energy evenings and finally answering “what’s for dinner?”.',
    sections: [
      {
        heading: 'A weekly meal planner for how you actually cook',
        body: [
          'Every meal planner here starts from a different real-life problem: spending less (Feed the Week for Less, The Pantry First Planner), cooking once and eating twice (Batch & Breathe, Six Nights, Sorted), cooking when you have little energy (The Low-Spoon Kitchen, Enough for Tonight) or rotating dependable favourites (The Same Ten Meals).',
          'Plan the week’s meals, build the shopping list from it, and keep track of what is already in the cupboard so less goes to waste.',
        ],
      },
    ],
    faqs: [
      { q: 'How do I start meal planning?', a: 'Pick a planning day, check what you already have, choose a handful of meals for the week (with one easy fallback night), then write the shopping list straight from that plan. A meal planner keeps all four steps on one page.' },
      { q: 'Can I print these meal planners?', a: 'Yes. Plan digitally on a tablet, or print the weekly pages and keep them on the fridge.' },
      FORMAT_FAQ,
    ],
    picks: [
      { label: 'Feed the Week for Less', slug: 'feed-the-week-for-less' },
      { label: 'The Pantry First Planner', slug: 'the-pantry-first-planner' },
      { label: 'Batch & Breathe', slug: 'batch-breathe' },
      { label: 'Six Nights, Sorted', slug: 'six-nights-sorted' },
      { label: 'The Low-Spoon Kitchen', slug: 'the-low-spoon-kitchen' },
      { label: 'Enough for Tonight', slug: 'enough-for-tonight' },
      { label: 'The Same Ten Meals', slug: 'the-same-ten-meals' },
    ],
  },

  'digital-notebooks': {
    title: 'Digital Notebooks for GoodNotes & iPad',
    description: 'Hyperlinked digital notebooks for GoodNotes, Notability and iPad. Lined and dotted pages with tabbed sections in beautiful cover designs. Instant download.',
    h1: 'Digital Notebooks',
    eyebrow: 'Tabbed · lined & dotted',
    intro: 'Hyperlinked digital notebooks with tabbed sections — for notes, study, work and journalling on your iPad or tablet.',
    sections: [
      {
        heading: 'Why use a digital notebook?',
        body: [
          'A digital notebook gives you the feel of writing by hand with the tidiness of a file: tabbed sections you can jump between, pages you can duplicate or rearrange, and everything searchable and backed up. Open it in GoodNotes or Notability and write with your stylus.',
          'Every Arwign notebook shares the same practical inside. The difference is the cover, from soft florals and botanicals to dark academia, retro and minimal designs.',
        ],
      },
      {
        heading: 'Want something made just for you?',
        body: ['If you would like your name, your colours or your own section layout, see our personalised notebooks, designed to order.'],
      },
    ],
    faqs: [
      { q: 'What is the difference between a digital notebook and a digital planner?', a: 'A planner is organised around time (months, weeks, days). A notebook is organised around topics, with tabbed sections for notes, ideas or subjects.' },
      { q: 'Can I add more pages to a digital notebook?', a: 'Yes. In GoodNotes or Notability you can duplicate any page or add blank ones, so you never run out of space.' },
      FORMAT_FAQ,
    ],
  },

  'budget-planners': {
    title: 'Budget Planners — Digital Budget & Savings Planner',
    description: 'Digital budget planners to track income, bills, spending, savings and debt. Simple monthly money pages, hyperlinked A4 PDF for GoodNotes or print.',
    h1: 'Budget Planners',
    eyebrow: 'Money, made calm',
    intro: 'Budget planners that turn money into a short, regular habit — income, bills, spending, savings and debt, all in one place.',
    sections: [
      {
        heading: 'How a budget planner helps',
        body: [
          'Budgeting works when you can see everything together and come back to it often. A budget planner gives each month the same structure: what is coming in, what is going out, what you are saving and what you owe. Over a few months the patterns become obvious.',
          'Choose a planner by the goal you have now: getting the household’s spending under control, building savings, paying down debt, or seeing your whole financial picture in one journal.',
        ],
      },
    ],
    faqs: [
      { q: 'What should I track in a budget planner?', a: 'Income, fixed bills, day-to-day spending, savings and any debt payments. Reviewing them together once a week is what makes the habit stick.' },
      { q: 'Is a digital budget planner better than a spreadsheet?', a: 'It is calmer and more visual. You write by hand on your tablet, which many people find easier to keep up than a spreadsheet, and you can print pages too.' },
      FORMAT_FAQ,
    ],
    guides: [
      { label: 'A simple budget system on your iPad', slug: 'simple-budget-system-ipad' },
      { label: 'Budgeting with an irregular income', slug: 'budgeting-with-irregular-income' },
    ],
  },

  'business-planners': {
    title: 'Small Business Planners for Makers & Creatives',
    description: 'Small business planners for makers, creatives and solo founders: goals, pricing, bookkeeping, content and weekly planning. Hyperlinked A4 PDF.',
    h1: 'Small Business Planners',
    eyebrow: 'For makers & solo founders',
    intro: 'Business planners for people running something small and real — makers, creatives, freelancers and solo founders.',
    sections: [
      {
        heading: 'A business planner for small, real businesses',
        body: [
          'Big-company planners assume a team and a strategy department. These are built for one person doing everything: planning the year, pricing work properly, keeping the books, showing up online and getting paid.',
          'The MADE TO LAST. set covers a maker’s whole operation in three linked books — GROUNDWORK. for the foundations (pricing, systems and a twelve-month growth map), THE LONG YEAR. for undated weekly planning and THE COUNT. for bookkeeping and pricing. IN BLOOM, PAID, SHOW UP and WHAT WORKS each focus on a single part of running a creative business.',
        ],
      },
    ],
    faqs: [
      { q: 'What is a small business planner?', a: 'A planner that combines goal setting and weekly planning with the business side: pricing, income and expenses, content and clients. It keeps your plans and your numbers in one place.' },
      { q: 'Are these planners right for freelancers and creators?', a: 'Yes. They are written for solo businesses — makers, freelancers, creators and small shops — rather than large teams.' },
      FORMAT_FAQ,
    ],
    picks: [
      { label: 'MADE TO LAST. (3-book set)', slug: 'made-to-last' },
      { label: 'GROUNDWORK.', slug: 'groundwork' },
      { label: 'THE LONG YEAR.', slug: 'the-long-year' },
      { label: 'THE COUNT.', slug: 'the-count' },
    ],
    guides: [
      { label: 'From hobby to income: a plan for solo creatives', slug: 'hobby-to-income-plan-solo-creatives' },
    ],
  },

  'planner-bundles': {
    title: 'Planner Bundles — Save on Linked Planner Sets',
    description: 'Planner bundles: linked digital planner sets priced below buying each book separately. Hyperlinked A4 PDFs for GoodNotes and Notability, instant download.',
    h1: 'Planner Bundles',
    eyebrow: 'Linked sets · better value',
    intro: 'Planners that are designed to work together, bundled at a lower price than buying them one by one.',
    sections: [
      {
        heading: 'Why buy a planner bundle?',
        body: ['A bundle gives you a complete system rather than a single book, with planners designed to link up, and it costs less than buying each one separately. Each bundle page lists exactly which planners are included.'],
      },
    ],
    faqs: [FORMAT_FAQ],
  },

  'habit-trackers': {
    title: '66-Day Habit Tracker — Digital & Printable',
    description: 'A 66-day digital habit tracker based on habit-formation research. Track habits daily, review weekly and build routines that stick. Hyperlinked A4 PDF.',
    h1: 'Habit Trackers',
    eyebrow: 'Build habits that stick',
    intro: 'Research suggests a new habit takes about 66 days on average to become automatic. Our habit tracker is built around that timeline.',
    sections: [
      {
        heading: 'Why 66 days?',
        body: [
          'The popular “21 days to form a habit” idea does not hold up. In a well-known University College London study, it took participants 66 days on average for a new behaviour to become automatic, with a wide range either side. The Arwign 66-Day Habit Tracker gives each habit that full runway, with gentle review prompts to spot what is sticking and what needs a smaller version.',
          'Read more in our guide to the science of the 66-day habit loop.',
        ],
      },
    ],
    faqs: [
      { q: 'How many days does it take to form a habit?', a: 'About 66 days on average in a University College London study, but it varied widely from person to person. Consistency matters more than a perfect streak.' },
      FORMAT_FAQ,
    ],
    picks: [
      { label: 'Arwign 66-Day Habit Tracker', slug: 'arwign-66-day-habit-tracker' },
    ],
    guides: [
      { label: 'The science of the 66-day habit loop', slug: 'science-66-day-habit-loop' },
    ],
  },

  'wedding-planners': {
    title: 'Digital Wedding Planner Book',
    description: 'A digital wedding planner book for GoodNotes: budget, guests, suppliers, timelines and the conversations that matter. Hyperlinked A4 PDF, instant download.',
    h1: 'Wedding Planners',
    eyebrow: 'Plan the day — and the marriage',
    intro: 'A digital wedding planner that keeps the budget, guest list, suppliers and timeline in one place, and makes room for the two of you.',
    sections: [
      {
        heading: 'A wedding planner book, on your iPad',
        body: [
          'Yes, I Do covers the practical side of a wedding — budget, guests, suppliers and the run-up timeline — and the part most planners skip: talking honestly about money, expectations and the life you are building together.',
          'Because it is digital, you can share it between devices, duplicate pages as plans change and never lose the binder.',
        ],
      },
    ],
    faqs: [
      { q: 'When should I start using a wedding planner?', a: 'As soon as you start making decisions, usually 12–18 months before the day. Starting with the budget and the guest list makes every later decision easier.' },
      FORMAT_FAQ,
    ],
    guides: [
      { label: 'Wedding planning without the checklist overwhelm', slug: 'wedding-planning-checklist-overwhelm' },
    ],
  },
}

export function categorySeo(slug: string): CategorySeo | null {
  return CATEGORY_SEO[slug] ?? null
}
