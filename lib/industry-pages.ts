// Content for the industry landing pages, rendered by components/landing/LandingPage.tsx. The same copy rules as
// lib/landing-pages.ts apply: describe what Axonvia builds, never results, client names, deployments, prices,
// statistics or working hours that haven't been confirmed. Hero conversations are labelled as fictional examples.
// Healthcare copy must not imply medical advice or regulatory compliance.
import type { LandingPageContent } from '@/lib/landing-pages'

export const clinics: LandingPageContent = {
  path: '/clinics-med-spas-ai-automation',
  name: 'AI Automation for Clinics & Med Spas',
  industry: 'Clinics and med spas',
  metaTitle: 'AI Automation for Clinics & Med Spas',
  description:
    'AI automation for clinics and med spas: AI receptionists, online booking, reminders, waitlists and follow-ups. Clinical questions always go to your team.',
  eyebrow: 'AI automation for clinics & med spas',
  h1: 'AI automation for clinics and med spas that keeps your calendar full and your front desk calm',
  intro:
    'For private clinics, dental and aesthetic practices and med spas in the US and worldwide. We build AI assistants and automations that answer booking questions, fill and confirm appointments and follow up after visits, while anything clinical goes straight to your team.',
  example: {
    title: 'Example booking chat',
    channel: 'Website chat · booking assistant',
    lines: [
      { from: 'agent', text: 'Hi! Welcome to Lumen Aesthetics. How can I help today?' },
      { from: 'customer', text: "I'd like a consultation for skin treatments. Is it suitable for sensitive skin?" },
      {
        from: 'agent',
        text: "That's a question for the clinician, so I've noted it for your consultation. I can book you Friday at 3:30 or Saturday morning with Dr. Patel.",
      },
      { from: 'customer', text: 'Friday at 3:30, please.' },
      { from: 'system', text: 'Consultation booked · intake form sent · question flagged for the clinician' },
    ],
  },
  painPoints: {
    title: 'Where the front desk loses time',
    subtitle: 'Phones, messages and patients at the desk all compete for the same few people.',
    items: [
      {
        title: 'Calls during the busiest hours',
        description: 'The phone rings while staff are checking patients in, and callers who reach voicemail often book elsewhere.',
      },
      {
        title: 'No-shows and late cancellations',
        description: 'Slots go empty because a reminder was missed, rescheduling was awkward or nobody was offered the gap.',
      },
      {
        title: 'Enquiries after closing',
        description: 'Questions about treatments and availability arrive in the evening and at weekends, when nobody can reply.',
      },
      {
        title: 'Intake and follow-up by hand',
        description: 'Forms, aftercare messages and rebooking reminders are sent one by one, whenever someone finds the time.',
      },
    ],
  },
  features: {
    title: 'AI solutions for your practice',
    subtitle: 'Each one uses information you approve and connects to the scheduling tools you already use.',
    items: [
      {
        title: 'AI receptionist for calls',
        description:
          'Answers calls in your practice’s name, books and reschedules appointments, and transfers the call whenever a patient needs a person.',
      },
      {
        title: 'Website and WhatsApp assistant',
        description: 'Answers practical questions about services, preparation, opening times and location, and books consultations.',
      },
      {
        title: 'Confirmations and reminders',
        description: 'Automatic confirmations and reminders, with a simple way for patients to confirm, cancel or reschedule.',
      },
      {
        title: 'Waitlist and cancellation fill',
        description: 'When a slot opens up, patients on your waitlist are offered it automatically.',
      },
      {
        title: 'Intake before the visit',
        description: 'New patients receive the right forms ahead of their appointment, and the answers go to your team to review.',
      },
      {
        title: 'Aftercare and rebooking',
        description: 'Aftercare messages written by your clinicians, review requests and timely rebooking reminders, sent on schedule.',
      },
    ],
  },
  workflows: {
    title: 'Example workflows',
    subtitle: 'How the pieces fit together. Every workflow is designed around your practice and approved by you.',
    items: [
      {
        title: 'New patient enquiry',
        trigger: 'Someone asks about a treatment on your website after closing',
        steps: [
          'The assistant answers from your approved service information',
          'It offers open consultation slots from your calendar',
          'The booking is confirmed and intake forms are sent',
          'Your team sees the booking, and any clinical questions, when they start the day',
        ],
      },
      {
        title: 'Cancellation to filled slot',
        trigger: "A patient cancels tomorrow's appointment",
        steps: [
          'The slot is released in your calendar',
          'Patients on the waitlist are offered it by text or email',
          'The first to accept is booked and confirmed',
          'The front desk gets a summary of the change',
        ],
      },
      {
        title: 'After a treatment',
        trigger: 'A patient completes a treatment',
        steps: [
          'Your clinicians’ aftercare instructions are sent the same day',
          'A check-in message follows a few days later',
          'Any reply that sounds like a clinical concern goes straight to your staff',
          'A rebooking reminder is sent when the next session is due',
        ],
      },
    ],
  },
  steps: {
    title: 'How we set it up',
    subtitle: 'Built around your services, your scheduling software and the way your front desk works.',
    items: [
      { title: 'Map the patient journey', description: 'From first enquiry to aftercare: where requests come from and where they get stuck.' },
      {
        title: 'Agree what it may say',
        description: 'Answers, messages and limits written with you. You decide exactly what the assistant can and cannot discuss.',
      },
      {
        title: 'Connect your systems',
        description: 'Phone, website, messaging and your calendar or practice management software, where it offers an integration.',
      },
      { title: 'Launch and refine', description: 'We go live together, review conversations with you and keep improving.' },
    ],
  },
  benefits: {
    title: 'What changes for your team',
    subtitle: 'Practical improvements to the day, without promises of specific numbers.',
    items: [
      { title: 'Fewer missed enquiries', description: 'Calls and messages get a reply even when the desk is busy or the clinic is closed.' },
      { title: 'A calmer front desk', description: 'Routine booking and repeat questions are handled, so staff can focus on the patients in front of them.' },
      { title: 'Consistent communication', description: 'Every patient receives the same clear confirmations, reminders and aftercare messages.' },
      { title: 'Clear hand-offs', description: 'Clinical and sensitive questions always reach your staff, with the context they need.' },
    ],
  },
  faqs: [
    [
      'Will the assistant give medical advice?',
      'No. It answers practical questions from information you approve, such as services, preparation, opening times and location. Questions about symptoms, suitability or treatment are passed to your clinical team, and anyone describing an urgent concern is directed to appropriate care.',
    ],
    [
      'What about HIPAA and patient privacy?',
      "Compliance depends on how the whole system is set up and run, so we don't make blanket claims. If you handle protected health information in the US, we review your requirements in the audit, choose tools that support them (for example, vendors that will sign a Business Associate Agreement) and keep health information out of tools that don't. Please confirm your obligations with your compliance adviser.",
    ],
    [
      'Can it connect to our booking or practice management software?',
      'Many scheduling and practice management systems offer an integration or API. We check your exact software in the free audit and tell you what is possible before any work begins.',
    ],
    [
      'Can patients still speak to a person?',
      'Always. Patients can ask for a person at any time, and the assistant transfers the call or passes the conversation to your team with a summary.',
    ],
    [
      'Does it work for med spas and aesthetic clinics?',
      'Yes. Consultation booking, treatment and package questions, membership enquiries and rebooking reminders are common starting points.',
    ],
    [
      'How long does setup take?',
      'It depends on your channels and software. After the free audit you receive a clear scope and timeline before any work begins.',
    ],
  ],
}

