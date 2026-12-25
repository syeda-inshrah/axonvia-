import { aurelEstates, veloraCommerce, type CaseStudy } from './case-studies'

export const resourcesPage = {
  path: '/resources',
  title: 'AI Automation Guides for Business Owners',
  description: 'Plan lead follow-up, shopping chatbots, phone answering and property viewings with practical guides, sample conversations and Axonvia demo screenshots.',
}

export const resourceTrail = [
  { name: 'Home', path: '/' },
  { name: 'Resources', path: resourcesPage.path },
]

function screenshot(study: CaseStudy, filename: string, caption: string) {
  const slide = study.slides.find(item => item.image.endsWith('/' + filename))
  if (!slide) throw new Error(`Missing ${study.name} screenshot: ${filename}`)
  return { ...slide, caption }
}

type Guide = {
  slug: string
  category: string
  title: string
  description: string
  headline: string
  intro: string
  study: CaseStudy
  services: { path: string; label: string }[]
  sections: {
    id: string
    heading: string
    paragraphs: string[]
    example?: string
    figure?: ReturnType<typeof screenshot>
  }[]
  checks: string[]
}

function guide(content: Guide) {
  const images = content.sections.flatMap(section => section.figure ? [section.figure] : [])
  return { ...content, path: `${resourcesPage.path}/${content.slug}`, images }
}

