import { LandingPage } from '@/components/landing/LandingPage'
import { landingPageMetadata } from '@/lib/page-metadata'
import { chatbots } from '@/lib/landing-pages'

export const metadata = landingPageMetadata(chatbots)

export default function AiChatbotsPage() {
  return <LandingPage page={chatbots} />
}