export const coaches: LandingPageContent = {
  path: '/coaches-consultants-ai-automation',
  name: 'AI Automation for Coaches & Consultants',
  industry: 'Coaches and consultants',
  metaTitle: 'AI Automation for Coaches & Consultants',
  description:
    'AI automation for coaches and consultants: lead qualification, discovery call booking, client onboarding and follow-up, in your voice and with your tools.',
  eyebrow: 'AI automation for coaches & consultants',
  h1: 'AI automation for coaches and consultants who would rather coach than chase admin',
  intro:
    'For independent coaches, consultants and small advisory firms in the US and worldwide. We build systems that qualify enquiries, book discovery calls, onboard new clients and keep follow-up going, written in your voice and connected to the tools you already use.',
  example: {
    title: 'Example enquiry',
    channel: 'Website chat · enquiry assistant',
    lines: [
      { from: 'agent', text: 'Hi Sam, thanks for reaching out about leadership coaching! What would you most like help with?' },
      { from: 'customer', text: "I've just become a manager and I'm finding difficult conversations hard." },
      { from: 'agent', text: "That's a great place to start. Would you like a free discovery call with Elena? She has Tuesday or Thursday afternoon open." },
      { from: 'customer', text: 'Thursday works.' },
      { from: 'system', text: 'Discovery call booked · intake questions sent · lead added to the CRM' },
    ],
  },
  painPoints: {
    title: 'Where the week disappears',
    subtitle: 'When you are the business, every admin task comes out of client time or your evenings.',
    items: [
      {
        title: 'Enquiries in every inbox',
        description: 'Messages arrive by email, social DMs, contact forms and referrals, and some get a reply days later.',
      },
      { title: 'Back-and-forth to book a call', description: 'Several emails just to find a time for a discovery call.' },
      {
        title: 'Onboarding by hand',
        description: 'Agreements, invoices, intake questionnaires and welcome emails assembled for every new client.',
      },
      {
        title: 'Follow-up that relies on memory',
        description: 'Prospects who said "not yet" and past clients who might return are easy to lose track of.',
      },
    ],
  },
  features: {
    title: 'AI solutions for coaches and consultants',
    subtitle: 'Small, reliable systems that handle the admin around your client work.',
    items: [
      {
        title: 'Lead capture and qualification',
        description: 'Every enquiry is captured, asked a few qualifying questions and saved to your CRM.',
      },
      {
        title: 'Discovery call booking',
        description: 'Good-fit prospects pick a time from your real calendar, with confirmations and reminders sent for you.',
      },
      {
        title: 'Client onboarding',
        description: 'When a client says yes, the agreement, invoice, intake form and welcome emails go out automatically.',
      },
      {
        title: 'Session prep and notes',
        description: 'A short brief before each session from intake answers and past notes, and action items filed afterwards.',
      },
      {
        title: 'Nurture and follow-up',
        description: 'Helpful, well-timed follow-ups for prospects who are not ready yet and for past clients.',
      },
      {
        title: 'An assistant that knows your offer',
        description: 'Answers common questions about your programmes and process from material you provide, and hands anything personal to you.',
      },
    ],
  },
  workflows: {
    title: 'Example workflows',
    subtitle: 'How it fits together. Each workflow is shaped around your offer and approved by you.',
    items: [
      {
        title: 'From enquiry to discovery call',
        trigger: 'Someone fills in your contact form',
        steps: [
          'They receive a personal reply straight away',
          'A few qualifying questions show whether it is a good fit',
          'Good fits are offered a discovery call from your calendar',
          'You get a short brief before the call',
        ],
      },
      {
        title: 'New client onboarding',
        trigger: 'A proposal is accepted',
        steps: [
          'The agreement is sent for e-signature',
          'The first invoice goes out once it is signed',
          'The intake questionnaire and welcome email follow',
          'The first session is booked and the client folder is set up',
        ],
      },
      {
        title: 'Staying in touch',
        trigger: "A prospect isn't ready yet",
        steps: [
          'They are tagged in your CRM with the reason',
          'Useful follow-ups are sent at the intervals you choose',
          'Any reply comes straight to you',
          'You are reminded when it is a good moment to reach out personally',
        ],
      },
    ],
  },
  steps: {
    title: 'How we set it up',
    subtitle: 'Built around your offer, your client journey and the tools you already pay for.',
    items: [
      { title: 'Map your client journey', description: 'From first enquiry to wrap-up: what you repeat and where things wait on you.' },
      { title: 'Write it in your voice', description: 'Replies, questions and emails written with you and approved before anything goes live.' },
      {
        title: 'Connect your tools',
        description: 'Calendar, CRM, email, payments and e-signature, connected so information moves on its own.',
      },
      { title: 'Launch and refine', description: 'We go live together, review how it runs and adjust as your business changes.' },
    ],
  },
  benefits: {
    title: 'What changes for you',
    subtitle: 'Less admin around the work you are actually paid for, without promises of specific numbers.',
    items: [
      { title: 'More time for clients', description: 'Booking, onboarding and follow-up run in the background instead of in your evenings.' },
      { title: 'A professional first impression', description: 'Every enquiry gets a prompt, personal reply and a simple way to book.' },
      { title: 'Nothing slips', description: 'Prospects and past clients are followed up consistently, not only when you remember.' },
      { title: 'Room to grow', description: 'The admin that comes with each new client is handled by the system, so taking on more stays manageable.' },
    ],
  },
  faqs: [
    [
      'Will it sound like me?',
      'Messages are written with you, in your voice, and you approve them before launch. The assistant is open about being an assistant, and anything personal comes to you.',
    ],
    [
      'Which tools can you connect?',
      'Common calendars, CRMs, email platforms, payment and e-signature tools, as long as they offer an integration or API. We confirm your setup in the free audit.',
    ],
    [
      "I'm a solo coach. Is this too much for me?",
      'Not necessarily. Many solo practices start with one workflow, such as enquiry to discovery call, and add more later.',
    ],
    [
      'Can it handle group programmes and courses?',
      'Yes. Registrations, reminders, onboarding emails and common questions about a programme can all be automated.',
    ],
    [
      'What about client confidentiality?',
      'Client information stays in the tools you choose, the AI only sees what each task needs, and we agree the setup with you before launch.',
    ],
    [
      'How long does setup take?',
      'It depends on your tools and how many workflows you start with. After the free audit you receive a clear scope and timeline.',
    ],
  ],
}

