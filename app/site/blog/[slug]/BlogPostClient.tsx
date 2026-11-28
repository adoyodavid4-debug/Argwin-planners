'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import {
  Clock, Tag, ChevronRight, ArrowRight,
  ArrowLeft, BookOpen, Lightbulb, Check, Trophy,
  List, ArrowUpRight, Twitter, Facebook, Linkedin, Link as LinkIcon, MessageCircle,
} from 'lucide-react'
import toast from 'react-hot-toast'
import Markdown from '@/components/blog/Markdown'
import type { BlogPost } from '../blog-data'
import { useBlogLike, BlogActionBar, HeartBurst } from '@/components/blog/BlogActions'
import BlogComments, { type Comment as BlogCommentT } from '@/components/blog/BlogComments'

export interface BlogEngagement {
  postId:        string
  likeCount:     number
  commentCount:  number
  comments:      BlogCommentT[]
  saved:         boolean
  isLoggedIn:    boolean
  currentUserId: string | null
}

const slugifyHeading = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

// ── Prose helpers ─────────────────────────────────────────────
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12" id={slugifyHeading(title)} style={{ scrollMarginTop: 96 }}>
      <h2
        className="font-display text-2xl md:text-3xl mb-4"
        style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}
      >
        {title}
      </h2>
      {children}
    </section>
  )
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[0.96rem] leading-[1.85] mb-5" style={{ color: 'var(--text-secondary)' }}>
      {children}
    </p>
  )
}

function Callout({ children, icon }: { children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div
      className="flex gap-4 p-5 rounded-2xl border my-6"
      style={{ background: 'rgba(201,168,76,0.07)', borderColor: 'rgba(201,168,76,0.30)' }}
    >
      {icon && <div className="flex-shrink-0 mt-0.5" style={{ color: 'var(--gold)' }}>{icon}</div>}
      <div className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>{children}</div>
    </div>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div
      className="text-center p-5 rounded-2xl border"
      style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}
    >
      <p className="font-display font-semibold mb-1" style={{ fontSize: '2rem', color: 'var(--gold)' }}>{value}</p>
      <p className="text-xs leading-snug" style={{ color: 'var(--text-secondary)' }}>{label}</p>
    </div>
  )
}

function Tip({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 mb-6">
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5"
        style={{ background: 'var(--gold)', color: 'white', fontFamily: 'var(--font-jost)' }}
      >
        {number}
      </div>
      <div>
        <p className="font-semibold mb-1.5 text-[0.95rem]" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-jost)' }}>
          {title}
        </p>
        <div className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{children}</div>
      </div>
    </div>
  )
}

function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote
      className="border-l-4 pl-6 my-8 py-2"
      style={{ borderColor: 'var(--gold)' }}
    >
      <p className="font-display text-xl italic leading-relaxed" style={{ color: 'var(--text-primary)' }}>
        {children}
      </p>
    </blockquote>
  )
}

