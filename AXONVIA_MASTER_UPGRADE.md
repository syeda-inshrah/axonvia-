# Axonvia — Master website upgrade

## Execution contract
Implement this plan in the existing repository, not a new website. Inspect the framework, routes, components, styles, assets, package scripts, integrations and git status first. Record baseline build/test results and existing defects. Preserve user changes; never reset, overwrite secrets, expose credentials, change production data or deploy without approval. Use existing dependencies where practical; ask before paid services or major dependency/framework changes. Work phase by phase, updating the checkboxes and progress log in this file after verification. Do not stop at recommendations. If blocked, record the exact blocker and continue independent tasks. Do not mark untested work complete.

## Phase 1 — Six audit fixes (Floto report, 13 Dec 2026)
- [ ] In “One request, handled end to end”, keep the left mockup sticky on desktop throughout steps 01–06. Check ancestor overflow, sticky offsets, container height and header clearance. Sync active step with mockup if supported; release at section end. On mobile use a compact stacked layout without blank space or forced scrolling.
- [ ] In “Built for growing service businesses”, standardize industry pill styling. Inspect real routes: genuine links have consistent arrows, focus and hover; non-links are clearly informational. Never create dead links or remove the working Real Estate route.
- [ ] Change “We don’t sell hype” heading to the primary sans-serif display family used elsewhere.
- [ ] Standardize header and hero CTA to “Book a Free Automation Audit”; preserve actual booking destination and mobile fit.
- [ ] In Custom AI-Powered Software replace “Web apps with AI built in” with “Customer portals and self-service tools”.
- [ ] Replace “AI added to the tools you already use” with “Custom logic tailored to your exact workflows”.

## Phase 2 — Premium visual system
- [ ] Establish reusable tokens: deep teal #084F55, soft mint #B8DFD8, off-white #F2F7F6, dark ink #071A1C, white. Replace inconsistent blue/purple decorative gradients selectively; preserve semantic status colors and contrast.
- [ ] Preserve original Axonvia logo. Use existing suitable sans-serif or Manrope/Plus Jakarta Sans if available with appropriate licensing; avoid unnecessary font downloads. Establish consistent type scale, spacing, container widths, card radius, focus states and buttons.
- [ ] Use restrained editorial layouts, real interface visuals, generous whitespace, subtle borders. No generic robots, excessive glow, fake metrics or copied brand assets. Inspiration: Linear simplicity, Stripe motion, n8n workflow clarity; original execution only.
- [ ] Hero: dark ink background, headline “Intelligence in motion.”, supporting copy “We build intelligent systems that simplify work and accelerate business growth.”, primary audit CTA, secondary “Explore our demos” only if destination works. Retain useful existing navigation and content.

## Phase 3 — Signature scroll animation
- [ ] Build “Liquid Intelligence”: an original transparent sculptural sphere/vessel with teal liquid rising as the visitor scrolls through the hero. This is inspired by cold-brew glass-fill websites, not a literal coffee glass or full-page overlay. Exact reference URL was not supplied.
- [ ] Use an efficient SVG/CSS masked liquid surface with subtle wave and glass highlights, or existing lightweight animation tooling. Prefer this over adding a heavy 3D engine. Keep the hero text and CTA outside the liquid mask and always readable.
- [ ] Map local hero scroll progress 0–1 to fill height (roughly 10% to 95%); smooth and reversible, no scroll hijacking, no artificial long blank scroll track. Use requestAnimationFrame or existing scroll-motion utilities, clean up listeners and avoid layout thrashing. Pause offscreen work. No autoplay video dependency.
- [ ] On small screens simplify the visual and keep CTA above fold where practical. Respect prefers-reduced-motion with a static attractive fill; provide static fallback if JS fails. Decorative visual is aria-hidden. Verify touch scrolling, reverse scrolling, resize, and no horizontal overflow.
- [ ] Walkthrough: animate request → AI processing → action → result across existing six steps, with active step, restrained transitions and accessible readable content even without JS. Do not imply real execution unless connected to a real demo.