export const agencies: LandingPageContent = {
  path: '/agency-ai-automation',
  name: 'AI Automation for Agencies',
  industry: 'Marketing, creative and digital agencies',
  metaTitle: 'AI Automation for Marketing & Creative Agencies',
  description:
    'AI automation for marketing, creative and digital agencies: client onboarding, report drafts, request routing and new-business follow-up, with your tools.',
  eyebrow: 'AI automation for agencies',
  h1: 'AI automation for agencies that gives your team back the hours lost to reporting and admin',
  intro:
    'For marketing, creative, web and digital agencies in the US and worldwide. We build automations that onboard clients, draft reports, route requests and follow up on new business, so your team spends more of its time on client work.',
  example: {
    title: 'Example client request',
    channel: 'Slack · request assistant',
    lines: [
      { from: 'customer', text: "Can we get the March performance report for Brightway before Friday's call?" },
      { from: 'agent', text: "On it. I've pulled the latest ad and analytics data and drafted the report for Priya to review." },
      { from: 'customer', text: 'Great. Can you add a note on the new landing page?' },
      { from: 'agent', text: 'Added. Priya has it for a final check this afternoon.' },
      { from: 'system', text: 'Report draft created · review task assigned to Priya · client thread updated' },
    ],
  },
  painPoints: {
    title: 'Where agency hours go',
    subtitle: 'The work around the work grows with every client you add.',
    items: [
      { title: 'Reporting eats the month', description: 'The same numbers pulled from several platforms into the same reports, every month.' },
      { title: 'Slow client onboarding', description: 'Access requests, kickoff forms and setup tasks chased by email for each new client.' },
      { title: 'Requests arrive everywhere', description: 'Client asks come in by email, Slack and calls, and some never reach the project tool.' },
      { title: 'New business waits', description: 'When the team is busy delivering, enquiries and proposal follow-ups are the first to slip.' },
    ],
  },
  features: {
    title: 'AI solutions for agencies',
    subtitle: 'Automation for delivery and new business, with a person reviewing anything a client sees.',
    items: [
      {
        title: 'Automated report drafts',
        description: 'Data pulled from ad, analytics and CRM platforms into report drafts that your team reviews before they go out.',
      },
      {
        title: 'Client onboarding workflows',
        description: 'Welcome emails, kickoff forms, access requests and project setup triggered the moment a contract is signed.',
      },
      {
        title: 'Request intake and routing',
        description: 'Client requests from email, forms or Slack summarised and turned into tasks in your project tool.',
      },
      {
        title: 'Lead response and proposals',
        description: 'New enquiries answered and qualified, calls booked, and proposal drafts prepared from your templates.',
      },
      {
        title: 'Internal knowledge assistant',
        description: 'An assistant that knows your processes, brand guidelines and templates, so the team finds answers quickly.',
      },
      {
        title: 'Drafts, briefs and checklists',
        description: 'First drafts and QA checklists prepared by AI, and always reviewed by your team before anything is published.',
      },
    ],
  },
  workflows: {
    title: 'Example workflows',
    subtitle: 'How the automation fits around your team. Each workflow is built to your process and approved by you.',
    items: [
      {
        title: 'Monthly reporting',
        trigger: 'The reporting date arrives',
        steps: [
          'Data is pulled from each connected platform',
          'A draft report is built from your template, with a short written summary',
          'The account manager reviews and edits it',
          'The approved report is sent to the client',
        ],
      },
      {
        title: 'New client kickoff',
        trigger: 'A contract is signed',
        steps: [
          'A welcome email and kickoff form go out',
          'Access requests for each platform are sent and tracked',
          'The project, channels and folders are set up',
          'The kickoff call is booked with the right people',
        ],
      },
      {
        title: 'Client request to task',
        trigger: 'A client emails a change request',
        steps: [
          'The request is summarised and categorised',
          'A task is created in your project tool with the details',
          'The right person is assigned and notified',
          'The client gets a confirmation that it is in hand',
        ],
      },
    ],
  },
  steps: {
    title: 'How we set it up',
    subtitle: 'Built around your services, your stack and how your team delivers.',
    items: [
      { title: 'Map your delivery', description: "Where your team's hours go, from new business to monthly reporting." },
      { title: 'Design the workflows', description: 'Which steps are automated, which need a person, and who approves what.' },
      {
        title: 'Connect your stack',
        description: 'CRM, project management, Slack, ad and analytics platforms, connected through their integrations.',
      },
      { title: 'Launch and refine', description: 'We roll out one workflow at a time, review it with your team and improve it.' },
    ],
  },
  benefits: {
    title: 'What changes for your agency',
    subtitle: 'More of the team’s time on client work, without promises of specific numbers.',
    items: [
      { title: 'More time for strategy and creative', description: 'Repetitive reporting and admin run in the background.' },
      { title: 'A consistent client experience', description: 'Every client gets the same onboarding, updates and response to requests.' },
      { title: 'A smoother start for new clients', description: 'Kickoff steps happen in order, without anyone chasing them by hand.' },
      { title: 'Fewer dropped requests', description: 'Every client request lands in your project tool with an owner.' },
    ],
  },
  faqs: [
    [
      'Do clients ever see unreviewed AI output?',
      'Not unless you choose that. Reports and drafts are prepared automatically and approved by a person on your team before they are sent.',
    ],
    [
      'Which platforms can you pull data from?',
      'Most advertising, analytics and CRM platforms that offer an API. We check the ones you use in the free audit.',
    ],
    [
      'Will it work with our project management tool?',
      'Most project management tools offer integrations or an API. We confirm yours in the free audit before any work begins.',
    ],
    [
      'Can you build AI chatbots or automations for our clients?',
      "Yes, we can discuss building chatbots, voice agents or automations for your clients' projects, and agree how the work is scoped and delivered before it starts.",
    ],
    [
      'How is client data protected?',
      'Each workflow only gets the access it needs, and data stays in the tools you already use wherever possible. We agree the setup with you before launch.',
    ],
    [
      'How long does setup take?',
      'It depends on your stack and which workflows come first. After the free audit you receive a clear scope and timeline.',
    ],
  ],
}

