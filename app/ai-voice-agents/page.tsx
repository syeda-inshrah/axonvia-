import { LandingPage } from '@/components/landing/LandingPage'
import { landingPageMetadata } from '@/lib/page-metadata'
import { voiceAgents } from '@/lib/landing-pages'

export const metadata = landingPageMetadata(voiceAgents)

export default function AiVoiceAgentsPage() {
  return <LandingPage page={voiceAgents} />
}
