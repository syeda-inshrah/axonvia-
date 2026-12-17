import { LandingPage } from '@/components/landing/LandingPage'
import { pageMetadata } from '@/lib/page-metadata'
import { coaches } from '@/lib/industry-pages'

export const metadata = pageMetadata({ title: coaches.metaTitle, description: coaches.description, path: coaches.path })

export default function CoachesConsultantsAiAutomationPage() {
  return <LandingPage page={coaches} />
}