export const ecommerce: LandingPageContent = {
  path: '/ecommerce-ai-automation',
  name: 'E-commerce AI Automation',
  serviceTypes: ['Online store customer support', 'Order tracking', 'Returns automation'],
  industry: 'E-commerce stores and online brands',
  metaTitle: 'E-commerce AI Automation Services for Retailers',
  description:
    'Connect your store and helpdesk with Axonvia. Help shoppers find products, track orders and start returns while your team handles exceptions.',
  cardDescription:
    'AI automation for online stores: AI customer support, order-status answers, returns, abandoned cart follow-up and store operations kept in sync.',
  eyebrow: 'Online retail and direct-to-consumer brands',
  h1: 'E-commerce AI automation services for support and orders',
  intro:
    'A shopper wants to know whether a gift is in stock. Another needs an exchange. We connect your catalogue, order system and helpdesk so customers can get answers on your website, by email or on WhatsApp.',
  example: {
    title: 'Example support chat',
    channel: 'Store chat · support assistant',
    lines: [
      { from: 'customer', text: "Hi, where's my order? It's #48213." },
      { from: 'agent', text: "Thanks! Order #48213 shipped yesterday and is with the carrier. Here's your tracking link." },
      { from: 'customer', text: 'Great. Can I exchange the jacket for a medium?' },
      { from: 'agent', text: "Yes, it's within your exchange window. I've started the exchange and emailed you a return label." },
      { from: 'system', text: 'Exchange created · return label sent · order notes updated' },
    ],
  },
  painPoints: {
    title: 'Where your store loses time',
    subtitle: 'Growing order volume brings more questions and more admin with it.',
    items: [
      { title: 'The same questions all day', description: 'Order status, sizing and returns questions fill the support inbox.' },
      { title: 'Unanswered pre-sale questions', description: 'Shoppers with a question before they buy often leave when nobody replies.' },
      { title: 'Abandoned checkouts', description: 'Interested shoppers leave at checkout and never hear from you again.' },
      { title: 'Manual back-office work', description: 'Orders, stock levels and reports copied between apps by hand.' },
    ],
  },
  features: {
    title: 'AI customer support for online stores',
    subtitle: 'Support and operations automation connected to your store, helpdesk and fulfilment tools.',
    items: [
      {
        title: 'Product and shipping questions',
        description: 'Answers questions about products, shipping, sizing and policies on your site, email and WhatsApp, from your store data.',
      },
      {
        title: 'Order status and tracking',
        description: 'Looks up orders and tracking so customers get an answer without waiting for your team.',
      },
      {
        title: 'Returns and exchanges',
        description: 'Guides customers through your return policy, creates the return and sends the label where your systems allow.',
      },
      {
        title: 'Cart and post-purchase follow-up',
        description: 'Helpful messages to shoppers who left checkout, and post-purchase follow-ups, sent with their consent.',
      },
      {
        title: 'Product guidance',
        description: 'The assistant can narrow the catalogue by budget, size and stock, then link to products that fit the request.',
      },
      {
        title: 'Store operations',
        description: 'Orders, inventory, fulfilment and accounting tools kept in sync, with alerts for low stock or failed payments.',
      },
    ],
  },
  workflows: {
    title: 'Example workflows',
    subtitle: 'How the automation works day to day. Each workflow follows your policies and is approved by you.',
    items: [
      {
        title: '"Where is my order?"',
        trigger: 'A customer asks by chat or email',
        steps: [
          'The assistant verifies the order details',
          'It looks up the latest status from your store and carrier',
          'The customer gets the status and tracking link',
          'Anything unusual, like a lost parcel, goes to your team',
        ],
      },
      {
        title: 'Returns and exchanges',
        trigger: 'A customer wants to return an item',
        steps: [
          'The order is checked against your return policy',
          'Eligible returns are created and a label is sent',
          'Exceptions are passed to your team with the context',
          'The refund or exchange follows your usual process',
        ],
      },
      {
        title: 'Low stock alert',
        trigger: 'A product runs low',
        steps: [
          'Stock levels are checked across your sales channels',
          'Your team gets an alert with recent sales',
          'A purchase order draft is prepared for approval',
          'The product page is updated if it sells out',
        ],
      },
    ],
  },
  steps: {
    title: 'How we set it up',
    subtitle: 'Built around your store platform, your policies and your brand voice.',
    items: [
      { title: 'Map support and operations', description: 'The questions you answer most and the tasks your team repeats.' },
      {
        title: 'Teach it your store',
        description: 'Products, policies and tone of voice, with clear limits on what it can do without a person.',
      },
      {
        title: 'Connect your platforms',
        description: 'Store platform, helpdesk, email, shipping and inventory tools, connected through their integrations.',
      },
      { title: 'Launch and refine', description: 'We go live together, review conversations and improve answers as your catalogue changes.' },
    ],
  },
  benefits: {
    title: 'What changes for your store',
    subtitle: 'Customers can check routine details themselves while your team reviews exceptions.',
    items: [
      { title: 'Faster answers for shoppers', description: 'Common questions are answered straight away, before and after purchase.' },
      { title: 'A lighter support inbox', description: 'Your team handles the conversations that genuinely need a person.' },
      { title: 'Follow-up that always happens', description: 'Abandoned checkouts and post-purchase messages go out consistently.' },
      { title: 'Operations in sync', description: 'Orders, stock and reporting stay up to date across your tools.' },
    ],
  },
  faqs: [
    [
      'What if a customer asks about an order that appears lost?',
      'After verifying the order, the assistant checks the latest carrier update. If tracking has stalled beyond your delivery window, it can open a helpdesk ticket with the order number and tracking history for review.',
    ],
    [
      'Which e-commerce platforms can you work with?',
      'Platforms that offer an API, such as Shopify and WooCommerce, and custom stores. We confirm what is possible with your setup in the free audit.',
    ],
    [
      'Can the assistant issue refunds?',
      'Only if you want it to, and within the limits you set. Many stores prefer the assistant to prepare refunds for a person to approve.',
    ],
    [
      'Will it make things up about our products?',
      "It answers from your catalogue and policies, and is set up to say when it doesn't know and hand over to your team rather than guess.",
    ],
    [
      'Which channels can it work on?',
      'Website chat, email and WhatsApp are common starting points. Other channels depend on what each platform allows; we confirm options in the audit.',
    ],
    [
      'Is customer data safe?',
      'The assistant only accesses what it needs for each request, such as an order status, and data stays in your store and helpdesk wherever possible.',
    ],
    [
      'How long does setup take?',
      'It depends on your platforms and how much you automate first. After the free audit you receive a clear scope and timeline.',
    ],
  ],
}