// ── Full article content keyed by slug ────────────────────────
function HabitLoopArticle() {
  return (
    <>
      <P>
        You have probably heard that habits take 21 days to form. That number is repeated in
        self-help books, motivational posters, and productivity podcasts as though it were settled
        science. It is not. It is a misquoted observation from a plastic surgeon in 1960, and
        believing it may be quietly sabotaging your habit-building efforts.
      </P>
      <P>
        Here is where the number came from, what the peer-reviewed research actually shows, and —
        more importantly — what this means for how you use your habit tracker.
      </P>

      <Section title="Where the &ldquo;21 Days&rdquo; Myth Came From">
        <P>
          In 1960, plastic surgeon Dr. Maxwell Maltz published <em>Psycho-Cybernetics</em>, a
          self-help book that went on to sell over 30 million copies. In it, Maltz noted that his
          patients seemed to take roughly 21 days to adjust to their new appearances after surgery —
          to stop feeling strange when they looked in the mirror.
        </P>
        <P>
          He wrote that it takes &ldquo;a minimum of about 21 days&rdquo; for old mental images to
          dissolve. That vague observation — a minimum, not an average, about physical self-image,
          not behavioural automaticity — got passed through decades of self-help literature until it
          hardened into fact: <em>habits take 21 days</em>.
        </P>
        <Callout icon={<Lightbulb size={16} />}>
          Maltz was describing how long it took surgical patients to feel comfortable with a new
          face. He was not running a controlled study on habit formation. The 21-day figure was
          never meant to be a universal rule.
        </Callout>
      </Section>

      <Section title="What the Research Actually Says">
        <P>
          In 2010, researcher Phillippa Lally and her team at University College London published
          the most rigorous study on habit formation to date in the{' '}
          <em>European Journal of Social Psychology</em>. They followed 96 participants over
          12 weeks as each tried to adopt a new everyday habit — eating a piece of fruit with lunch,
          drinking a bottle of water with breakfast, or going for a 15-minute run before dinner.
        </P>
        <P>
          Participants rated how automatic each behaviour felt on a scale each day. When the data
          was analysed, the pattern was clear but far messier than any 21-day rule could capture.
        </P>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8">
          <Stat value="66 days"  label="Average time to automaticity" />
          <Stat value="18 days"  label="Fastest (simple habits)" />
          <Stat value="254 days" label="Slowest (complex habits)" />
        </div>

        <PullQuote>
          Missing a single day — or even a few scattered days — had no significant impact on
          the final outcome. The trajectory mattered more than perfect consistency.
        </PullQuote>

        <P>
          That last finding is the most important one for anyone using a habit tracker. Occasional
          lapses did not derail habit formation in Lally&rsquo;s data. The streak is not what
          builds the habit. The repeated return to the behaviour is.
        </P>
      </Section>

      <Section title="Why the Range Is So Wide">
        <P>
          The 18&ndash;254 day spread is not random noise. Several factors reliably predict where
          on the distribution a given person and habit will land.
        </P>

        <div className="space-y-4 my-6">
          {[
            {
              factor: 'Complexity',
              detail: `Drinking a glass of water is neurologically much simpler than a 30-minute workout. The more steps a behaviour involves, the more neural pathways need to be consolidated, and the longer automaticity takes.`,
            },
            {
              factor: 'Friction with existing patterns',
              detail: `A habit that slots naturally into your existing routine forms faster than one requiring you to restructure your day. Early morning exercise is harder to automate if your natural sleep pattern runs late.`,
            },
            {
              factor: 'Environmental triggers',
              detail: `Habits anchored to a specific time, location, or preceding action form faster. The cue reduces the cognitive load of remembering to do the behaviour — eventually the context itself fires the routine.`,
            },
            {
              factor: 'Individual neurobiology',
              detail: `People vary in neuroplasticity and dopaminergic reward sensitivity. Some people form habits faster simply because their brains respond more strongly to the reward signal that reinforces the behaviour.`,
            },
          ].map(({ factor, detail }) => (
            <div key={factor} className="flex gap-3">
              <div
                className="w-1.5 rounded-full flex-shrink-0 mt-1.5"
                style={{ background: 'var(--gold)', height: 'auto', minHeight: 16 }}
              />
              <div>
                <p className="font-semibold text-sm mb-1" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-jost)' }}>
                  {factor}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="What This Means for Your Habit Tracker">
        <Tip number={1} title="Stop expecting it to feel automatic by day 21">
          <p>
            If you expect automaticity by day 21, you will be in a quiet crisis on day 22 when the
            behaviour still feels like an effort. This is normal — you are simply not finished yet.
            A 66-day tracker recalibrates your expectations from the start: you are building
            something that takes time, and the tracker is a record of that process.
          </p>
        </Tip>

        <Tip number={2} title="Mark missed days honestly — do not leave them blank">
          <p>
            Lally&rsquo;s research shows that missing a day does not reset your progress. What
            damages progress is the story you tell yourself about the miss. &ldquo;I broke the
            chain, I may as well start over&rdquo; is a thought pattern, not a biological reality.
            Your brain has already started consolidating the pathway. One break does not erase it.
          </p>
          <p className="mt-2">
            Mark missed days with a different symbol rather than leaving them blank. A gap in the
            record is a data point. A blank page feels like an accusation.
          </p>
        </Tip>

        <Tip number={3} title="Design your trigger before day one">
          <p>
            The UCL study showed that habit formation accelerated when behaviours were anchored to
            existing routines — what researchers call implementation intentions. Before you start
            tracking, write down:
          </p>
          <ul className="mt-2 ml-4 space-y-1 list-disc list-outside" style={{ color: 'var(--text-secondary)' }}>
            <li>The exact time you will do the habit</li>
            <li>The exact location</li>
            <li>The existing routine it will follow (your trigger)</li>
          </ul>
          <p className="mt-2">
            &ldquo;I will journal for 10 minutes after I make my morning coffee&rdquo; outperforms
            &ldquo;I will journal in the mornings&rdquo; every time.
          </p>
        </Tip>

        <Tip number={4} title="Track the full loop, not just the behaviour">
          <p>
            Most trackers record a binary: done or not done. The most useful tracking captures the
            full cue&ndash;routine&ndash;reward loop: what triggered you, what you did, and how it
            felt immediately after. Over 66 days, patterns in this data reveal which cues are
            reliable, which rewards feel satisfying, and where in the loop your habit is most
            vulnerable to breaking.
          </p>
        </Tip>

        <Tip number={5} title="At day 66, assess — do not assume">
          <p>
            Some habits will feel fully automatic by day 66. Others will not, and that is expected —
            you may simply be on the longer end of the distribution for that particular behaviour.
            Continue tracking. You are not failing; you are still building. The research gives no
            evidence that continuing past 66 days is counterproductive. It simply means the pathway
            needs more repetitions.
          </p>
        </Tip>
      </Section>

      <Section title="Using the Arwign 66-Day Habit Tracker">
        <P>
          Our 66-day tracker is built around Lally&rsquo;s research. A few practical notes for
          getting the most from it:
        </P>

        <div
          className="rounded-2xl border overflow-hidden my-6"
          style={{ borderColor: 'var(--border)' }}
        >
          {[
            {
              label: 'Start with 3 habits maximum',
              note: `Habit formation draws on cognitive resources. Spreading attention across too many new behaviours reduces the quality of each. Pick your three highest-priority habits.`,
            },
            {
              label: 'Fill in the trigger column before day 1',
              note: `The tracker has a dedicated column for your planned cue. Review it at the end of week one to confirm the trigger is actually working.`,
            },
            {
              label: 'Use the weekly review row',
              note: `At the end of each week, rate how automatic the habit felt (1–5). This gives you a trajectory curve over 66 days, not just a daily pass/fail.`,
            },
            {
              label: 'Treat the miss log as data',
              note: `When you miss a day, note why in the margin. After a few weeks, patterns in your reasons will tell you more about your habit than the habit itself.`,
            },
          ].map(({ label, note }, i) => (
            <div
              key={label}
              className="flex gap-4 p-4 border-b last:border-b-0"
              style={{ borderColor: 'var(--border)', background: i % 2 === 0 ? 'var(--bg-secondary)' : 'var(--bg-card)' }}
            >
              <div
                className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                style={{ background: 'rgba(201,168,76,0.18)', color: 'var(--gold)', fontFamily: 'var(--font-jost)' }}
              >
                {i + 1}
              </div>
              <div>
                <p className="text-sm font-semibold mb-0.5" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-jost)' }}>{label}</p>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{note}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="The Bottom Line">
        <P>
          The 21-day myth was never about science. It was about hope — the comforting idea that
          transformation is just three weeks away. That is an appealing thought, and it has sold
          millions of books. But it sets people up for a specific kind of discouragement: the
          feeling of failure on day 22 when nothing feels automatic yet.
        </P>
        <P>
          The 66-day reality is less dramatic but far more honest. Habits are built through
          repeated exposure over a longer timeline than most people expect. The exact timeline varies
          by person and behaviour. Occasional lapses are a normal and research-confirmed part of the
          process. And the behaviour that matters most is not the original habit — it is returning
          to the habit after a miss.
        </P>
        <PullQuote>
          You don&rsquo;t have to be perfect. You just have to keep going — and now you know
          exactly what &ldquo;keep going&rdquo; actually looks like.
        </PullQuote>
        <P>
          The next time you miss a day in your tracker, remember: Lally&rsquo;s subjects missed
          days too. They still formed their habits. So will you.
        </P>
      </Section>
    </>
  )
}

// Markdown body for DB-managed posts (edited from the admin CMS)
function MarkdownArticle({ post }: { post: BlogPost }) {
  return <Markdown content={post.body ?? ''} />
}

// Generic body for posts without full content yet
function ComingSoonBody({ post }: { post: BlogPost }) {
  return (
    <>
      <P>{post.excerpt}</P>
      <Callout icon={<BookOpen size={16} />}>
        <strong>Full article coming soon.</strong> We are working on the complete version of this
        piece. In the meantime, explore the related articles and planners below.
      </Callout>
    </>
  )
}

// ── Extra helpers used by comparison articles ─────────────────
function AppBadge({ name, color }: { name: string; color: string }) {
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold"
      style={{ background: color, color: 'white', fontFamily: 'var(--font-jost)' }}
    >
      {name}
    </span>
  )
}

function CompareRow({
  feature, gn, nb, winner,
}: {
  feature: string
  gn:      string
  nb:      string
  winner?: 'gn' | 'nb' | 'tie'
}) {
  const winnerBg = 'rgba(201,168,76,0.10)'
  return (
    <div
      className="grid grid-cols-[1fr_1fr_1fr] border-b text-sm last:border-b-0"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="p-3 font-semibold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-jost)', background: 'var(--bg-secondary)' }}>
        {feature}
      </div>
      <div className="p-3" style={{ color: 'var(--text-secondary)', background: winner === 'gn' ? winnerBg : 'transparent' }}>
        {winner === 'gn' && <Check size={11} className="inline mr-1" style={{ color: 'var(--gold)' }} />}
        {gn}
      </div>
      <div className="p-3" style={{ color: 'var(--text-secondary)', background: winner === 'nb' ? winnerBg : 'transparent' }}>
        {winner === 'nb' && <Check size={11} className="inline mr-1" style={{ color: 'var(--gold)' }} />}
        {nb}
      </div>
    </div>
  )
}

function VerdictBox({ app, emoji, who, why }: { app: string; emoji: string; who: string; why: string }) {
  return (
    <div
      className="flex gap-4 p-5 rounded-2xl border"
      style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}
    >
      <div className="text-2xl flex-shrink-0">{emoji}</div>
      <div>
        <p className="font-bold text-sm mb-0.5" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-jost)' }}>
          {app}
        </p>
        <p className="text-xs font-semibold mb-1.5" style={{ color: 'var(--gold)' }}>{who}</p>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{why}</p>
      </div>
    </div>
  )
}

// ── GoodNotes vs Notability ───────────────────────────────────
function GoodNotesVsNotabilityArticle() {
  return (
    <>
      <P>
        GoodNotes and Notability are the two most popular apps for digital planning on iPad. Both
        support PDF import, Apple Pencil handwriting, and the hyperlinked navigation that makes
        digital planners interactive. Both cost roughly the same. Both have millions of loyal users.
      </P>
      <P>
        And yet they feel completely different to use. After testing both extensively with our full
        range of Arwign planner templates, here is our honest breakdown — what each does well,
        where each falls short, and which one matches your planning style.
      </P>

      <Callout icon={<Trophy size={16} />}>
        <strong>The quick answer:</strong> GoodNotes 6 for organisation and pen feel. Notability
        for a cleaner canvas and audio recording. Either works perfectly with any Arwign planner
        — the hyperlinks, tabs, and layouts are tested in both apps before release.
      </Callout>

      <Section title="Interface &amp; Learning Curve">
        <P>
          GoodNotes 6 uses a notebook metaphor: you create notebooks, organise them into folders,
          and pages live inside. It feels like a digital filing cabinet — familiar if you think in
          binders and sections. A home screen grid shows all your notebooks at a glance.
        </P>
        <P>
          Notability uses a flatter structure: notes live inside subjects (folders) in a single
          left-hand panel. There are fewer layers of hierarchy — some people find this more
          intuitive, others find it limiting once their library grows.
        </P>
        <P>
          <strong>For planners specifically:</strong> both apps let you navigate a PDF by scrolling
          or using the thumbnail strip. GoodNotes adds a document outline panel if your PDF
          has bookmarks. Notability shows a scrollable thumbnail sidebar. Neither is clearly
          better — it comes down to how you like to scan pages.
        </P>
      </Section>

      <Section title="PDF Import &amp; Annotation">
        <P>
          This is the most important category for planner users. Both apps handle PDF imports
          excellently — you can import via Files, AirDrop, email, or direct download, annotate
          freely with Apple Pencil or finger, add text boxes, and work directly on the template.
        </P>
        <P>
          In our testing, fine rule lines and small text in Arwign planners render crisply in both
          apps, so rendering is rarely a deciding factor.
        </P>

        {/* Mini comparison table */}
        <div className="rounded-2xl border my-6 overflow-x-auto" style={{ borderColor: 'var(--border)' }}>
          <div className="min-w-[480px]">
          <div className="grid grid-cols-[1fr_1fr_1fr] text-xs font-bold uppercase tracking-wide p-3"
            style={{ background: 'var(--charcoal)', color: 'white', letterSpacing: '0.07em' }}>
            <span>Feature</span>
            <span><AppBadge name="GoodNotes 6" color="#e84c27" /></span>
            <span><AppBadge name="Notability" color="#336ef7" /></span>
          </div>
          <CompareRow feature="PDF rendering" gn="Crisp fine lines" nb="Crisp fine lines" winner="tie" />
          <CompareRow feature="Import methods" gn="Files, AirDrop, email, URL" nb="Files, AirDrop, email, URL" winner="tie" />
          <CompareRow feature="Background colour" gn="Uses PDF background" nb="Can override with custom colour" winner="nb" />
          <CompareRow feature="Text boxes" gn="Yes, rich formatting" nb="Yes, basic formatting" winner="gn" />
          <CompareRow feature="Shape tools" gn="Yes + shape recognition" nb="Yes + shape recognition" winner="tie" />
          <CompareRow feature="Image insert" gn="Yes" nb="Yes" winner="tie" />
          </div>
        </div>
      </Section>

      <Section title="Hyperlink Navigation">
        <P>
          Digital planners live and die by hyperlinks — the invisible tap targets that jump you
          from a monthly calendar to a weekly spread, or from a cover index to a specific section.
        </P>
        <P>
          <strong>GoodNotes 6</strong> handles internal PDF hyperlinks natively and reliably. Tap
          any section tab or navigation button in an Arwign planner and it jumps to the correct
          page instantly.
        </P>
        <P>
          <strong>Notability</strong> also handles PDF hyperlinks natively in its current version
          (Notability 13+). Earlier versions had occasional inconsistencies with internal PDF
          links on certain iPad models, but this has been resolved.
        </P>
        <PullQuote>
          All Arwign planner templates are hyperlink-tested in both GoodNotes 6 and Notability
          before release. Every tab, button, and navigation element works in both apps.
        </PullQuote>
      </Section>

      <Section title="Handwriting &amp; Stylus Feel">
        <P>
          This is where the apps diverge most noticeably — and where personal preference matters
          most.
        </P>
        <P>
          <strong>GoodNotes 6</strong> uses an ink engine widely regarded as the most realistic
          pen-on-paper feel in any note-taking app. Pressure sensitivity is well calibrated,
          palm rejection is excellent, and strokes have the right amount of natural variation.
          For freehand writing, drawing, and calligraphy, GoodNotes has a slight edge.
        </P>
        <P>
          <strong>Notability</strong> has a smoother, silkier ink engine — strokes feel more
          uniform and consistent. Some users prefer this for clean, fast handwriting. Palm
          rejection is equally good. The difference is subtle and depends entirely on whether
          you prefer variability or uniformity in your strokes.
        </P>
        <Callout icon={<Lightbulb size={16} />}>
          <strong>Practical tip:</strong> Download both free tiers and write your name ten times
          in each app. You will immediately feel which ink engine suits your handwriting style
          better than any comparison chart can tell you.
        </Callout>
      </Section>

      <Section title="Organisation System">
        <P>
          <strong>GoodNotes 6</strong> offers three levels: Notebooks → Folders → Pages. It also
          supports cross-notebook tags (added in GoodNotes 6), Quick Notes, and a powerful OCR
          search that finds handwritten text across every notebook you own.
        </P>
        <P>
          <strong>Notability</strong> uses two levels: Subjects → Notes. The structure is simpler
          but more limited. Search also uses OCR for handwriting. If you accumulate dozens of
          planners, journals, and notebooks over time, Notability&rsquo;s flat hierarchy can feel
          cramped.
        </P>
        <P>
          For a single planner PDF this distinction rarely matters — your planner is self-contained.
          It becomes relevant if you want one app for planning, journalling, meeting notes, and
          everything else in your life.
        </P>
      </Section>

      <Section title="Audio Recording (Notability Exclusive)">
        <P>
          Notability&rsquo;s standout feature — and the reason many students swear by it — is
          synchronised audio recording. While you write, Notability records audio and links your
          handwriting to the exact moment you wrote each word. Tap a sentence later and it
          plays back the audio from that precise moment.
        </P>
        <P>
          For lecture notes and meetings, this is genuinely transformative. For daily planning,
          it is largely irrelevant. If you want a single app that handles both your planner
          and your class notes, Notability&rsquo;s audio sync is a compelling differentiator.
          If you only plan, it is a feature you will never use.
        </P>
      </Section>

      <Section title="Sync, Backup &amp; Price">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
          <Stat value="$9.99" label="GoodNotes 6 per year" />
          <Stat value="$14.99" label="Notability per year" />
          <Stat value="Both" label="Free tiers available" />
        </div>
        <P>
          <strong>GoodNotes 6</strong> syncs across iPhone, iPad, and Mac via iCloud. Export to
          PDF, GoodNotes format, or images. External backup to Google Drive, Dropbox, or OneDrive
          is supported.
        </P>
        <P>
          <strong>Notability</strong> also syncs via iCloud and supports external backup. Its
          standout backup feature: auto-export of each note as a PDF every time you close it,
          creating a rolling archive without any manual action.
        </P>
        <P>
          Pricing and plans change often, so check the App Store for current options. Both offer a free version to try before committing.
        </P>
      </Section>

      <Section title="The Verdict by Use Case">
        <div className="space-y-4 my-6">
          <VerdictBox
            app="GoodNotes 6"
            emoji="📓"
            who="Best for: organised multi-notebook users"
            why="If you want one app for your planner, journal, sketch book, and meeting notes — with a rich folder hierarchy and tags — GoodNotes 6 is the stronger organiser."
          />
          <VerdictBox
            app="GoodNotes 6"
            emoji="✏️"
            who="Best for: handwriting enthusiasts and illustrators"
            why="If ink feel matters to you — for calligraphy, annotations, or detailed freehand drawing on planner pages — GoodNotes 6's pen engine has a slight but real edge."
          />
          <VerdictBox
            app="Notability"
            emoji="🎙️"
            who="Best for: students and meeting-heavy professionals"
            why="If you take lecture notes or meeting notes in the same app you use to plan, Notability's audio sync, which plays back exactly what was said as you wrote each line, is a genuine productivity superpower."
          />
          <VerdictBox
            app="Notability"
            emoji="🖊️"
            who="Best for: clean, distraction-free writing"
            why="If you prefer a minimal interface with a smooth, consistent ink feel and simple two-level organisation, Notability's cleaner canvas may suit your style better."
          />
        </div>
      </Section>

      <Section title="Which Works Best with Arwign Planners">
        <P>
          Every Arwign planner template is tested in both apps before it goes live in the shop.
          Every hyperlink, every section tab, every page layout renders correctly in GoodNotes 6
          and Notability. You will not lose any functionality or design quality by choosing either.
        </P>
        <P>
          Our default recommendation when customers ask is GoodNotes 6 — purely because it is the
          app we use daily, so our tutorials and screenshots use it. But that is a habit,
          not a verdict. Many of our most enthusiastic customers plan in Notability and love it
          equally.
        </P>
        <PullQuote>
          Download both free versions. Import one page from any Arwign planner. Write a few
          lines. Within ten minutes you will know which one feels right — and that feeling is
          more reliable than any comparison chart.
        </PullQuote>
        <P>
          Whatever you choose, you are getting a tool that will make your digital planner feel
          alive. The decision between these two excellent apps is a good problem to have.
        </P>
      </Section>
    </>
  )
}

// ── Article content registry ──────────────────────────────────
const CONTENT: Record<string, React.FC<{ post: BlogPost }>> = {
  'science-66-day-habit-loop':       () => <HabitLoopArticle />,
  'goodnotes-vs-notability-planner': () => <GoodNotesVsNotabilityArticle />,
}

// ── Per-post product picks ────────────────────────────────────
// 2–3 planners relevant to each article. The first is the "featured"
// pick (shown at the top); all of them appear in the "Planners for this
// article" grid after the body. Slugs are validated against the live catalogue.
type BlogProduct = { name: string; price: string; href: string; blurb?: string }

const SIDEBAR_PRODUCTS: Record<string, BlogProduct[]> = {
  'wedding-planning-checklist-overwhelm': [
    { name: 'Yes, I Do — Wedding Planner', price: '$18.99', href: '/shop/yes-i-do-wedding-planner', blurb: 'A complete wedding planner with decision logs, supplier trackers and a backwards-countdown — everything in this article, in one hyperlinked place.' },
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner' },
    { name: 'Tiny Anchors — A Habit & Routine Builder', price: '$13.99', href: '/shop/tiny-anchors-a-habit-routine-builder' },
  ],
  'finding-space-to-work-in-a-busy-home': [
    { name: 'A Place for Everything', price: '$12.99', href: '/shop/a-place-for-everything', blurb: 'Map your week, claim one reliable pocket and write it in as a fixed commitment — one clear home for every task and time slot.' },
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner' },
    { name: 'GROUNDWORK.', price: '$18.00', href: '/shop/groundwork' },
  ],
  'the-stale-week-workload-reset': [
    { name: 'The Overwhelm Reset', price: '$12.99', href: '/shop/the-overwhelm-reset', blurb: 'A capacity check, a waiting-on page and a done column — the exact workload reset in this article, in one planner.' },
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner' },
    { name: 'The Nine to Five Brain — ADHD Work Planner', price: '$13.99', href: '/shop/the-nine-to-five-brain-adhd-work-planner' },
  ],
  'monday-morning-after-a-big-weekend-reset-your-week': [
    { name: 'Tiny Anchors — A Habit & Routine Builder', price: '$13.99', href: '/shop/tiny-anchors-a-habit-routine-builder', blurb: 'Rebuild the week around a few small anchors — gentle routines and habit tracking to steady Monday and get your momentum back.' },
    { name: 'The Reset — A Fresh-Start Wellness Planner', price: '$13.99', href: '/shop/the-reset-a-fresh-start-wellness-planner' },
    { name: "Morning's Light, Evening's Calm — Ritual Planner", price: '$13.99', href: '/shop/mornings-light-evenings-calm-a-morning-evening-ritual-planner' },
  ],
  'postgraduate-studies-and-full-time-work': [
    { name: 'The Balanced Student', price: '$12.99', href: '/shop/the-balanced-student', blurb: 'Term maps, weekly study plans, assignment trackers and exam countdowns — built for studying alongside a job.' },
    { name: 'The Long Game', price: '$12.99', href: '/shop/the-long-game' },
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner' },
  ],
  'the-boring-one-task-at-work-occurring-every-week': [
    { name: 'Tiny Anchors — A Habit & Routine Builder', price: '$13.99', href: '/shop/tiny-anchors-a-habit-routine-builder', blurb: 'Give the dull weekly task a fixed slot and a tracker row so it stops looming over your week.' },
    { name: 'The Nine to Five Brain — ADHD Work Planner', price: '$13.99', href: '/shop/the-nine-to-five-brain-adhd-work-planner' },
    { name: 'Arwign 66-Day Habit Tracker', price: '$14.99', href: '/shop/arwign-66-day-habit-tracker' },
  ],
  'digital-planner-morning-routine': [
    { name: "Morning's Light, Evening's Calm — Ritual Planner", price: '$13.99', href: '/shop/mornings-light-evenings-calm-a-morning-evening-ritual-planner', blurb: 'Purpose-built for intentional mornings — wake-up rituals, calm evening wind-downs and the routine that holds them together.' },
    { name: 'The Anchored Day', price: '$13.99', href: '/shop/the-anchored-day' },
    { name: 'Tiny Anchors — A Habit & Routine Builder', price: '$13.99', href: '/shop/tiny-anchors-a-habit-routine-builder' },
  ],
  'goodnotes-vs-notability-planner': [
    { name: 'The Anchored Day', price: '$13.99', href: '/shop/the-anchored-day', blurb: 'Fully hyperlinked and tested in both GoodNotes 6 and Notability — start planning in under 60 seconds.' },
    { name: 'Neurodivergent Set — ADHD-Friendly Planner', price: '$13.99', href: '/shop/neurodivergent-set-adhd-friendly-planner' },
    { name: 'Arwign Notebook — Studio', price: '$14.99', href: '/shop/arwign-notebook-studio' },
  ],
  'science-66-day-habit-loop': [
    { name: 'Arwign 66-Day Habit Tracker', price: '$14.99', href: '/shop/arwign-66-day-habit-tracker', blurb: 'The tracker built around the 66-day research in this article — log triggers and watch the streak build.' },
    { name: 'Tiny Anchors — A Habit & Routine Builder', price: '$13.99', href: '/shop/tiny-anchors-a-habit-routine-builder' },
    { name: 'One Small Step — A Gentle Goals & Habits Planner', price: '$13.99', href: '/shop/one-small-step-a-gentle-goals-habits-planner' },
  ],
  'budget-planning-monthly-tracker-guide': [
    { name: 'Penny by Penny Savings & Budget Planner', price: '$12.99', href: '/shop/penny-by-penny-savings-budget-planner', blurb: 'Step-by-step budget spreads built around the method in this guide — income, bills, savings and debt in one place.' },
    { name: 'Ultimate Budget Planner', price: '$12.99', href: '/shop/ultimate-budget-planner' },
    { name: 'The Financial Freedom Budget Planner', price: '$12.99', href: '/shop/the-financial-freedom-budget-planner' },
  ],
  'why-undated-planners-are-better': [
    { name: 'The Anchored Day', price: '$13.99', href: '/shop/the-anchored-day', blurb: 'Undated by design — start any day, reuse it year after year, never waste a page.' },
    { name: 'The Long Game', price: '$12.99', href: '/shop/the-long-game' },
    { name: 'Tiny Anchors — A Habit & Routine Builder', price: '$13.99', href: '/shop/tiny-anchors-a-habit-routine-builder' },
  ],
  'student-planner-guide-academic-year': [
    { name: 'The Balanced Student', price: '$12.99', href: '/shop/the-balanced-student', blurb: 'Semester overviews, weekly study plans, assignment trackers and exam countdowns.' },
    { name: 'Exam Season — Calm', price: '$12.99', href: '/shop/exam-season-calm' },
    { name: 'The Deep Dive', price: '$12.99', href: '/shop/the-deep-dive' },
  ],
  'self-care-wellness-routine-that-sticks': [
    { name: 'Small Good Things — A Gratitude Journal', price: '$13.99', href: '/shop/small-good-things-a-gratitude-journal', blurb: 'Daily mood check-ins, gratitude prompts and weekly reflection — for the routine that actually sticks.' },
    { name: 'The Reset — A Fresh-Start Wellness Planner', price: '$13.99', href: '/shop/the-reset-a-fresh-start-wellness-planner' },
    { name: "Morning's Light, Evening's Calm — Ritual Planner", price: '$13.99', href: '/shop/mornings-light-evenings-calm-a-morning-evening-ritual-planner' },
  ],
  'digital-planning-tips-ipad-beginners': [
    { name: 'One Small Step — A Gentle Goals & Habits Planner', price: '$13.99', href: '/shop/one-small-step-a-gentle-goals-habits-planner', blurb: 'Gentle structure and simple hyperlinked pages — the friendliest first digital planner for iPad, GoodNotes or Notability.' },
    { name: 'Neurodivergent Set — ADHD-Friendly Planner', price: '$13.99', href: '/shop/neurodivergent-set-adhd-friendly-planner' },
    { name: 'Arwign Notebook — Everyday', price: '$14.99', href: '/shop/arwign-notebook-everyday' },
  ],
  'how-to-set-up-digital-planner-goodnotes': [
    { name: 'Arwign Notebook — Studio', price: '$14.99', href: '/shop/arwign-notebook-studio', blurb: 'Fully hyperlinked and GoodNotes-ready — import it with the steps in this guide and land on today in a tap.' },
    { name: 'The Anchored Day', price: '$13.99', href: '/shop/the-anchored-day' },
    { name: 'Neurodivergent Set — ADHD-Friendly Planner', price: '$13.99', href: '/shop/neurodivergent-set-adhd-friendly-planner' },
  ],
  'adhd-friendly-planning-what-works': [
    { name: 'Neurodivergent Set — ADHD-Friendly Planner', price: '$13.99', href: '/shop/neurodivergent-set-adhd-friendly-planner', blurb: 'Built for the moments planning falls apart — capture-first, low-scroll, and designed for restarts.' },
    { name: 'Open Tabs — ADHD Mental Load Planner', price: '$13.99', href: '/shop/open-tabs-adhd-mental-load-planner' },
    { name: 'Running on Empty', price: '$13.99', href: '/shop/running-on-empty' },
  ],
  'spoon-theory-planning-low-energy-week': [
    { name: 'Your Own Soft Place — A Self-Love & Self-Care Planner', price: '$13.99', href: '/shop/your-own-soft-place-a-self-love-self-care-planner', blurb: 'Gentle, low-pressure self-care spreads for empty-spoon days — rest planning, kind check-ins and soft prompts to tend yourself through your lowest-energy weeks.' },
    { name: 'The Spoon Ledger', price: '$13.99', href: '/shop/the-spoon-ledger' },
    { name: 'Running on Empty', price: '$13.99', href: '/shop/running-on-empty' },
    { name: 'One Spoon at a Time — Spoonie Wellness Planner', price: '$13.99', href: '/shop/one-spoon-at-a-time-a-chronic-illness-spoonie-wellness-planner' },
  ],
  'simple-budget-system-ipad': [
    { name: 'Penny by Penny Savings & Budget Planner', price: '$12.99', href: '/shop/penny-by-penny-savings-budget-planner', blurb: 'Monthly budgets, spending trackers, sinking funds and savings goals — the four-part system in this article, all in one place.' },
    { name: 'Ultimate Budget Planner', price: '$12.99', href: '/shop/ultimate-budget-planner' },
    { name: 'The Whole Picture Budget Planner', price: '$12.99', href: '/shop/the-whole-picture-budget-planner' },
  ],
  'hobby-to-income-plan-solo-creatives': [
    { name: 'GROUNDWORK.', price: '$18.00', href: '/shop/groundwork', blurb: 'The foundations of the MADE TO LAST. set — your offer, your customer, your pricing and your why.' },
    { name: 'THE LONG YEAR.', price: '$24.00', href: '/shop/the-long-year' },
    { name: 'THE COUNT.', price: '$20.00', href: '/shop/the-count' },
  ],
  'how-much-set-aside-tax-freelancer': [
    { name: 'THE COUNT.', price: '$20.00', href: '/shop/the-count', blurb: 'The money book from MADE TO LAST. — ledgers, profit and loss, pricing and tax set-asides in one hyperlinked place.' },
    { name: 'The Financial Freedom Budget Planner', price: '$12.99', href: '/shop/the-financial-freedom-budget-planner' },
    { name: 'Your Personal Finances in One Planner', price: '$12.99', href: '/shop/your-personal-finances-in-one-journal-planner' },
  ],
  'brand-deals-track-pitches-rates-payments-ugc': [
    { name: 'PAID.', price: '$18.99', href: '/shop/paid', blurb: 'A 180-page brand-deal & UGC planner — every pitch, brief, deliverable and payment in one professional home.' },
    { name: 'WHAT WORKS.', price: '$18.99', href: '/shop/what-works' },
    { name: 'SHOW UP.', price: '$18.99', href: '/shop/show-up' },
  ],
  'social-media-metrics-that-matter': [
    { name: 'WHAT WORKS.', price: '$18.99', href: '/shop/what-works', blurb: 'A 180-page analytics planner — weekly logs, post reviews and experiments for the five metrics in this article.' },
    { name: 'PAID.', price: '$18.99', href: '/shop/paid' },
    { name: 'SHOW UP.', price: '$18.99', href: '/shop/show-up' },
  ],
  'digital-vs-paper-planners-honest-comparison': [
    { name: 'Arwign Notebook — Everyday', price: '$14.99', href: '/shop/arwign-notebook-everyday', blurb: 'The warmth of paper with the flexibility of digital — hyperlinked, reusable and made to write in every day.' },
    { name: 'A Place for Everything', price: '$12.99', href: '/shop/a-place-for-everything' },
    { name: 'Neurodivergent Set — ADHD-Friendly Planner', price: '$13.99', href: '/shop/neurodivergent-set-adhd-friendly-planner' },
  ],
  'digital-planner-size-a5-a4-us-letter': [
    { name: 'The Balanced Student', price: '$12.99', href: '/shop/the-balanced-student', blurb: 'Comes in A4, A5 and US Letter — each laid out and hyperlinked individually, so every size works properly.' },
    { name: 'The Anchored Day', price: '$13.99', href: '/shop/the-anchored-day' },
    { name: 'Arwign Notebook — Everyday', price: '$14.99', href: '/shop/arwign-notebook-everyday' },
  ],
  // ── Made to Last. blog additions ──
  'burnout-warning-signs-in-your-planner': [
    { name: 'Living through the Burnout', price: '$12.99', href: '/shop/living-through-the-burnout', blurb: 'A planner made for this exact stretch — ease the load, protect recovery and steady the week while you find your feet again.' },
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner' },
    { name: 'The Overwhelm Reset', price: '$12.99', href: '/shop/the-overwhelm-reset' },
  ],
  'notion-to-paper-why-i-went-back': [
    { name: 'Arwign Notebook — Everyday', price: '$14.99', href: '/shop/arwign-notebook-everyday', blurb: 'The case for going back to paper, in one notebook — a single page with hard edges that makes you choose what fits, then leaves you alone.' },
    { name: 'Clear Mind, Clear Desk', price: '$12.99', href: '/shop/clear-mind-clear-desk' },
    { name: 'Tiny Anchors — A Habit & Routine Builder', price: '$13.99', href: '/shop/tiny-anchors-a-habit-routine-builder' },
  ],
  'paper-or-app-what-goes-where': [
    { name: 'A Place for Everything', price: '$12.99', href: '/shop/a-place-for-everything', blurb: 'One clear rule for what belongs on paper and what belongs in an app — so everything has a home and you stop re-deciding every week.' },
    { name: 'Tiny Anchors — A Habit & Routine Builder', price: '$13.99', href: '/shop/tiny-anchors-a-habit-routine-builder' },
    { name: 'The Anchored Day', price: '$13.99', href: '/shop/the-anchored-day' },
  ],
  'planning-fallacy-why-your-todo-list-lies': [
    { name: "Pace, Don't Race", price: '$12.99', href: '/shop/pace-dont-race', blurb: 'For the plan that fits real life instead of the optimistic film in your head — realistic pacing over an over-packed day.' },
    { name: 'The Deep Dive', price: '$12.99', href: '/shop/the-deep-dive' },
    { name: 'The Long Game', price: '$12.99', href: '/shop/the-long-game' },
  ],
  'weekly-money-hour-end-money-anxiety': [
    { name: 'Your Personal Finances in One Planner', price: '$12.99', href: '/shop/your-personal-finances-in-one-journal-planner', blurb: 'Your whole money picture in one place — the weekly look that turns dread into a boring, five-minute habit.' },
    { name: 'The Whole Picture Budget Planner', price: '$12.99', href: '/shop/the-whole-picture-budget-planner' },
    { name: 'Ultimate Budget Planner', price: '$12.99', href: '/shop/ultimate-budget-planner' },
  ],
  // ── Life-admin & stress cluster ──
  'after-hours-work-messages-boundaries': [
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner', blurb: 'Build the five-minute shutdown from this article into an end-of-day routine that actually closes the day.' },
    { name: 'The Anchored Day', price: '$13.99', href: '/shop/the-anchored-day' },
    { name: 'The Reset — A Fresh-Start Wellness Planner', price: '$13.99', href: '/shop/the-reset-a-fresh-start-wellness-planner' },
  ],
  'big-goals-small-time-side-projects': [
    { name: 'The Long Game', price: '$12.99', href: '/shop/the-long-game', blurb: 'For goals measured in seasons, not sprints — steady progress on the thing you\'re building in the small hours.' },
    { name: "Pace, Don't Race", price: '$12.99', href: '/shop/pace-dont-race' },
    { name: 'GROUNDWORK.', price: '$18.00', href: '/shop/groundwork' },
  ],
  'caring-for-parents-while-working': [
    { name: 'Running on Empty', price: '$13.99', href: '/shop/running-on-empty', blurb: 'For the season when everyone needs you — track your energy budget and spot what drains and restores you.' },
    { name: 'The Spoon Ledger', price: '$13.99', href: '/shop/the-spoon-ledger' },
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner' },
  ],
  'comparison-milestone-anxiety': [
    { name: 'Small Good Things — A Gratitude Journal', price: '$13.99', href: '/shop/small-good-things-a-gratitude-journal', blurb: 'The antidote to the comparison spiral — a daily record of your own life going well, in your own words.' },
    { name: 'The Long Game', price: '$12.99', href: '/shop/the-long-game' },
    { name: 'The Reset — A Fresh-Start Wellness Planner', price: '$13.99', href: '/shop/the-reset-a-fresh-start-wellness-planner' },
  ],
  'family-expectations-exam-pressure': [
    { name: 'Exam Season — Calm', price: '$12.99', href: '/shop/exam-season-calm', blurb: 'Revision calendars, exam countdowns and steady daily plans — pressure managed on paper, not in your head.' },
    { name: 'The Balanced Student', price: '$12.99', href: '/shop/the-balanced-student' },
    { name: 'The Deep Dive', price: '$12.99', href: '/shop/the-deep-dive' },
  ],
  'mental-load-household-cognitive-labour': [
    { name: 'Open Tabs — ADHD Mental Load Planner', price: '$13.99', href: '/shop/open-tabs-adhd-mental-load-planner', blurb: 'Built for exactly this — get every open tab out of your head and into one shared, visible place.' },
    { name: 'A Place for Everything', price: '$12.99', href: '/shop/a-place-for-everything' },
    { name: 'Clear Mind, Clear Desk', price: '$12.99', href: '/shop/clear-mind-clear-desk' },
  ],
  'overcommitment-how-to-say-no': [
    { name: "Pace, Don't Race", price: '$12.99', href: '/shop/pace-dont-race', blurb: 'See your real capacity before you say yes — realistic pacing for people whose default answer is "sure".' },
    { name: 'Running on Empty', price: '$13.99', href: '/shop/running-on-empty' },
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner' },
  ],
  'partners-alarm-ruining-your-sleep': [
    { name: "Morning's Light, Evening's Calm — Ritual Planner", price: '$13.99', href: '/shop/mornings-light-evenings-calm-a-morning-evening-ritual-planner', blurb: 'Design mornings and evenings that work for two different body clocks — wind-down, wake-up and the space between.' },
    { name: 'The Anchored Day', price: '$13.99', href: '/shop/the-anchored-day' },
    { name: 'The Reset — A Fresh-Start Wellness Planner', price: '$13.99', href: '/shop/the-reset-a-fresh-start-wellness-planner' },
  ],
  'recovering-from-a-bad-week-at-work': [
    { name: 'The Overwhelm Reset', price: '$12.99', href: '/shop/the-overwhelm-reset', blurb: 'A structured fresh start for the Monday after a rough week — close it out, learn the one lesson, begin again.' },
    { name: 'Small Good Things — A Gratitude Journal', price: '$13.99', href: '/shop/small-good-things-a-gratitude-journal' },
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner' },
  ],
  'school-admin-term-planning-for-parents': [
    { name: 'A Place for Everything', price: '$12.99', href: '/shop/a-place-for-everything', blurb: 'One home for the whole term — mufti days, trips, clubs and deadlines captured the moment the newsletter lands.' },
    { name: 'Tiny Anchors — A Habit & Routine Builder', price: '$13.99', href: '/shop/tiny-anchors-a-habit-routine-builder' },
    { name: 'Arwign Notebook — Everyday', price: '$14.99', href: '/shop/arwign-notebook-everyday' },
  ],
  'why-revision-timetables-fail': [
    { name: 'The Deep Dive', price: '$12.99', href: '/shop/the-deep-dive', blurb: 'Session-based study planning — what you\'ll actually do in each block, not just a colour-coded grid.' },
    { name: 'Exam Season — Calm', price: '$12.99', href: '/shop/exam-season-calm' },
    { name: 'The Balanced Student', price: '$12.99', href: '/shop/the-balanced-student' },
  ],
  // ── New Planners / Articles batch (Nov 2026) — varied featured picks ──
  'annual-costs-nobody-budgets-for': [
    { name: 'The Whole Picture Budget Planner', price: '$12.99', href: '/shop/the-whole-picture-budget-planner', blurb: 'A yearly view of every cost — including the once-a-year ones that blow a budget — in one place to plan for before they land.' },
    { name: 'Ultimate Budget Planner', price: '$12.99', href: '/shop/ultimate-budget-planner' },
    { name: 'Your Personal Finances in One Planner', price: '$12.99', href: '/shop/your-personal-finances-in-one-journal-planner' },
  ],
  'annual-review-90-minutes': [
    { name: 'The Long Game', price: '$12.99', href: '/shop/the-long-game', blurb: 'Built for the long view — the annual reflection, the themes for the year and the goals that outlast January.' },
    { name: 'One Small Step — A Gentle Goals & Habits Planner', price: '$13.99', href: '/shop/one-small-step-a-gentle-goals-habits-planner' },
    { name: 'Small Good Things — A Gratitude Journal', price: '$13.99', href: '/shop/small-good-things-a-gratitude-journal' },
  ],
  'audit-your-recurring-meetings': [
    { name: 'A Place for Everything', price: '$12.99', href: '/shop/a-place-for-everything', blurb: 'One clear home for every commitment — so the meetings that earn their slot stay and the rest become a two-line note.' },
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner' },
    { name: 'Clear Mind, Clear Desk', price: '$12.99', href: '/shop/clear-mind-clear-desk' },
  ],
  'birthday-year-planning': [
    { name: 'One Small Step — A Gentle Goals & Habits Planner', price: '$13.99', href: '/shop/one-small-step-a-gentle-goals-habits-planner', blurb: 'Start your personal new year with a gentle goal or two — small steps that actually survive past the birthday week.' },
    { name: 'Small Good Things — A Gratitude Journal', price: '$13.99', href: '/shop/small-good-things-a-gratitude-journal' },
    { name: 'The Reset — A Fresh-Start Wellness Planner', price: '$13.99', href: '/shop/the-reset-a-fresh-start-wellness-planner' },
  ],
  'budgeting-with-irregular-income': [
    { name: 'The Financial Freedom Budget Planner', price: '$12.99', href: '/shop/the-financial-freedom-budget-planner', blurb: 'A budget that bends with an unpredictable month — plan from what you actually have, not the month you hoped for.' },
    { name: 'Penny by Penny Savings & Budget Planner', price: '$12.99', href: '/shop/penny-by-penny-savings-budget-planner' },
    { name: 'THE COUNT.', price: '$20.00', href: '/shop/the-count' },
  ],
  'christmas-without-the-resentment': [
    { name: 'Open Tabs — ADHD Mental Load Planner', price: '$13.99', href: '/shop/open-tabs-adhd-mental-load-planner', blurb: 'Get the invisible Christmas to-do list out of one person\'s head and into a shared, visible place everyone can see.' },
    { name: 'A Place for Everything', price: '$12.99', href: '/shop/a-place-for-everything' },
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner' },
  ],
  'creative-block-is-usually-unclear': [
    { name: 'Arwign Notebook — Studio', price: '$14.99', href: '/shop/arwign-notebook-studio', blurb: 'A roomy studio notebook for getting unclear thoughts onto the page — where most "blocks" quietly turn into a plan.' },
    { name: 'The Deep Dive', price: '$12.99', href: '/shop/the-deep-dive' },
    { name: 'Clear Mind, Clear Desk', price: '$12.99', href: '/shop/clear-mind-clear-desk' },
  ],
  'december-wind-down': [
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner', blurb: 'Close the working year properly — a clean shutdown so December\'s loose ends don\'t follow you into January.' },
    { name: 'The Overwhelm Reset', price: '$12.99', href: '/shop/the-overwhelm-reset' },
    { name: 'Small Good Things — A Gratitude Journal', price: '$13.99', href: '/shop/small-good-things-a-gratitude-journal' },
  ],
  'dissertation-you-keep-not-starting': [
    { name: 'The Deep Dive', price: '$12.99', href: '/shop/the-deep-dive', blurb: 'Session-based planning for big, daunting writing — turn "the dissertation" into the next 90 minutes of actual work.' },
    { name: 'The Balanced Student', price: '$12.99', href: '/shop/the-balanced-student' },
    { name: "Pace, Don't Race", price: '$12.99', href: '/shop/pace-dont-race' },
  ],
  'first-90-days-new-job': [
    { name: 'The Anchored Day', price: '$13.99', href: '/shop/the-anchored-day', blurb: 'Anchor the first uncertain weeks around a steady daily shape — so a new job feels learnable, not overwhelming.' },
    { name: 'A Place for Everything', price: '$12.99', href: '/shop/a-place-for-everything' },
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner' },
  ],
  'keep-a-work-log-for-your-cv': [
    { name: 'Arwign Notebook — Everyday', price: '$14.99', href: '/shop/arwign-notebook-everyday', blurb: 'A plain, reliable notebook for a running work log — the wins and numbers your future CV and appraisal will thank you for.' },
    { name: 'Clear Mind, Clear Desk', price: '$12.99', href: '/shop/clear-mind-clear-desk' },
    { name: 'The Long Game', price: '$12.99', href: '/shop/the-long-game' },
  ],
  'learning-something-new-as-an-adult': [
    { name: 'Arwign 66-Day Habit Tracker', price: '$14.99', href: '/shop/arwign-66-day-habit-tracker', blurb: 'Learning sticks through repetition, not motivation — track the small daily reps that turn a new skill into a habit.' },
    { name: 'Tiny Anchors — A Habit & Routine Builder', price: '$13.99', href: '/shop/tiny-anchors-a-habit-routine-builder' },
    { name: 'One Small Step — A Gentle Goals & Habits Planner', price: '$13.99', href: '/shop/one-small-step-a-gentle-goals-habits-planner' },
  ],
  'moving-house-planning': [
    { name: 'A Place for Everything', price: '$12.99', href: '/shop/a-place-for-everything', blurb: 'A move is a hundred small admin tasks — capture every one the moment it appears so nothing slips in the chaos.' },
    { name: 'Tiny Anchors — A Habit & Routine Builder', price: '$13.99', href: '/shop/tiny-anchors-a-habit-routine-builder' },
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner' },
  ],
  'planning-for-variable-energy': [
    { name: 'Running on Empty', price: '$13.99', href: '/shop/running-on-empty', blurb: 'Plan around a body that won\'t always cooperate — track your real energy and spot what drains and restores it.' },
    { name: 'The Spoon Ledger', price: '$13.99', href: '/shop/the-spoon-ledger' },
    { name: "Pace, Don't Race", price: '$12.99', href: '/shop/pace-dont-race' },
  ],
  'solo-business-week-planning': [
    { name: 'GROUNDWORK.', price: '$18.00', href: '/shop/groundwork', blurb: 'The foundations of a solo business — your offer, your customer and your week, so "also the marketing department" feels doable.' },
    { name: 'SHOW UP.', price: '$18.99', href: '/shop/show-up' },
    { name: 'WHAT WORKS.', price: '$18.99', href: '/shop/what-works' },
  ],
  'the-appointment-nobody-books': [
    { name: 'The Reset — A Fresh-Start Wellness Planner', price: '$13.99', href: '/shop/the-reset-a-fresh-start-wellness-planner', blurb: 'A gentle nudge to book the health admin you keep deferring — the check-ups and appointments that protect future-you.' },
    { name: 'A Place for Everything', price: '$12.99', href: '/shop/a-place-for-everything' },
    { name: 'Tiny Anchors — A Habit & Routine Builder', price: '$13.99', href: '/shop/tiny-anchors-a-habit-routine-builder' },
  ],
  'toddler-years-logistics': [
    { name: 'Tiny Anchors — A Habit & Routine Builder', price: '$13.99', href: '/shop/tiny-anchors-a-habit-routine-builder', blurb: 'The toddler years run on routines — a few small anchors that hold the day together when everything else is improvised.' },
    { name: 'A Place for Everything', price: '$12.99', href: '/shop/a-place-for-everything' },
    { name: 'Running on Empty', price: '$13.99', href: '/shop/running-on-empty' },
  ],
  'visiting-family-for-a-week': [
    { name: 'Small Good Things — A Gratitude Journal', price: '$13.99', href: '/shop/small-good-things-a-gratitude-journal', blurb: 'A week with the people you love is easier with a little daily grounding — small good things to notice amid the noise.' },
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner' },
    { name: 'The Reset — A Fresh-Start Wellness Planner', price: '$13.99', href: '/shop/the-reset-a-fresh-start-wellness-planner' },
  ],
  'why-new-year-resolutions-fail': [
    { name: 'One Small Step — A Gentle Goals & Habits Planner', price: '$13.99', href: '/shop/one-small-step-a-gentle-goals-habits-planner', blurb: 'Resolutions die as vague instructions — this turns one into a small, specific, repeatable step that survives February.' },
    { name: 'Arwign 66-Day Habit Tracker', price: '$14.99', href: '/shop/arwign-66-day-habit-tracker' },
    { name: 'Tiny Anchors — A Habit & Routine Builder', price: '$13.99', href: '/shop/tiny-anchors-a-habit-routine-builder' },
  ],
  'working-across-time-zones': [
    { name: 'The Anchored Day', price: '$13.99', href: '/shop/the-anchored-day', blurb: 'Anchor your day around fixed, protected hours — so a calendar spread across time zones stops eating your evenings.' },
    { name: 'Off the Clock — A Work–Life Balance Planner', price: '$13.99', href: '/shop/off-the-clock-a-worklife-balance-planner' },
    { name: 'A Place for Everything', price: '$12.99', href: '/shop/a-place-for-everything' },
  ],
}

