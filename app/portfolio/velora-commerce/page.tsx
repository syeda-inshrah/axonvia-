import { CaseStudyPage } from '@/components/portfolio/CaseStudyPage'
import { veloraCommerce } from '@/lib/case-studies'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata(veloraCommerce)

export default function VeloraCommercePage() {
  return <CaseStudyPage study={veloraCommerce} />
}
