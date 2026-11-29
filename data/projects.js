/**
 * Actorly Systems — Configurable Portfolio & Concept Case Studies
 * Note: Projects marked status: 'concept' are internal architectural prototypes
 * and concept case studies, clearly labelled as Concept Projects.
 */
export const PROJECTS = [
  {
    slug: 'meridian-commerce-platform',
    title: 'Meridian Specialty Goods — Headless Storefront Concept',
    category: 'ecommerce,web',
    categoryLabel: 'E-commerce & Web',
    status: 'concept',
    statusLabel: 'Concept Project',
    summary: 'A fast, mobile-first headless storefront architecture designed to unify product discovery, variant filtering, and automated GST/invoice webhooks.',
    overview: 'Meridian is an architectural concept demonstrating how a mid-sized specialty retail brand can replace a sluggish multi-plugin storefront with a clean, static-first catalog and streamlined checkout pipeline.',
    challenge: 'Traditional theme-based storefronts often suffer from slow mobile rendering, heavy third-party scripts, and manual inventory reconciliation between warehouse sheets and online orders.',
    solution: 'We designed a decoupled storefront layout with pre-rendered category pages, instant client-side variant filtering, and a clean webhook bridge for order notifications and accounting sync.',
    implementation: [
      'Semantic HTML5 & utility-backed CSS architecture for sub-second initial paint.',
      'Accessible keyboard-navigable filter drawer and product variant selector.',
      'Structured JSON-LD Product & Breadcrumb schema for search engines.',
      'Simulated webhook payload structure for payment and courier status updates.'
    ],
    technologies: ['HTML5', 'CSS3', 'Tailwind CSS', 'ES6+ JavaScript', 'Webhook Architecture'],
    resultsNote: 'Concept architecture prototype — no live client metrics claimed.'
  },
  {
    slug: 'kestrel-support-copilot',
    title: 'Kestrel Support Copilot — AI Knowledge & Triage Concept',
    category: 'ai,automation',
    categoryLabel: 'AI & Automation',
    status: 'concept',
    statusLabel: 'Concept Project',
    summary: 'A retrieval-grounded customer support assistant and ticket-triage interface built to demonstrate safe AI integration with human escalation.',
    overview: 'Kestrel illustrates Actorly Systems’ approach to practical AI: connecting a clean conversational interface to verified policy documents, order-status lookups, and structured human handoff.',
    challenge: 'Support teams spend significant time answering repetitive order, return, and billing questions while complex cases wait in the same unstructured queue.',
    solution: 'A two-stage triage flow: deterministic retrieval from approved documentation for common policy queries, paired with structured intake fields before escalating edge cases to human agents.',
    implementation: [
      'Clean dark-surface conversational UI with clear "Simulated Demo" indicators.',
      'Document-source attribution pattern for verifiable answers.',
      'Structured lead/ticket JSON output for clean CRM or helpdesk routing.',
      'Strict fallback and escalation rules when confidence is low.'
    ],
    technologies: ['OpenAI API Pattern', 'RAG Architecture', 'ES6+ JavaScript', 'REST Webhooks'],
    resultsNote: 'Concept architecture prototype — interactive simulation available on the AI Solutions page.'
  },
  {
    slug: 'verve-logistics-portal',
    title: 'Verve Dispatch Portal — Operations & Fleet Concept',
    category: 'software,automation',
    categoryLabel: 'Custom Software',
    status: 'concept',
    statusLabel: 'Concept Project',
    summary: 'An internal dispatch, job-scheduling, and proof-of-delivery portal concept designed to replace multi-tab operations spreadsheets.',
    overview: 'Verve demonstrates how regional logistics and equipment-rental businesses can centralize job assignments, vehicle availability, and client status updates in one role-based web portal.',
    challenge: 'Coordinating daily dispatches via phone calls and shared spreadsheets leads to double-bookings, missed maintenance windows, and slow client updates.',
    solution: 'A clean, high-contrast operational dashboard separating dispatcher scheduling, driver status updates, and automated client dispatch notifications.',
    implementation: [
      'High-legibility tabular layouts designed for desktop dispatchers and mobile field staff.',
      'Clear status state machine (Scheduled → Dispatched → On Site → Completed).',
      'Automated PDF/email job-sheet summary workflow pattern.',
      'Role-based view separation for dispatchers, operators, and finance.'
    ],
    technologies: ['UI/UX Architecture', 'HTML5 / CSS3', 'REST API Design', 'Automated Workflows'],
    resultsNote: 'Concept architecture prototype — no live client metrics claimed.'
  },
  {
    slug: 'solis-health-booking',
    title: 'Solis Clinic — Patient Scheduling & Mobile Companion Concept',
    category: 'mobile,web',
    categoryLabel: 'Mobile & Web',
    status: 'concept',
    statusLabel: 'Concept Project',
    summary: 'A calm, accessible appointment booking and pre-visit intake experience for multi-specialty clinics.',
    overview: 'Solis explores how healthcare and wellness clinics can reduce front-desk phone volume through an accessible web and mobile appointment experience.',
    challenge: 'Patients often abandon clunky booking forms on mobile phones, while clinic staff spend hours confirming slots and collecting intake forms manually.',
    solution: 'A three-step mobile-first scheduling flow with clear practitioner availability, automated appointment reminders, and accessible typography for all age groups.',
    implementation: [
      'WCAG 2.2 AA contrast and large touch targets across mobile viewports.',
      'Step-by-step slot selection without overwhelming calendar grids.',
      'Clear pre-visit checklist and automated confirmation flow.',
      'Reduced-motion safe transitions throughout.'
    ],
    technologies: ['Mobile UI/UX', 'Cross-Platform App Architecture', 'Accessible Forms', 'Calendar APIs'],
    resultsNote: 'Concept architecture prototype — no live client metrics claimed.'
  }
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}