// Fallback for any post without an explicit entry above — real planners, never
// a generic "browse the shop" card.
const DEFAULT_PRODUCTS: BlogProduct[] = [
  { name: 'The Anchored Day', price: '$13.99', href: '/shop/the-anchored-day', blurb: 'A calm, hyperlinked daily planner — anchor the day around what matters and let the rest fit in around it.' },
  { name: 'A Place for Everything', price: '$12.99', href: '/shop/a-place-for-everything' },
  { name: 'The Reset — A Fresh-Start Wellness Planner', price: '$13.99', href: '/shop/the-reset-a-fresh-start-wellness-planner' },
]

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

// ── Reading aids & conversion helpers ─────────────────────────
function Toc({ items, onJump, reduce }: { items: { id: string; text: string }[]; onJump: (id: string) => void; reduce: boolean }) {
  const [open, setOpen] = useState(true)
  return (
    <nav className="rounded-2xl border mb-10" style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }} aria-label="Table of contents">
      <button onClick={() => setOpen((v) => !v)} aria-expanded={open}
        className="w-full flex items-center justify-between gap-3 px-5 py-3.5 text-left">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-primary)', letterSpacing: '0.1em' }}>
          <List size={14} style={{ color: 'var(--gold)' }} /> On this page
        </span>
        <ChevronRight size={15} style={{ color: 'var(--text-muted)', transform: open ? 'rotate(90deg)' : 'none', transition: reduce ? 'none' : 'transform 0.2s' }} />
      </button>
      {open && (
        <ol className="px-5 pb-4 pt-1 flex flex-col gap-1.5">
          {items.map((it, i) => (
            <li key={it.id}>
              <button onClick={() => onJump(it.id)} className="text-left text-sm leading-snug transition-colors hover:text-gold w-full" style={{ color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--gold)', fontWeight: 600 }}>{String(i + 1).padStart(2, '0')}</span>&nbsp;&nbsp;{it.text}
              </button>
            </li>
          ))}
        </ol>
      )}
    </nav>
  )
}