export const resources = [
  guide({
    slug: 'real-estate-lead-follow-up-automation',
    category: 'Lead management',
    title: 'Real Estate Lead Follow-Up Automation Guide',
    description: 'Build a real estate lead follow-up workflow that connects listing inquiries to your CRM, assigns an agent and stops reminders when a buyer replies.',
    headline: 'How to automate real estate lead follow-up without sending duplicate replies',
    intro: 'A buyer asks about a house through a listing portal, then messages the brokerage about the same property. Two agents call back. The buyer has to explain everything twice. A better workflow starts by deciding who owns the conversation.',
    study: aurelEstates,
    services: [
      { path: '/real-estate-ai-automation', label: 'AI automation for real estate agents' },
      { path: '/ai-chatbots', label: 'Website and WhatsApp chatbots' },
    ],
    sections: [
      {
        id: 'intake',
        heading: 'Keep one contact and a history of inquiries',
        paragraphs: [
          'Start with the form that sends the most inquiries to your team. Map the contact details, listing ID, source, original question and preferred reply channel to fields in your CRM. Keep the original wording so the agent can see exactly what the buyer asked.',
          'Use the portal’s inquiry ID to recognize repeat deliveries. If a verified email matches an existing buyer, attach the inquiry to that record. Keep interest in a second property as a separate event. Send uncertain matches to a person for review, especially when two buyers share a phone number.',
        ],
        figure: screenshot(aurelEstates, 'listings.webp', 'Each listing gives the inquiry a starting point. Pass the selected property and search criteria along with the message.'),
      },
      {
        id: 'response',
        heading: 'Answer the question before asking another',
        paragraphs: [
          'Route the inquiry to the current owner of the contact or, for a new lead, to the agent responsible for the listing. If the agent is away, assign a named backup. Only one of them should have an open callback task.',
          'For a question about parking, check the property record. If the answer is missing, tell the buyer who will check. Avoid making the buyer fill in budget and financing details just to get a factual answer.',
        ],
        example: '“I’ll ask the listing agent to confirm whether the garage fits two cars. Would you prefer a reply here or a phone call?”',
      },
      {
        id: 'stop-rules',
        heading: 'Give every reminder a stop condition',
        paragraphs: [
          'Before a scheduled message leaves the queue, check for a new reply, a booked showing, a manual takeover or a request to stop contact. Cancel the reminder when any of those applies. If the buyer asks to reconnect next month, create a dated task instead of leaving the old sequence running.',
          'Suppose the buyer replies by email to an inquiry that began in chat. The CRM should move the conversation to the assigned agent and cancel the pending chat reminder. If those channels cannot share reply events, start with one channel until the team can reliably pause the others.',
        ],
        figure: screenshot(aurelEstates, 'dashboard.webp', 'The demo dashboard brings leads, viewing requests and simulated follow-ups together for staff review.'),
      },
    ],
    checks: [
      'Submit the same portal inquiry twice and check that only one reply is queued.',
      'Ask about another address and confirm that both properties remain in the buyer’s history.',
      'Reply just before a reminder is due and verify that the agent sees the reply and the reminder stays unsent.',
    ],
  }),
  guide({
    slug: 'ai-chatbots-for-ecommerce',
    category: 'E-commerce',
    title: 'AI Chatbots for E-commerce: A Store Owner’s Guide',
    description: 'Design a shopping chatbot that checks stock, recommends products within budget and routes order or return questions to the right support team.',
    headline: 'How to build an e-commerce chatbot that recommends products you can ship',
    intro: '“Can you find a travel gift under $60 that arrives by Friday?” sounds like one question. A shopping assistant needs three different sources to answer it well — the product catalogue, current inventory and delivery estimates for the destination.',
    study: veloraCommerce,
    services: [
      { path: '/ecommerce-ai-automation', label: 'E-commerce AI automation services' },
      { path: '/ai-chatbots', label: 'Custom AI chatbots for customer support' },
    ],
    sections: [
      {
        id: 'catalogue',
        heading: 'Turn shopping preferences into catalogue filters',
        paragraphs: [
          'Separate hard limits from preferences. For this shopper, the price ceiling and delivery date are firm. “Something compact” is a preference that helps rank the remaining items. Ask whether the budget includes shipping if it could change the shortlist.',
          'Have the store search for eligible products first. Give the assistant the matching variants, prices, product links and stock status. It can explain why an item fits using those details. If nothing qualifies, ask which constraint the shopper would change.',
        ],
        figure: screenshot(veloraCommerce, 'chat.png', 'Ask Velora suggests in-stock gifts within a budget. The demonstration uses catalogue rules and sample products.'),
      },
      {
        id: 'delivery',
        heading: 'Separate an in-stock item from a delivery promise',
        paragraphs: [
          'Ask for the destination postal code before estimating arrival. Check the shipping method, dispatch cutoff and carrier estimate for the selected variant. When the carrier gives a range that crosses Friday, explain the uncertainty before suggesting checkout.',
          'If the shopper switches to another colour or size, repeat the availability check. Keep the previous item in the cart until the shopper confirms the replacement. Recheck the price and stock at checkout because both can change during a conversation.',
        ],
        example: '“The travel organizer is in stock. Standard delivery is estimated for Friday to Monday. Would you like me to check faster shipping before you decide?”',
        figure: screenshot(veloraCommerce, 'cart.png', 'The Velora cart shows the chosen item, quantity and demo total. Review these details before the shopper confirms checkout.'),
      },
      {
        id: 'support',
        heading: 'Hand order exceptions to a person with context',
        paragraphs: [
          'A question about the general return window can use your published policy. A request to exchange a specific order needs the store’s customer verification step and the order record. Keep these paths separate so the assistant can explain a policy without disclosing purchase details.',
          'For a damaged gift, create a support ticket with the verified order reference, the item, the requested remedy and the conversation so far. Let staff decide on exceptions. Tell the customer how they will hear back and avoid promising a refund before approval.',
        ],
      },
    ],
    checks: [
      'Ask for a sold-out variant and confirm that it is excluded from recommendations.',
      'Disconnect the delivery estimate in a test store and check that the assistant avoids promising a date.',
      'Request an exchange and verify that staff receive the relevant order details after customer verification.',
    ],
  }),
  guide({
    slug: 'ai-receptionists-for-small-businesses',
    category: 'Voice agents',
    title: 'AI Receptionists for Small Businesses',
    description: 'Plan an AI receptionist for missed calls, callback requests and appointment booking. Use a sample call script and test when to transfer to a person.',
    headline: 'What should an AI receptionist handle for a small business?',
    intro: 'Imagine a repair shop where the person answering the phone also checks in customers at the counter. When the line rings during a drop-off, a useful receptionist can sort a new booking from a question about an existing job and make sure each reaches the right person.',
    study: aurelEstates,
    services: [
      { path: '/ai-voice-agents', label: 'AI voice agents for business calls' },
      { path: '/home-services-ai-automation', label: 'Automation for home service teams' },
    ],
    sections: [
      {
        id: 'routing',
        heading: 'Choose which calls the receptionist can finish',
        paragraphs: [
          'Review a sample of recent call notes. Group them by the action someone took after hanging up. Opening hours and directions usually need a short answer. An estimate needs a callback from someone who can price the job. A booking needs a calendar that knows which staff and equipment are available.',
          'Start with overflow calls when the front desk is busy. Introduce the assistant clearly, invite callers to ask for a person and ask one question at a time. Keep a short list of topics that go straight to staff, including disputes and changes to existing quotes.',
        ],
        example: '“Thanks for calling. I’m the shop’s automated receptionist. I can help book a visit or get a message to the team. What are you calling about today?”',
      },
      {
        id: 'booking',
        heading: 'Decide when the assistant may confirm a visit',
        paragraphs: [
          'For a new repair, ask what needs attention and whether the customer needs a drop-off or an on-site visit. A drop-off might only require a counter slot. An on-site visit also depends on the service area and travel time.',
          'Read back the appointment type, date and local time. Wait for the caller’s approval and a successful calendar entry before saying the visit is booked. If the calendar is unavailable, offer a callback and record the requested time as a preference.',
        ],
        figure: screenshot(aurelEstates, 'concierge.webp', 'Aurel’s web concierge illustrates how to gather preferences one question at a time. The phone script above is an example, and the demo runs in chat.'),
      },
      {
        id: 'handoff',
        heading: 'Make the callback someone’s responsibility',
        paragraphs: [
          'If a caller asks for an update on an existing repair, try the assigned staff member. If nobody answers, confirm the callback number, ask when the customer is reachable and send a task to the service desk. Include what the customer needs and what the assistant already said.',
          'Use a short note that another person can act on. For example, “Customer needs to know whether the repair will be ready for pickup today. Call after lunch. No pickup time promised.” Keep the item open until someone logs the outcome.',
        ],
        figure: screenshot(aurelEstates, 'dashboard.webp', 'Aurel’s dashboard shows how staff can review incoming requests. A phone integration would need to create a similar task from the call summary.'),
      },
    ],
    checks: [
      'Ask for a person during the greeting and verify that the transfer starts immediately.',
      'Call when staff are unavailable and check who receives the callback request.',
      'Decline an offered appointment and confirm the calendar stays unchanged.',
    ],
  }),
  guide({
    slug: 'automated-property-viewing-appointments',
    category: 'Real estate',
    title: 'Automated Property Viewing Appointments',
    description: 'Set up property viewing requests with agent calendars, seller approval, travel buffers, confirmations and a clear process for rescheduling.',
    headline: 'How to automate property viewings without double-booking an agent',
    intro: 'An agent’s calendar shows a free afternoon, but the seller only allows viewings before lunch. A scheduling tool that checks one calendar will offer times the brokerage cannot honour. Build the booking around both the property and the person showing it.',
    study: aurelEstates,
    services: [
      { path: '/real-estate-ai-automation', label: 'Real estate scheduling and lead automation' },
      { path: '/ai-voice-agents', label: 'Appointment booking by phone' },
    ],
    sections: [
      {
        id: 'availability',
        heading: 'Calculate which slots are actually available',
        paragraphs: [
          'For each listing, record the viewing duration, notice period, permitted visiting hours, access instructions and whether an occupant must approve the visit. Keep private access details out of public replies. Assign a calendar for the agent responsible for the showing.',
          'Suppose visits last 30 minutes and the agent needs 20 minutes to reach the next listing. A tour ending at 10:30 leaves 10:50 as the earliest possible start elsewhere. If the second seller only accepts visits on the hour, offer 11:00 after checking the second property’s availability.',
        ],
        figure: screenshot(aurelEstates, 'property.webp', 'A buyer starts from a particular home in Aurel Estates. Carry the listing ID into the request so the team can apply the right access rules.'),
      },
      {
        id: 'confirmation',
        heading: 'Keep a request pending until everyone agrees',
        paragraphs: [
          'Collect the buyer’s preferred times and contact channel. Display the property’s local time zone. If the seller must approve, place a temporary hold with an expiry and tell the buyer when to expect an update. Release the hold if the seller declines or the deadline passes.',
          'When approval arrives, check the slot again and reserve it in the shared calendar. Use a unique request ID so a second click cannot create a second event. If another booking took the slot, offer the next available times before sending any confirmation.',
        ],
        example: '“We’ve requested Saturday at 11:00 in Austin. The seller still needs to approve the visit. We’ll send the confirmed time or alternatives by Friday afternoon.”',
        figure: screenshot(aurelEstates, 'dashboard.webp', 'Staff can review viewing requests in the Aurel Estates demo. The sample requests do not reserve real calendar slots.'),
      },
      {
        id: 'changes',
        heading: 'Reschedule the original appointment',
        paragraphs: [
          'Give buyers a way to request a change from their confirmation message. Keep the existing appointment while checking alternatives unless the buyer explicitly cancels. Once the replacement is approved, update the same event and remove reminders tied to the old time.',
          'If a listing leaves the market, pause new viewing requests and surface upcoming tours for the agent to review. A person should contact affected buyers before the system starts suggesting other homes.',
        ],
      },
    ],
    checks: [
      'Request one slot from two browsers and make sure only one visit is confirmed.',
      'Let a seller approval expire and verify that the hold is released.',
      'Move an appointment and check that the old reminder never reaches the buyer.',
    ],
  }),
]
