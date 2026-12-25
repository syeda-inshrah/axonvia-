import { LandingPage } from '@/components/landing/LandingPage'
import { landingPageMetadata } from '@/lib/page-metadata'
import { realEstate } from '@/lib/landing-pages'

export const metadata = landingPageMetadata(realEstate)

export default function RealEstateAiAutomationPage() {
  return <LandingPage page={realEstate} />
}