// Arwign Calendar plans — the companion app, relevant to every planning article.
const CALENDAR_PLANS: BlogProduct[] = [
  { name: 'Arwign Calendar Plus', price: '$19.99/mo', href: '/calendar/subscribe/plus', blurb: 'AI scheduling, unlimited connected calendars, a daily briefing, booking pages and reminders.' },
  { name: 'Arwign Calendar Teams', price: '$79.99/mo', href: '/calendar/subscribe/teams', blurb: 'Up to 10 members, one flat price — shared team calendars, round-robin booking, a cross-timezone availability finder and an admin console.' },
]

// A titled grid of product picks — the planners for the article plus the
// Arwign Calendar plans that pair with them.
function RelatedPlanners({ items }: { items: BlogProduct[] }) {
  const Card = ({ p }: { p: BlogProduct }) => (
    <Link href={p.href} className="group flex flex-col gap-1.5 p-4 rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-product h-full"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-card)' }}>
      <div className="flex items-start justify-between gap-3">
        <span className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(201,168,76,0.16)' }}><BookOpen size={16} style={{ color: 'var(--gold)' }} /></span>
        <span className="text-sm font-bold whitespace-nowrap" style={{ color: 'var(--gold)' }}>{p.price}</span>
      </div>
      <p className="font-semibold text-sm leading-snug mt-1 transition-colors group-hover:text-gold" style={{ color: 'var(--text-primary)' }}>{p.name}</p>
      {p.blurb && <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{p.blurb}</p>}
      <span className="inline-flex items-center gap-1 text-xs font-semibold mt-auto pt-1.5" style={{ color: 'var(--gold)' }}>View <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
    </Link>
  )
  return (
    <section className="my-10">
      <p className="text-[11px] font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--gold)', letterSpacing: '0.1em' }}>Planners for this article</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((p) => <Card key={p.href} p={p} />)}
      </div>

      <p className="text-[11px] font-bold uppercase tracking-widest mb-4 mt-9" style={{ color: 'var(--gold)', letterSpacing: '0.1em' }}>Plan it in Arwign Calendar</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {CALENDAR_PLANS.map((p) => <Card key={p.href} p={p} />)}
      </div>
    </section>
  )
}