export const homeServices: LandingPageContent = {
  path: '/home-services-ai-automation',
  name: 'Home Services AI Automation',
  industry: 'Home service businesses',
  metaTitle: 'AI Automation for Home Service Businesses',
  description:
    'AI automation for home service businesses: calls answered, jobs booked, quotes followed up and reviews requested, for plumbing, HVAC, cleaning and more.',
  eyebrow: 'AI automation for home services',
  h1: 'Home services AI automation that answers calls, books jobs and follows up on quotes',
  intro:
    'For plumbers, HVAC and electrical contractors, cleaners, landscapers and other home service businesses in the US and worldwide. We build AI receptionists and automations that answer calls and messages while you are on the job, book work into your schedule and follow up on open quotes.',
  example: {
    title: 'Example call',
    channel: 'Inbound call · AI receptionist',
    lines: [
      { from: 'agent', text: 'Thanks for calling Ridgeline Plumbing, this is the virtual assistant. How can I help?' },
      { from: 'customer', text: 'My water heater is leaking. Can someone come out today?' },
      { from: 'agent', text: "I'm sorry to hear that. What's the address, so I can check it's in our service area?" },
      { from: 'customer', text: '14 Birch Lane, Westfield.' },
      { from: 'agent', text: "You're in our area. I've marked this as urgent, and Mike, our on-call technician, will call you back shortly." },
      { from: 'system', text: 'Urgent job created · on-call technician alerted · call summary saved' },
    ],
  },
  painPoints: {
    title: 'Where jobs slip away',
    subtitle: 'When the whole team is out on jobs, the office work waits.',
    items: [
      {
        title: 'Missed calls on the job',
        description: 'With everyone on a ladder or under a sink, the phone goes to voicemail and the customer calls the next company.',
      },
      { title: 'Quotes that go quiet', description: 'Estimates go out, but nobody has time to follow up on them.' },
      { title: 'Scheduling by phone tag', description: 'Booking, confirming and rescheduling jobs takes rounds of calls and texts.' },
      {
        title: 'Reviews and repeat work left to chance',
        description: 'Customers are rarely asked for a review or reminded when their next service is due.',
      },
    ],
  },
  features: {
    title: 'AI solutions for home service businesses',
    subtitle: 'Built around your service area, your job types and the software you schedule with.',
    items: [
      {
        title: 'AI receptionist',
        description: 'Answers calls, checks the service area, collects job details, books visits and routes urgent jobs to whoever is on call.',
      },
      {
        title: 'Website and text booking',
        description: 'Customers can request a job by chat or text at any time, with details and photos collected up front.',
      },
      { title: 'Quote follow-up', description: 'Friendly follow-ups on open estimates, so customers who are still deciding hear from you.' },
      {
        title: 'Job confirmations and updates',
        description: 'Confirmations, day-before reminders and on-the-way messages sent automatically.',
      },
      { title: 'Review requests', description: 'A review request sent to every customer after a job is marked complete.' },
      { title: 'Maintenance reminders', description: 'Seasonal service and maintenance reminders, so customers come back to you.' },
    ],
  },
  workflows: {
    title: 'Example workflows',
    subtitle: 'How it runs while you are on the job. Every workflow follows rules you set and approve.',
    items: [
      {
        title: 'Urgent call after hours',
        trigger: 'A customer calls about a burst pipe at night',
        steps: [
          'The AI receptionist collects the address and the problem',
          'It checks the address is in your service area',
          'The on-call technician is alerted with the details',
          'The customer is told what happens next',
        ],
      },
      {
        title: 'From estimate to booked job',
        trigger: 'An estimate is sent',
        steps: [
          'A follow-up goes out if there is no reply',
          'Questions are answered or passed to you',
          'When the customer accepts, the job is booked into your schedule',
          'A confirmation and a reminder are sent before the visit',
        ],
      },
      {
        title: 'After the job',
        trigger: 'A job is marked complete',
        steps: [
          'The invoice and a thank-you message are sent',
          'A review request follows',
          'The customer is added to the right maintenance reminder list',
          'Everything is logged in your CRM or field service software',
        ],
      },
    ],
  },
  steps: {
    title: 'How we set it up',
    subtitle: 'Built around your trade, your service area and how your team schedules work.',
    items: [
      { title: 'Map your calls and jobs', description: 'What customers call about, which jobs are urgent and how work gets scheduled.' },
      {
        title: 'Set the rules',
        description: 'Service areas, job types, urgent situations and who to call, agreed with you and approved before launch.',
      },
      {
        title: 'Connect your tools',
        description: 'Phone, calendar, CRM or field service software, connected where they offer an integration.',
      },
      { title: 'Launch and refine', description: 'We go live together, review calls and messages with you and keep improving.' },
    ],
  },
  benefits: {
    title: 'What changes for your business',
    subtitle: 'Less office work and fewer lost jobs, without promises of specific numbers.',
    items: [
      { title: 'Calls answered while you work', description: 'Customers reach someone even when the whole team is on site.' },
      { title: 'Follow-up that never depends on memory', description: 'Every open quote and finished job gets the right next message.' },
      { title: 'Less time scheduling', description: 'Bookings, confirmations and reminders happen without rounds of phone calls.' },
      { title: 'Customers kept informed', description: 'Clear confirmations and updates from booking to the finished job.' },
    ],
  },
  faqs: [
    [
      'Can it tell an emergency from a routine job?',
      'Yes, based on the rules you set. Urgent situations such as a leak or no heat are flagged and routed to your on-call team. For anything dangerous, such as a gas smell, callers are told to contact the emergency services first.',
    ],
    [
      'Does it work with my field service software?',
      'Many field service and scheduling tools offer integrations or an API. We check yours in the free audit before any work begins.',
    ],
    [
      'Can it give prices over the phone?',
      'Only the information you approve, such as a call-out fee or a typical range for standard jobs. Everything else is quoted by your team.',
    ],
    [
      'Will callers know they are speaking to an AI?',
      'We recommend the agent says so at the start of the call, and in some places disclosure is required. You choose the greeting, and we set it up transparently.',
    ],
    [
      'Can it send text messages?',
      'Yes, where customers have given consent. We design messaging around rules such as the TCPA in the US; please confirm the specifics with your legal adviser.',
    ],
    [
      'How long does setup take?',
      'It depends on your phone setup and software. After the free audit you receive a clear scope and timeline before any work begins.',
    ],
  ],
}
