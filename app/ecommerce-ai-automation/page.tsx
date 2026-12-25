import { LandingPage } from '@/components/landing/LandingPage'
import { landingPageMetadata } from '@/lib/page-metadata'
import { ecommerce } from '@/lib/industry-pages'

export const metadata = landingPageMetadata(ecommerce)

export default function EcommerceAiAutomationPage() {
  return <LandingPage page={ecommerce} />
}
