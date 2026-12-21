export interface SolutionDivision {
  slug: string;
  num: string;
  title: string;
  shortDesc: string;
  heroSubtitle: string;
  overview: string;
  blueprintCode: string;
  keyOutcomes: string[];
  serviceSlugs: string[];
}

export const SOLUTION_DIVISIONS: SolutionDivision[] = [
  {
    slug: 'digital-experiences',
    num: '01',
    title: 'Digital Experiences',
    shortDesc:
      'Custom websites, high-converting storefronts, and product interfaces engineered for clarity and speed.',
    heroSubtitle:
      'Responsive websites, headless e-commerce platforms, and UI/UX design systems crafted for speed, accessibility, and lasting brand credibility.',
    overview:
      'Your digital presence is often the first engineering system a prospective customer interacts with. We design and build bespoke web properties and storefronts with semantic markup, deliberate typography, and conversion-focused architecture rather than bloated off-the-shelf templates.',
    blueprintCode: 'EXP-WEB // 01',
    keyOutcomes: [
      'Sub-second perceived loads and strong Core Web Vitals across mobile and desktop',
      'Cohesive component design systems with clear information hierarchy',
      'E-commerce checkout flows integrated with tax, shipping, and inventory webhooks',
      'WCAG-conscious accessibility and clean technical SEO foundations',
    ],
    serviceSlugs: ['web-development', 'ecommerce-development', 'ui-ux-design'],
  },
  {
    slug: 'ai-intelligent-solutions',
    num: '02',
    title: 'AI & Intelligent Solutions',
    shortDesc:
      'Practical AI integrations, knowledge assistants, and support workflows built on reliable platforms.',
    heroSubtitle:
      'Retrieval-grounded knowledge assistants, WhatsApp & web support copilots, and structured document triage powered by leading AI APIs.',
    overview:
      'We focus on practical AI that earns its keep in daily business operations. Every assistant and automation workflow is designed around strict context boundaries, source grounding, deterministic fallbacks, and seamless human escalation—never speculative hype.',
    blueprintCode: 'AI-CORE // 02',
    keyOutcomes: [
      'Website and WhatsApp Business customer assistants grounded in verified documentation',
      'Internal RAG knowledge search over company SOPs, policies, and product catalogs',
      'Automated lead qualification and ticket classification before human handoff',
      'Transparent API boundaries with cost, latency, and guardrail controls',
    ],
    serviceSlugs: ['ai-solutions'],
  },
  {
    slug: 'business-systems-automation',
    num: '03',
    title: 'Business Systems & Automation',
    shortDesc:
      'Internal tools, custom operational software, and workflow automation that eliminate manual handoffs.',
    heroSubtitle:
      'Tailored operational portals, CRM/ERP connectors, and event-driven workflow automation built around how your team actually operates.',
    overview:
      'When teams outgrow multi-tab spreadsheets and disconnected SaaS subscriptions, custom operational software and reliable webhook pipelines restore clarity. We architect internal dashboards, approval engines, and cross-system syncs tailored to your exact workflows.',
    blueprintCode: 'SYS-AUTO // 03',
    keyOutcomes: [
      'Unified internal portals replacing error-prone manual spreadsheet tracking',
      'Automated invoice, notification, and status-sync pipelines via webhooks and queues',
      'Role-based access control and audit-friendly operational logs',
      'Modular architecture built for long-term team ownership',
    ],
    serviceSlugs: ['business-automation', 'custom-software'],
  },
  {
    slug: 'mobile-applications',
    num: '04',
    title: 'Mobile & Application Development',
    shortDesc:
      'iOS, Android, and cross-platform applications designed for dependable everyday use.',
    heroSubtitle:
      'Customer-facing companion apps and field-operations mobile tools built for smooth offline resilience and native ergonomics.',
    overview:
      'Whether equipping field dispatch teams or launching a customer loyalty and scheduling app, mobile software must feel effortless on everyday hardware. We build cross-platform and native mobile applications connected cleanly to your backend APIs.',
    blueprintCode: 'MOB-APP // 04',
    keyOutcomes: [
      'Consistent iOS and Android experiences from maintainable shared codebases',
      'Reliable push notifications, booking flows, and real-time status updates',
      'Offline-tolerant data capture for field and logistics workflows',
      'End-to-end App Store and Google Play release preparation',
    ],
    serviceSlugs: ['mobile-app-development'],
  },
  {
    slug: 'cloud-digital-infrastructure',
    num: '05',
    title: 'Cloud & Digital Infrastructure',
    shortDesc:
      'Server architecture, hosting, business email, API integrations, and security hardening.',
    heroSubtitle:
      'Dependable cloud servers, authenticated domain & business email configuration, resilient API bridges, and practical cybersecurity.',
    overview:
      'Great software depends on solid foundations. We provision cloud environments, configure DNS with SPF/DKIM/DMARC deliverability hygiene, connect third-party APIs reliably, and harden public surfaces against common operational threats.',
    blueprintCode: 'INFRA-CLD // 05',
    keyOutcomes: [
      'Right-sized cloud hosting, TLS termination, automated backups, and monitoring',
      'Authenticated Google Workspace / Microsoft 365 business email & DNS hygiene',
      'Fault-tolerant REST/GraphQL API integrations with retry and logging patterns',
      'Practical security audits, header hardening, and least-privilege access',
    ],
    serviceSlugs: [
      'cloud-server-solutions',
      'domain-hosting-business-email',
      'api-integrations',
      'cybersecurity',
    ],
  },
  {
    slug: 'growth-digital-care',
    num: '06',
    title: 'Growth & Digital Care',
    shortDesc:
      'Ongoing maintenance, technical SEO, brand design, digital campaigns, and technology consulting.',
    heroSubtitle:
      'Structured post-launch stewardship, search performance engineering, visual brand systems, and unbiased technology advisory.',
    overview:
      'Launching a platform is only the beginning. Our Growth & Digital Care division keeps your stack updated, fast, discoverable, and visually cohesive while advising leadership on smart technical investments as your business scales.',
    blueprintCode: 'CARE-GRW // 06',
    keyOutcomes: [
      'Predictable maintenance retainers covering updates, uptime checks, and incremental features',
      'Technical SEO, structured schema, canonical hygiene, and page-speed tuning',
      'Cohesive brand identity guidelines, marketing collateral, and campaign landing pages',
      'Vendor-neutral architecture reviews and digital transformation roadmaps',
    ],
    serviceSlugs: [
      'website-maintenance',
      'seo-optimization',
      'branding-graphic-design',
      'digital-marketing',
      'digital-transformation-consulting',
    ],
  },
];

export function getDivisionBySlug(slug: string): SolutionDivision | undefined {
  return SOLUTION_DIVISIONS.find((d) => d.slug === slug);
}
