import { LandingPage } from '@/components/landing/LandingPage'
import { pageMetadata } from '@/lib/page-metadata'
import { homeServices } from '@/lib/industry-pages'

export const metadata = pageMetadata({ title: homeServices.metaTitle, description: homeServices.description, path: homeServices.path })

export default function HomeServicesAiAutomationPage() {
  return <LandingPage page={homeServices} />
}
