import { portfolio, type PortfolioSlide } from './portfolio'

export const portfolioPage = {
  title: 'Real Estate & E-commerce Automation Portfolio',
  description: 'Explore two working Axonvia demos. See how a property concierge matches buyers to homes and how a shopping assistant finds gifts within budget.',
  path: '/portfolio',
}

export type CaseStudy = {
  name: string
  path: string
  title: string
  description: string
  demo: string
  industry: string
  industryPath: string
  disclosure: string
  workflowTitle: string
  problem: string
  steps: { title: string; detail: string }[]
  technology: string[]
  slides: PortfolioSlide[]
}

const aurel = portfolio.find(project => project.slug === 'aurel-estates')
if (!aurel?.link) throw new Error('The Aurel Estates case study needs its portfolio entry and live demo URL.')

export const aurelEstates: CaseStudy = {
  name: aurel.name,
  path: '/portfolio/aurel-estates',
  title: 'Aurel Estates | Real Estate Automation Demo',
  description: 'See how Aurel Estates matches buyers to fictional Texas homes, captures viewing requests and organizes real estate leads in a working Axonvia demo.',
  demo: aurel.link,
  industry: 'Real estate',
  industryPath: '/real-estate-ai-automation',
  disclosure: 'All listings are fictional and the property images are AI-generated. Viewing requests do not book real appointments.',
  workflowTitle: 'From search to viewing request',
  problem: 'A buyer asks for a three-bedroom home in Austin. By the time an agent receives the inquiry, the budget, preferred city and homes the buyer liked may be scattered across messages. Aurel shows how a brokerage can keep those details together.',
  steps: [
    { title: 'Narrow the search', detail: 'Buyers filter six sample homes by city, budget, bedrooms and property type. Each listing opens a detail page with the facts buyers need before requesting a tour.' },
    { title: 'Explain the match', detail: 'The concierge asks about the buyer’s preferences, checks the listings and explains why each suggested home fits. Buyers can choose to save their search.' },
    { title: 'Route the inquiry', detail: 'Qualification rules organize leads for review. Staff can confirm or cancel viewing requests in the dashboard. The demo simulates n8n follow-ups and keeps sample emails in a mock outbox.' },
  ],
  technology: ['Next.js', 'React', 'TypeScript', 'n8n (simulated)'],
  slides: aurel.slides,
}

export const veloraCommerce: CaseStudy = {
  name: 'Velora Commerce',
  path: '/portfolio/velora-commerce',
  title: 'Velora Commerce | Shopping Assistant Demo',
  description: 'Try Velora Commerce, an e-commerce demo that recommends in-stock gifts, answers store policy questions and updates inventory at checkout.',
  demo: 'https://veloracommerce.vercel.app/',
  industry: 'E-commerce',
  industryPath: '/ecommerce-ai-automation',
  disclosure: 'Velora is a fictional store. Checkout creates a demo order. No payment is taken and nothing is shipped.',
  workflowTitle: 'From gift idea to checkout',
  problem: 'A shopper wants a gift under $60 and needs to know when it would arrive. Product filters answer the price question, but the shopper still has to check stock and find the delivery policy. Velora brings those answers into the shopping flow.',
  steps: [
    { title: 'Find a gift', detail: 'Try “Find a gift under $60” in Ask Velora. A rules-based assistant checks the catalog and stock, then suggests products within the budget.' },
    { title: 'Check the details', detail: 'Shoppers can ask about delivery and returns. The assistant uses the store’s sample policies and waits for the shopper to confirm any cart change.' },
    { title: 'Place a demo order', detail: 'Checkout checks the latest prices and stock, updates inventory and saves the order and receipt together. Shoppers can look up a demo order separately from the chat.' },
  ],
  technology: ['Next.js', 'React', 'TypeScript', 'PostgreSQL'],
  slides: [
    { image: '/portfolio/velora-commerce/home-morning.png', title: 'The storefront', alt: 'Velora storefront with a ceramic mug, vase and glass bottle in morning light', caption: 'Shoppers can browse the collection or open Ask Velora from the storefront.' },
    { image: '/portfolio/velora-commerce/shop.png', title: 'Product discovery', alt: 'Velora collection with category tabs, price filters and an in-stock checkbox', caption: 'Search, price limits and a stock filter narrow the catalog.' },
    { image: '/portfolio/velora-commerce/chat.png', title: 'Gift suggestions', alt: 'Ask Velora recommending three in-stock gifts under $60 beside a travel organizer', caption: 'A luggage tag, glass bottle and travel organizer all fit the shopper’s budget.' },
    { image: '/portfolio/velora-commerce/product.png', title: 'Product details', alt: 'Passage Travel Organizer with price, materials, dimensions and care details', caption: 'The shopper can check materials and dimensions before choosing a quantity.' },
    { image: '/portfolio/velora-commerce/cart.png', title: 'Cart review', alt: 'Velora cart showing one Passage Travel Organizer and a $56 demo total', caption: 'The cart shows the selected item, quantity and total before demo checkout.' },
  ],
}

export const caseStudies = [aurelEstates, veloraCommerce]
