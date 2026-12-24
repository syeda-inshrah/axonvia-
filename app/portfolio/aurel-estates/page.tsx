import { CaseStudyPage } from '@/components/portfolio/CaseStudyPage'
import { aurelEstates } from '@/lib/case-studies'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata(aurelEstates)

export default function AurelEstatesPage() {
  return <CaseStudyPage study={aurelEstates} />
}