function InlineProduct({ sp, compact }: { sp: BlogProduct; compact?: boolean }) {
  if (compact) {
    return (
      <Link href={sp.href} className="group flex items-center gap-4 my-8 p-4 rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-product"
        style={{ borderColor: 'var(--border)', background: 'linear-gradient(135deg, rgba(201,168,76,0.10) 0%, rgba(205,199,190,0.06) 100%)' }}>
        <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(201,168,76,0.16)' }}><BookOpen size={18} style={{ color: 'var(--gold)' }} /></div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--gold)', letterSpacing: '0.1em' }}>Featured in this article</p>
          <p className="font-semibold text-sm truncate" style={{ color: 'var(--text-primary)' }}>{sp.name}</p>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold flex-shrink-0" style={{ color: 'var(--gold)' }}>{sp.price} <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
      </Link>
    )
  }
  return (
    <div className="my-10 rounded-3xl border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
      <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6" style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.14) 0%, rgba(205,199,190,0.08) 100%)' }}>
        <div className="flex-1">
          <p className="text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--gold)', letterSpacing: '0.1em' }}>The planner behind this article</p>
          <h3 className="font-display text-2xl mb-2" style={{ color: 'var(--text-primary)' }}>{sp.name}</h3>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{sp.blurb}</p>
        </div>
        <div className="flex-shrink-0 text-left sm:text-center">
          <p className="font-display text-3xl mb-3" style={{ color: 'var(--text-primary)' }}>{sp.price}</p>
          <Link href={sp.href} className="btn-primary whitespace-nowrap">View planner <ArrowRight size={14} /></Link>
        </div>
      </div>
    </div>
  )
}

