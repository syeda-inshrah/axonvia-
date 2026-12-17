import { LandingPage } from '@/components/landing/LandingPage'
import { pageMetadata } from '@/lib/page-metadata'
import { agencies } from '@/lib/industry-pages'

export const metadata = pageMetadata({ title: agencies.metaTitle, description: agencies.description, path: agencies.path })

export default function AgencyAiAutomationPage() {
  return <LandingPage page={agencies} />
}
