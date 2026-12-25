/**
 * Portfolio entries for the homepage "Our Finest Work" carousel. Add a project by appending an entry; each slide
 * becomes one card. Only list real Axonvia work: a client project needs the client's permission, and a demo must
 * be labelled as one (`label`). `link` is optional: the button to the project appears only when it is set.
 *
 * Screenshots are 16:10 WebP: the lead image in /public/images/projects/, further views in /public/portfolio/<slug>/.
 */
export type PortfolioSlide = {
  image: string
  alt: string
  /** What this view shows, e.g. "Property concierge". */
  title: string
  caption: string
}

export type PortfolioProject = {
  slug: string
  name: string
  category: string
  /** What the project is, shown with every view. */
  description?: string
  /** Shown as a pill, e.g. "Axonvia portfolio demo". */
  label?: string
  caseStudy?: string
  /** A public URL for the live project, when there is one. */
  link?: string
  /** Button text for `link`; "View Project" by default. */
  linkLabel?: string
  /** A short note shown under the caption, e.g. that listings and images are fictional. */
  disclosure?: string
  slides: PortfolioSlide[]
}

export const portfolio: PortfolioProject[] = [
  {
    slug: 'aurel-estates',
    name: 'Aurel Estates',
    category: 'Real Estate · Web Development · Automation',
    description:
      'A luxury real estate platform featuring intelligent property matching, advanced filters, viewing requests and lead management.',
    label: 'Axonvia portfolio demo',
    link: 'https://aurelestate.vercel.app/',
    linkLabel: 'View Live Demo',
    disclosure:
      'A demo project built by Axonvia, not a client engagement. Listings are fictional and photos are AI-generated concepts.',
    slides: [
      {
        image: '/images/projects/aurel-estates.webp',
        alt: 'Aurel Estates homepage: a stone villa at dusk under the headline “Beyond a property. A place to belong.”',
        title: 'Editorial homepage',
        caption: 'A calm, editorial first impression, designed to feel like a premium brokerage.',
      },
      {
        image: '/portfolio/aurel-estates/listings.webp',
        alt: 'Aurel Estates property listings with filters for search, city, budget, bedrooms and type',
        title: 'Searchable listings',
        caption: 'Property listings that buyers can filter by city, budget, bedrooms and type, with sorting.',
      },
      {
        image: '/portfolio/aurel-estates/property.webp',
        alt: 'The Ivory Residence property page with a large photo and a key facts panel',
        title: 'Property pages',
        caption: 'Detail pages with the key facts at a glance and a viewing request one click away.',
      },
      {
        image: '/portfolio/aurel-estates/concierge.webp',
        alt: 'Aurel Estates property concierge recommending a matching home and explaining why it fits',
        title: 'Property concierge',
        caption:
          'A guided concierge that asks about city, budget and bedrooms, then shows only homes that match and explains why.',
      },
      {
        image: '/portfolio/aurel-estates/dashboard.webp',
        alt: 'Aurel Estates admin overview with lead, viewing request, email and automation figures',
        title: 'Lead & automation dashboard',
        caption:
          'An admin dashboard for leads, viewing requests, emails and automation runs. Follow-ups are built as n8n workflows (simulated in the demo).',
      },
    ],
  },
]