function ShareRow({ title }: { title: string }) {
  const [url, setUrl] = useState('')
  useEffect(() => { setUrl(window.location.href) }, [])
  const enc = encodeURIComponent
  const links = [
    { icon: Twitter,  label: 'Share on X',        href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}` },
    { icon: Facebook, label: 'Share on Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { icon: Linkedin, label: 'Share on LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { icon: MessageCircle, label: 'Share on WhatsApp', href: `https://wa.me/?text=${enc(`${title} ${url}`)}` },
  ]
  return (
    <div className="flex items-center gap-3 mt-10 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
      <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Share</span>
      <div className="flex items-center gap-2">
        {links.map(({ icon: Icon, label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
            className="w-9 h-9 rounded-full flex items-center justify-center border transition-all hover:-translate-y-0.5"
            style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)', background: 'var(--bg-card)' }}>
            <Icon size={15} />
          </a>
        ))}
        <button onClick={() => { navigator.clipboard?.writeText(url); toast.success('Link copied ✦') }} aria-label="Copy link"
          className="w-9 h-9 rounded-full flex items-center justify-center border transition-all hover:-translate-y-0.5"
          style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)', background: 'var(--bg-card)' }}>
          <LinkIcon size={15} />
        </button>
      </div>
    </div>
  )
}