## Phase 4 — Homepage and Axonvia Labs
- [ ] Organize homepage: hero; services; interactive walkthrough; Axonvia Labs; industries; process (Discover, Design, Build, Support); about/FAQ; contact/footer. Reuse existing sections and preserve useful copy, links and SEO. Avoid duplicating sections.
- [ ] Services: AI agents/chatbots, workflow automation, custom software, API/CRM integrations; clarify deliverables and maintenance. Add dedicated service routes using existing routing conventions where useful.
- [ ] Labs: inspect existing lead capture demo and integrate a working link if available. If not available, implement a clearly labelled sandbox demonstration with synthetic data and visible request/qualification/result states. No real personal data, fake client outcomes or claims of live integration. Keep demo failures visible and recoverable. Do not expose private keys or endpoints. Clearly distinguish prototype from production.
- [ ] Industry pages/cards: real estate, e-commerce, clinics/med spas, agencies, coaches/consultants, home services. Build useful pages only where content and navigation can be completed; otherwise keep informational cards. No fabricated case studies or regulated-sector compliance claims.
- [ ] Add concise events/collaborations invitation and contact path; no invented past partnerships. Keep About and FAQ accessible, with real information only.

## Phase 5 — Conversion and functionality
- [ ] Verify all navigation, buttons, forms, chatbot, booking and existing integrations. Preserve working behavior. Use existing booking/contact system; if credentials or external services are missing, document blocker instead of pretending success.
- [ ] Forms: accessible labels, validation, loading/success/error states, server-side validation where applicable, spam protection appropriate to stack, no sensitive data in logs. Never send real test leads without approval.
- [ ] Add clear footer with real contact details and existing social links. Privacy/terms: preserve existing policies; if absent draft clearly marked review-needed content based on actual data handling, do not invent legal details or publish unapproved policies.
- [ ] Analytics: inspect existing setup; preserve consent and privacy behavior. If absent, propose privacy-aware integration and document required configuration; no paid account creation or tracking without approval.

## Phase 6 — SEO, accessibility, performance and QA
- [ ] Verify titles, descriptions, canonical URLs, social metadata, sitemap/robots and appropriate structured data using actual business facts. Preserve existing indexed routes or document redirects.
- [ ] Test widths 360, 390, 768, 1024, 1440 px; keyboard navigation, focus visibility, contrast (WCAG AA target), reduced motion, heading order, image alt text and form labels. Test Chrome and other available browsers; record unavailable tests.
- [ ] Optimize images, lazy-load below-fold media, avoid layout shifts, excessive JS and continuous offscreen animations. Compare baseline and final Lighthouse if available; target LCP <=2.5s, CLS <=0.1 and INP <=200ms where measurable, not guaranteed. Record actual measurements and environment; do not fabricate scores.
- [ ] Run available lint, typecheck, tests and production build using repository scripts. Inspect console/network errors and all key routes. Fix regressions. Capture desktop/mobile screenshots or provide exact local preview instructions if browser unavailable.

## Phase 7 — Handoff (no deployment)
- [ ] Summarize changed files, completed tasks, tests with actual results, unresolved blockers, configuration requirements and rollback approach. Provide local run/build commands based on package scripts. Show git diff summary. Wait for founder approval before deployment, pushing or changing production settings.

## Progress log (maintain during execution)
| Phase | Status | Evidence / files / blockers |
|---|---|---|
| 1 | Pending | |
| 2 | Pending | |
| 3 | Pending | |
| 4 | Pending | |
| 5 | Pending | |
| 6 | Pending | |
| 7 | Pending | |

## Resume protocol
Read this file and current git diff; verify completed tasks still work. Continue unchecked tasks in order, without repeating verified work. Update this file before session ends. Keep unrelated user edits intact.
