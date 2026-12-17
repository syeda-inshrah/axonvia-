import { LandingPage } from '@/components/landing/LandingPage'
import { pageMetadata } from '@/lib/page-metadata'
import { clinics } from '@/lib/industry-pages'

export const metadata = pageMetadata({ title: clinics.metaTitle, description: clinics.description, path: clinics.path })

export default function ClinicsMedSpasAiAutomationPage() {
  return <LandingPage page={clinics} />
}