// Default editorial author (no per-post author field exists in the data source).
// Rotating bylines — each post is written by one of the Arwign writers.
type AuthorKey = 'David' | 'Jewel' | 'Frank'
const AUTHORS: Record<AuthorKey, { first: string; bio: string }> = {
  David: { first: 'David', bio: 'Writes for Arwign Planners about the systems, science and small habits behind a calmer, more intentional life.' },
  Jewel: { first: 'Jewel', bio: 'Writes for Arwign Planners on planning, wellbeing and the gentle routines that make a week feel lighter.' },
  Frank: { first: 'Frank', bio: 'Writes for Arwign Planners about focus, money and building things that last, one calm step at a time.' },
}
const POST_AUTHOR: Record<string, AuthorKey> = {
  'wedding-planning-checklist-overwhelm': 'David',
  'finding-space-to-work-in-a-busy-home': 'Frank',
  'the-stale-week-workload-reset': 'David',
  'monday-morning-after-a-big-weekend-reset-your-week': 'Jewel',
  'postgraduate-studies-and-full-time-work': 'Frank',
  'the-boring-one-task-at-work-occurring-every-week': 'David',
  'digital-planner-morning-routine': 'Jewel',
  'goodnotes-vs-notability-planner': 'Frank',
  'science-66-day-habit-loop': 'David',
  'budget-planning-monthly-tracker-guide': 'Jewel',
  'why-undated-planners-are-better': 'Frank',
  'student-planner-guide-academic-year': 'David',
  'self-care-wellness-routine-that-sticks': 'Jewel',
  'digital-planning-tips-ipad-beginners': 'Frank',
  'how-to-set-up-digital-planner-goodnotes': 'David',
  'adhd-friendly-planning-what-works': 'Jewel',
  'spoon-theory-planning-low-energy-week': 'Frank',
  'simple-budget-system-ipad': 'David',
  'hobby-to-income-plan-solo-creatives': 'Jewel',
  'how-much-set-aside-tax-freelancer': 'Frank',
  'brand-deals-track-pitches-rates-payments-ugc': 'David',
  'social-media-metrics-that-matter': 'Jewel',
  'digital-vs-paper-planners-honest-comparison': 'Frank',
  'digital-planner-size-a5-a4-us-letter': 'David',
}
const KEYS: AuthorKey[] = ['David', 'Jewel', 'Frank']
function authorFor(slug: string) {
  const key = POST_AUTHOR[slug] ?? KEYS[slug.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % 3]
  return AUTHORS[key]
}

// First name bold + italic; " @Arwign" stays plain.
function AuthorName({ first }: { first: string }) {
  return <span><span style={{ fontWeight: 700, fontStyle: 'italic' }}>{first}</span> @Arwign</span>
}

function Avatar({ size = 36, initial = 'A' }: { size?: number; initial?: string }) {
  return (
    <span className="rounded-full flex items-center justify-center font-bold text-white flex-shrink-0"
      style={{ width: size, height: size, background: 'linear-gradient(135deg, var(--gold), var(--gold-light))', fontSize: size * 0.42, fontFamily: 'var(--font-cormorant)' }} aria-hidden>{initial}</span>
  )
}

function ShareRail({ title }: { title: string }) {
  const [url, setUrl] = useState('')
  useEffect(() => { setUrl(window.location.href) }, [])
  const enc = encodeURIComponent
  const links = [
    { icon: Twitter,  label: 'Share on X',        href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}` },
    { icon: Facebook, label: 'Share on Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { icon: Linkedin, label: 'Share on LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { icon: MessageCircle, label: 'Share on WhatsApp', href: `https://wa.me/?text=${enc(`${title} ${url}`)}` },
  ]
  return (
    <div className="sticky top-28 flex flex-col items-center gap-2.5">
      <span className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)', letterSpacing: '0.12em' }}>Share</span>
      {links.map(({ icon: Icon, label, href }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
          className="w-10 h-10 rounded-full flex items-center justify-center border transition-all hover:-translate-y-0.5 hover:border-gold"
          style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)', background: 'var(--bg-card)' }}><Icon size={15} /></a>
      ))}
      <button onClick={() => { navigator.clipboard?.writeText(url); toast.success('Link copied ✦') }} aria-label="Copy link"
        className="w-10 h-10 rounded-full flex items-center justify-center border transition-all hover:-translate-y-0.5 hover:border-gold"
        style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)', background: 'var(--bg-card)' }}><LinkIcon size={15} /></button>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────
interface Props {
  post:    BlogPost
  related: BlogPost[]
  engagement?: BlogEngagement | null
}

