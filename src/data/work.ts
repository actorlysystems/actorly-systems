export type WorkCategory =
  | 'All'
  | 'Web & E-commerce'
  | 'AI & Automation'
  | 'Custom Software'
  | 'Mobile';

export interface ConceptProject {
  slug: string;
  tag: string;
  category: Exclude<WorkCategory, 'All'>;
  title: string;
  shortTitle: string;
  summary: string;
  blueprintCode: string;
  accentColor: string;
  featuredOnHome: boolean;
  challenge: string;
  proposedSolution: string;
  implementationArchitecture: string[];
  technologies: string[];
  disclaimer: string;
  relatedSlugs: string[];
}

export const WORK_CATEGORIES: WorkCategory[] = [
  'All',
  'Web & E-commerce',
  'AI & Automation',
  'Custom Software',
  'Mobile',
];

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    slug: 'meridian-commerce-platform',
    tag: 'E-commerce & Web · Concept Project',
    category: 'Web & E-commerce',
    title: 'Meridian Specialty Goods — Headless Storefront Concept',
    shortTitle: 'Meridian Specialty Goods',
    summary:
      'A fast, mobile-first headless storefront architecture designed to unify product discovery, variant filtering, and automated GST/invoice webhooks.',
    blueprintCode: 'CONCEPT // MERIDIAN-ECM',
    accentColor: '#5B8F88',
    featuredOnHome: true,
    challenge:
      'Specialty retail brands often lose mobile shoppers to slow, monolithic storefront templates while spending hours manually reconciling GST invoices and courier dispatches across disconnected tools.',
    proposedSolution:
      'We engineered a concept headless commerce architecture pairing sub-second client-side variant filtering and slide-out cart state with automated post-payment webhook pipelines for GST invoice generation and fulfillment routing.',
    implementationArchitecture: [
      'Edge-cached product catalog pages with instant faceted filtering across size, origin, and roast/grade variants',
      'Optimistic slide-out cart drawer with shipping estimator and zero-reload quantity updates',
      'Signed payment webhook receiver generating compliant GST tax invoice PDFs and pushing tracking triggers',
      'Semantic schema markup (Product, Offer, BreadcrumbList) for clean search engine indexing',
    ],
    technologies: ['Next.js App Router', 'Headless Storefront API', 'Webhook Invoice Pipeline', 'Tailwind CSS', 'JSON-LD Schema'],
    disclaimer:
      'Concept Blueprint: Meridian Specialty Goods is an internal Actorly Systems engineering prototype built to demonstrate headless storefront architecture. No fabricated client revenue or deployment metrics are claimed.',
    relatedSlugs: ['kestrel-support-copilot', 'verve-logistics-portal'],
  },
  {
    slug: 'kestrel-support-copilot',
    tag: 'AI & Automation · Concept Project',
    category: 'AI & Automation',
    title: 'Kestrel Support Copilot — AI Knowledge & Triage Concept',
    shortTitle: 'Kestrel Support Copilot',
    summary:
      'A retrieval-grounded customer support assistant and ticket-triage interface built to demonstrate safe AI integration with human escalation.',
    blueprintCode: 'CONCEPT // KESTREL-AI',
    accentColor: '#38BDF8',
    featuredOnHome: true,
    challenge:
      'Customer operations teams face high volumes of repetitive order-status, policy, and SOP questions, yet off-the-shelf chatbots frequently hallucinate answers or trap frustrated users in dead-end loops.',
    proposedSolution:
      'Kestrel demonstrates a retrieval-grounded AI copilot architecture that restricts answers strictly to verified knowledge snippets, extracts structured order/account entities, and escalates low-confidence threads cleanly to human agents.',
    implementationArchitecture: [
      'Document ingestion and chunk-indexing pipeline over approved policy, SOP, and FAQ markdown sources',
      'Strict citation-first response framing with confidence threshold gating',
      'Automated intent classification (Order Tracking, Return Request, Billing/GST, Technical Escalation)',
      'Structured handoff payload preserving conversation summary for human support operators',
    ],
    technologies: ['RAG Vector Retrieval', 'OpenAI / Anthropic API Pattern', 'Intent Triage Router', 'Human Handoff Queue'],
    disclaimer:
      'Concept Blueprint: Kestrel Support Copilot is an internal Actorly Systems architectural prototype demonstrating grounded AI workflows. Live chat widgets on this site run deterministic local simulations.',
    relatedSlugs: ['meridian-commerce-platform', 'verve-logistics-portal'],
  },
  {
    slug: 'verve-logistics-portal',
    tag: 'Custom Software · Concept Project',
    category: 'Custom Software',
    title: 'Verve Dispatch Portal — Operations & Fleet Concept',
    shortTitle: 'Verve Dispatch Portal',
    summary:
      'An internal dispatch, job-scheduling, and proof-of-delivery portal concept designed to replace multi-tab operations spreadsheets.',
    blueprintCode: 'CONCEPT // VERVE-OPS',
    accentColor: '#818CF8',
    featuredOnHome: true,
    challenge:
      'Regional logistics and field-service coordinators frequently juggle fragile multi-tab spreadsheets, WhatsApp photo threads, and manual phone check-ins—leading to scheduling conflicts and delayed billing.',
    proposedSolution:
      'Verve outlines a unified web operations portal giving dispatchers live route assignment, conflict warnings, role-scoped views, and instant digital proof-of-delivery capture.',
    implementationArchitecture: [
      'Role-based dispatch board grouping unassigned jobs, active routes, and exception alerts',
      'Normalized relational data model tracking vehicles, drivers, time windows, and customer SLAs',
      'Mobile-friendly field update endpoint accepting timestamped photo & signature proof-of-delivery',
      'Automated invoice-ready job completion export and webhook notifications',
    ],
    technologies: ['TypeScript', 'PostgreSQL Schema Design', 'Role-Based Access Control', 'REST API & Webhooks'],
    disclaimer:
      'Concept Blueprint: Verve Dispatch Portal is an internal Actorly Systems prototype illustrating custom operational software architecture. No fabricated fleet size or client ROI metrics are claimed.',
    relatedSlugs: ['solis-health-booking', 'kestrel-support-copilot'],
  },
  {
    slug: 'solis-health-booking',
    tag: 'Mobile & Web · Concept Project',
    category: 'Mobile',
    title: 'Solis Clinic — Patient Scheduling & Mobile Companion Concept',
    shortTitle: 'Solis Clinic',
    summary:
      'A cross-platform clinic appointment scheduling interface and patient companion concept designed for clear time-slot booking and automated reminders.',
    blueprintCode: 'CONCEPT // SOLIS-MOB',
    accentColor: '#7AA9A3',
    featuredOnHome: false,
    challenge:
      'Outpatient clinics often rely on manual phone bookings that create front-desk bottlenecks, missed appointment reminders, and fragmented patient intake records.',
    proposedSolution:
      'Solis demonstrates an accessible mobile companion paired with a clinic schedule API—allowing patients to browse practitioner availability, book slots, complete pre-visit intake, and receive timely WhatsApp/push reminders.',
    implementationArchitecture: [
      'Calendar slot availability engine handling practitioner buffers, holidays, and multi-location rules',
      'Cross-platform mobile UI with large touch targets, clear appointment timelines, and visit checklists',
      'Automated reminder scheduler reducing no-shows via WhatsApp and push notifications',
      'Privacy-conscious intake form validation and encrypted API transport',
    ],
    technologies: ['React Native Pattern', 'Appointment Slot Engine', 'Automated Reminder Queue', 'Accessible UI'],
    disclaimer:
      'Concept Blueprint: Solis Clinic is an internal Actorly Systems prototype demonstrating mobile scheduling architecture rather than a live clinical deployment.',
    relatedSlugs: ['verve-logistics-portal', 'meridian-commerce-platform'],
  },
];

export function getConceptBySlug(slug: string): ConceptProject | undefined {
  return CONCEPT_PROJECTS.find((p) => p.slug === slug);
}
