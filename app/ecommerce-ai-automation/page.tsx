import { LandingPage } from '@/components/landing/LandingPage'
import { pageMetadata } from '@/lib/page-metadata'
import { ecommerce } from '@/lib/industry-pages'

export const metadata = pageMetadata({ title: ecommerce.metaTitle, description: ecommerce.description, path: ecommerce.path })

export default function EcommerceAiAutomationPage() {
  return <LandingPage page={ecommerce} />
}
