import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import PlanLanding from '../PlanLanding'

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Subscribe to Arwign Plus — $19.99/month',
    description: 'Arwign Plus: unlimited connected calendars, full AI scheduling, the Daily Outlook Briefing, personal booking pages, meeting polls and calendar-health analytics. $19.99 per month.',
    path: '/calendar/subscribe/plus',
  }),
  title: { absolute: 'Subscribe to Arwign Plus — $19.99/month | Arwign Calendar' },
  robots: { index: true, follow: true },
}

export default function SubscribePlusPage() {
  return <PlanLanding plan="plus" />
}
