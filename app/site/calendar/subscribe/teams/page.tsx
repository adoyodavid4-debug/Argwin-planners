import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import PlanLanding from '../PlanLanding'

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Subscribe to Arwign Teams — $79.99/month',
    description: 'Arwign Teams: shared team calendars with roles, resource & room booking, availability finder, round-robin booking pages and an admin console. One flat $79.99 per month for up to 10 members.',
    path: '/calendar/subscribe/teams',
  }),
  title: { absolute: 'Subscribe to Arwign Teams — $79.99/month | Arwign Calendar' },
  robots: { index: true, follow: true },
}

export default function SubscribeTeamsPage() {
  return <PlanLanding plan="teams" />
}