export default function BlogPostClient({ post, related, engagement }: Props) {
  // Priority: markdown body from the CMS → hand-crafted article component → coming-soon stub
  // A hand-written article wins over a short CMS stub (a few early posts had
  // ~150-word DB bodies that hid their full articles).
  const hasFullCmsBody = (post.body?.trim().length ?? 0) >= 2500
  const ArticleBody = CONTENT[post.slug] && !hasFullCmsBody
    ? CONTENT[post.slug]
    : post.body?.trim()
      ? MarkdownArticle
      : (CONTENT[post.slug] ?? ComingSoonBody)
  const products = SIDEBAR_PRODUCTS[post.slug] ?? DEFAULT_PRODUCTS
  const author = authorFor(post.slug)
  const reduce = !!useReducedMotion()
  const articleRef = useRef<HTMLDivElement>(null)

  // ── Engagement (likes + double-tap burst) — only for DB-backed posts ──
  const eng = engagement ?? null
  const { count: likeCount, liked, like, toggle } = useBlogLike(eng?.postId ?? '', eng?.likeCount ?? 0)
  const [burst, setBurst] = useState<{ id: number; x: number; y: number } | null>(null)
  const burstIdRef = useRef(0)
  const lastTapRef = useRef(0)

  const popHeart = (clientX: number, clientY: number, container: HTMLElement) => {
    if (!eng) return
    like()
    const rect = container.getBoundingClientRect()
    const id = ++burstIdRef.current
    setBurst({ id, x: clientX - rect.left, y: clientY - rect.top })
    window.setTimeout(() => setBurst((b) => (b && b.id === id ? null : b)), 900)
  }
  const onArticleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => popHeart(e.clientX, e.clientY, e.currentTarget)
  const onArticleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const now = Date.now()
    if (now - lastTapRef.current < 300 && e.changedTouches[0]) {
      popHeart(e.changedTouches[0].clientX, e.changedTouches[0].clientY, e.currentTarget)
      lastTapRef.current = 0
    } else {
      lastTapRef.current = now
    }
  }
  const jumpToComments = () => document.getElementById('comments')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  const { scrollYProgress } = useScroll({ target: articleRef, offset: ['start start', 'end end'] })
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 })
  const [toc, setToc] = useState<{ id: string; text: string }[]>([])

  useEffect(() => {
    if (!articleRef.current) return
    const hs = Array.from(articleRef.current.querySelectorAll<HTMLElement>('h2[id]'))
    setToc(hs.map((h) => ({ id: h.id, text: h.textContent ?? '' })))
  }, [post.slug])

  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  const lead = post.excerpt.length > 200 ? `${post.excerpt.slice(0, 200)}…` : post.excerpt

  return (
    <div className="w-full" style={{ background: 'var(--bg-primary)' }}>

      {/* Reading progress */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 z-50 origin-left" style={{ scaleX, background: 'linear-gradient(90deg, var(--gold), var(--gold-light))' }} aria-hidden />

      {/* ── Immersive hero ───────────────────────────────── */}
      <div className="relative w-full h-[400px] md:h-[520px] overflow-hidden">
        <Image src={post.cover || 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&q=80'} alt={post.title} fill sizes="100vw" className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
        <div className="absolute top-6 left-0 right-0">
          <div className="container-site">
            <nav className="flex items-center gap-1.5 text-xs text-white/70" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white transition-colors">Home</Link><ChevronRight size={12} />
              <Link href="/blog" className="hover:text-white transition-colors">Blog</Link><ChevronRight size={12} />
              <span className="text-white/50 line-clamp-1">{post.title}</span>
            </nav>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container-site max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-4" style={{ background: 'var(--gold)', color: 'white', letterSpacing: '0.08em' }}>{post.category}</span>
            <motion.h1 initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="font-display text-white mb-3" style={{ fontSize: 'clamp(1.9rem, 4vw, 3.1rem)', lineHeight: 1.08, textShadow: '0 2px 16px rgba(0,0,0,0.4)' }}>
              {post.title}
            </motion.h1>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/75">
              <span className="flex items-center gap-2"><Avatar size={28} initial={author.first[0]} /> <span className="text-white/90"><AuthorName first={author.first} /></span></span>
              <span className="flex items-center gap-1.5"><Clock size={13} /> {post.readMins} min read</span>
              <span>{formatDate(post.publishedAt)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Article (magazine 3-column scaffold) ─────────── */}
      <div className="container-site py-12">
        <div className="lg:grid lg:gap-10 lg:justify-center" style={{ gridTemplateColumns: 'minmax(0,230px) minmax(0,720px) minmax(0,84px)' }}>

          {/* Left rail — sticky TOC (desktop, longer posts) */}
          <aside className="hidden lg:block">
            {toc.length >= 3 && <div className="sticky top-28"><Toc items={toc} onJump={jump} reduce={reduce} /></div>}
          </aside>

          {/* Centre — article */}
          <article className="mx-auto w-full" style={{ maxWidth: 720 }}>
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-xs mb-8 transition-colors hover:text-gold" style={{ color: 'var(--text-muted)' }}>
              <ArrowLeft size={13} /> All articles
            </Link>

            {/* Lead with drop cap */}
            <p className="mb-9 leading-relaxed" style={{ color: 'var(--text-secondary)', fontSize: '1.22rem' }}>
              <span aria-hidden style={{ float: 'left', fontFamily: 'var(--font-cormorant)', fontWeight: 600, fontSize: '3.6rem', lineHeight: 0.82, marginRight: '0.55rem', marginTop: '0.35rem', color: 'var(--gold)' }}>{lead.charAt(0)}</span>
              {lead.slice(1)}
            </p>

            {/* Mobile TOC */}
            {toc.length >= 3 && <div className="lg:hidden"><Toc items={toc} onJump={jump} reduce={reduce} /></div>}

            {/* Inline product (within) — the featured pick */}
            <InlineProduct sp={products[0]} compact />

            {/* Article body — double-tap / double-click anywhere to like */}
            <motion.div ref={articleRef} onDoubleClick={eng ? onArticleDoubleClick : undefined} onTouchEnd={eng ? onArticleTouchEnd : undefined}
              style={{ position: 'relative' }}
              initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }}>
              <ArticleBody post={post} />
              {eng && <HeartBurst burst={burst} />}
            </motion.div>

            {/* Like · comments · save · share */}
            {eng && (
              <BlogActionBar
                postId={eng.postId} slug={post.slug} title={post.title}
                likeCount={likeCount} liked={liked} onToggleLike={toggle}
                initialSaved={eng.saved} isLoggedIn={eng.isLoggedIn}
                commentCount={eng.commentCount} onJumpToComments={jumpToComments}
              />
            )}

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-8 border-t mt-8" style={{ borderColor: 'var(--border)' }}>
                <Tag size={13} style={{ color: 'var(--text-muted)' }} />
                {post.tags.map((tag) => (
                  <span key={tag} className="text-xs px-3 py-1 rounded-full border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}>{tag}</span>
                ))}
              </div>
            )}

            {/* Related planners + Arwign Calendar plans (after the body) */}
            <RelatedPlanners items={products} />

            {/* Author bio */}
            <div className="mt-12 flex items-start gap-4 p-6 rounded-2xl border" style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}>
              <Avatar size={52} initial={author.first[0]} />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--gold)', letterSpacing: '0.1em' }}>Written by</p>
                <p className="font-display text-lg" style={{ color: 'var(--text-primary)' }}><AuthorName first={author.first} /></p>
                <p className="text-sm leading-relaxed mt-1" style={{ color: 'var(--text-secondary)' }}>{author.bio}</p>
                <Link href="/shop" className="inline-flex items-center gap-1 text-xs font-semibold mt-2.5 hover:gap-2 transition-all" style={{ color: 'var(--gold)' }}>Explore our planners <ArrowRight size={12} /></Link>
              </div>
            </div>

            {/* Comments */}
            {eng && (
              <BlogComments
                postId={eng.postId} slug={post.slug}
                initialComments={eng.comments} isLoggedIn={eng.isLoggedIn} currentUserId={eng.currentUserId}
              />
            )}

            {/* Share row (mobile only) */}
            <div className="lg:hidden"><ShareRow title={post.title} /></div>
          </article>

          {/* Right rail — sticky share (desktop) */}
          <aside className="hidden lg:block"><ShareRail title={post.title} /></aside>
        </div>
      </div>

      {/* ── End-of-post CTA ──────────────────────────────── */}
      <section className="border-t py-16" style={{ borderColor: 'var(--border)', background: 'linear-gradient(135deg, rgba(201,168,76,0.12) 0%, rgba(205,199,190,0.07) 60%, rgba(201,168,76,0.04) 100%)' }}>
        <div className="container-site max-w-xl mx-auto text-center">
          <div className="divider-gold mb-6" />
          <h2 className="font-display text-3xl mb-3" style={{ color: 'var(--text-primary)' }}>Put it into practice</h2>
          <p className="text-sm mb-7" style={{ color: 'var(--text-secondary)' }}>Beautiful, ready-to-use planners and notebooks — instant download.</p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Link href="/shop" className="btn-primary">Shop the collection <ArrowRight size={14} /></Link>
            <Link href="/best-sellers" className="btn-outline">Best sellers</Link>
          </div>
        </div>
      </section>

      {/* ── Related posts ────────────────────────────────── */}
      {related.length > 0 && (
        <section className="border-t py-16" style={{ borderColor: 'var(--border)' }}>
          <div className="container-site">
            <h2 className="font-display text-2xl mb-8" style={{ color: 'var(--text-primary)' }}>Keep reading</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.slice(0, 3).map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="group block rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-product" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}>
                  <div className="relative h-44 overflow-hidden">
                    <Image src={r.cover} alt={r.title} fill loading="lazy" sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide" style={{ background: 'rgba(201,168,76,0.92)', color: 'white', letterSpacing: '0.07em' }}>{r.category}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg leading-snug mb-2 transition-colors group-hover:text-gold line-clamp-2" style={{ color: 'var(--text-primary)' }}>{r.title}</h3>
                    <p className="text-xs flex items-center gap-1" style={{ color: 'var(--text-muted)' }}><Clock size={10} /> {r.readMins} min read</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  )
}
