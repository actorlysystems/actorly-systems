export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  divisionSlug: string;
  divisionName: string;
  blueprintCode: string;
  subtitle: string;
  overview: string;
  problemsAddressed: string[];
  whatWeProvide: string[];
  benefits: string[];
  useCases: string[];
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    slug: 'web-development',
    title: 'Web Development',
    divisionSlug: 'digital-experiences',
    divisionName: 'Digital Experiences',
    blueprintCode: 'SVC-WEB // 01',
    subtitle:
      'Fast, accessible, bespoke websites and web applications engineered for clarity, SEO, and long-term maintainability.',
    overview:
      'Built for practical operational reliability. We engineer custom marketing sites, multi-page corporate platforms, and modern web applications with clean semantic architecture, responsive precision, and disciplined performance budgets.',
    problemsAddressed: [
      'Slow, plugin-heavy templates that frustrate mobile visitors and hurt search rankings',
      'Inconsistent layouts across screen sizes and outdated browser compatibility',
      'Fragile codebases where simple content or feature updates risk breaking pages',
    ],
    whatWeProvide: [
      'Custom responsive frontend & full-stack architecture (Next.js, React, or clean static builds)',
      'Structured component libraries with accessible keyboard and screen-reader semantics',
      'Technical SEO setup: canonical URLs, Open Graph metadata, sitemaps, and schema markup',
      'Form integrations, CMS connections, and clean deployment pipelines',
    ],
    benefits: [
      'Noticeably faster page loads and stronger Core Web Vitals scores',
      'Full code ownership with zero proprietary page-builder lock-in',
      'Scalable foundation ready for future integrations and localization',
    ],
    useCases: [
      'B2B technology & consulting corporate websites',
      'Product launch microsites and interactive documentation portals',
      'Multi-region company sites requiring clean URL structures',
    ],
    faqs: [
      {
        question: 'Do you build custom code or use page builders?',
        answer:
          'We write clean, modular code tailored to your requirements—avoiding bloated themes while keeping content updates straightforward.',
      },
      {
        question: 'Can you migrate our existing site without losing SEO?',
        answer:
          'Yes. We audit existing URLs, configure 301 redirects, preserve metadata, and validate sitemaps prior to cutover.',
      },
    ],
    relatedSlugs: ['ecommerce-development', 'ui-ux-design', 'seo-optimization'],
  },
  {
    slug: 'ecommerce-development',
    title: 'E-commerce Development',
    divisionSlug: 'digital-experiences',
    divisionName: 'Digital Experiences',
    blueprintCode: 'SVC-ECM // 02',
    subtitle:
      'High-converting online storefronts and headless commerce architectures built for smooth discovery and reliable checkout.',
    overview:
      'Built for practical operational reliability. From Shopify custom storefronts to headless Next.js commerce connected to ERP and GST billing webhooks, we build shopping experiences that convert effortlessly on mobile.',
    problemsAddressed: [
      'High cart abandonment caused by sluggish mobile product filtering or multi-step friction',
      'Manual order export between storefront, accounting software, and courier partners',
      'Rigid storefront themes that cannot showcase complex product variants cleanly',
    ],
    whatWeProvide: [
      'Custom storefront design and fast faceted product catalog filtering',
      'Payment gateway, shipping rate, and automated GST/tax invoice webhook integrations',
      'Inventory and ERP synchronization pipelines',
      'Conversion-tested cart drawers, checkout optimizations, and analytics hygiene',
    ],
    benefits: [
      'Frictionless mobile shopping journeys that lift completion rates',
      'Automated post-purchase order routing and invoicing',
      'Clean architecture capable of handling seasonal traffic spikes',
    ],
    useCases: [
      'D2C specialty consumer brands launching headless storefronts',
      'B2B wholesale ordering portals with tiered pricing',
      'Multi-currency international retail catalogs',
    ],
    faqs: [
      {
        question: 'Which e-commerce platforms do you support?',
        answer:
          'We build on Shopify, WooCommerce, and custom headless stacks depending on SKU complexity, fulfillment workflows, and budget.',
      },
      {
        question: 'Can you integrate Indian and international payment gateways?',
        answer:
          'Yes—Razorpay, Stripe, PayU, and multi-currency gateways are supported along with automated invoice generation.',
      },
    ],
    relatedSlugs: ['web-development', 'api-integrations', 'business-automation'],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    divisionSlug: 'digital-experiences',
    divisionName: 'Digital Experiences',
    blueprintCode: 'SVC-UIX // 03',
    subtitle:
      'User-centered product interfaces, interactive prototypes, and scalable design systems crafted for effortless comprehension.',
    overview:
      'Built for practical operational reliability. Good interface design removes guesswork. We structure user flows, wireframes, design tokens, and interactive prototypes before engineering begins so products feel intuitive from day one.',
    problemsAddressed: [
      'Confusing navigation or dense dashboards that overwhelm first-time users',
      'Inconsistent buttons, spacing, and typography across web and mobile surfaces',
      'High engineering rework caused by unvalidated user journeys',
    ],
    whatWeProvide: [
      'Information architecture, user journey mapping, and low-fidelity wireframes',
      'High-craft visual design systems with reusable Figma tokens and states',
      'Interactive clickable prototypes for stakeholder and user validation',
      'Motion direction and micro-interaction specifications for developers',
    ],
    benefits: [
      'Faster development cycles through unambiguous component specs',
      'Higher user task completion and lower support ticket volume',
      'Accessible contrast ratios and clear visual hierarchy',
    ],
    useCases: [
      'SaaS web application redesigns and dashboard rationalization',
      'Customer onboarding & checkout flow simplification',
      'Unified design system creation for growing product teams',
    ],
    faqs: [
      {
        question: 'Do we receive editable Figma files?',
        answer:
          'Yes, all design tokens, component libraries, and responsive frames are delivered cleanly organized in Figma.',
      },
      {
        question: 'Can UI/UX design be scoped as a standalone phase?',
        answer:
          'Certainly. Many clients start with a focused Discovery & Design sprint before committing to full engineering.',
      },
    ],
    relatedSlugs: ['web-development', 'branding-graphic-design', 'mobile-app-development'],
  },
  {
    slug: 'ai-solutions',
    title: 'AI Solutions',
    divisionSlug: 'ai-intelligent-solutions',
    divisionName: 'AI & Intelligent Solutions',
    blueprintCode: 'SVC-AI // 04',
    subtitle:
      'Practical AI assistants, RAG knowledge bases, and automated triage systems integrated cleanly with human oversight.',
    overview:
      'Built for practical operational reliability. We integrate proven third-party AI APIs (such as OpenAI and Anthropic) into customer support channels, internal knowledge search, and document workflows with strict grounding and clear escalation paths.',
    problemsAddressed: [
      'Support teams answering the same order, policy, and onboarding questions repeatedly',
      'Critical SOPs buried across PDFs, Notion pages, and shared drives',
      'Unstructured inbound leads that require manual sorting before sales follow-up',
    ],
    whatWeProvide: [
      'Website and WhatsApp Business AI support assistants with human handoff triggers',
      'Retrieval-Augmented Generation (RAG) pipelines indexed over approved company docs',
      'Structured lead qualification and ticket classification webhooks',
      'Guardrails, prompt versioning, rate controls, and transparent simulation testing',
    ],
    benefits: [
      'Faster first-response times without sacrificing accuracy or tone',
      'Grounded answers citing internal sources rather than hallucinating policies',
      'Predictable API usage monitoring and clean fallback to human staff',
    ],
    useCases: [
      'E-commerce order tracking & return policy support copilots',
      'Internal engineering and HR SOP search assistants',
      'Automated intake triage for service businesses and clinics',
    ],
    faqs: [
      {
        question: 'How do you prevent an AI assistant from making up answers?',
        answer:
          'We use retrieval-grounded prompts restricted to verified documentation, confidence thresholds, and automatic escalation to your team when context is missing.',
      },
      {
        question: 'Do we keep control of our data and API keys?',
        answer:
          'Yes. Integrations run through your own organization accounts and infrastructure with zero third-party model training where API terms permit.',
      },
    ],
    relatedSlugs: ['business-automation', 'api-integrations', 'custom-software'],
  },
  {
    slug: 'business-automation',
    title: 'Business Automation',
    divisionSlug: 'business-systems-automation',
    divisionName: 'Business Systems & Automation',
    blueprintCode: 'SVC-AUT // 05',
    subtitle:
      'Event-driven workflow automation connecting CRMs, forms, accounting, and notifications to eliminate manual handoffs.',
    overview:
      'Built for practical operational reliability. Repetitive copy-pasting between inboxes, spreadsheets, and billing software drains hours and invites errors. We engineer resilient webhook pipelines and scheduled automations with clear alerting.',
    problemsAddressed: [
      'Manual data re-entry across forms, spreadsheets, CRM, and invoicing tools',
      'Delayed customer follow-ups when leads or orders arrive outside office hours',
      'Silent failures in brittle no-code scripts with no retry or error visibility',
    ],
    whatWeProvide: [
      'End-to-end workflow mapping and bottleneck elimination',
      'Custom webhook handlers, queue workers, and automated document/PDF generation',
      'CRM, WhatsApp, email, Slack, and accounting software synchronization',
      'Idempotent error handling, retry policies, and failure notifications',
    ],
    benefits: [
      'Hours of weekly administrative effort reclaimed across operations teams',
      'Consistent, instant customer confirmations and internal notifications',
      'Traceable execution logs when exceptions occur',
    ],
    useCases: [
      'Automated GST/tax invoice generation and WhatsApp dispatch on payment',
      'Lead capture enrichment and CRM assignment routing',
      'Scheduled operational digest reports and inventory low-stock alerts',
    ],
    faqs: [
      {
        question: 'Do you build custom automation code or use tools like n8n/Make?',
        answer:
          'We choose the best fit—using lightweight custom serverless workers for high-reliability logic or visual orchestrators like n8n when rapid team iteration matters.',
      },
      {
        question: 'What happens if a connected third-party API goes down?',
        answer:
          'Our pipelines implement exponential backoff retries, dead-letter logging, and instant operator alerts so records are never silently dropped.',
      },
    ],
    relatedSlugs: ['api-integrations', 'custom-software', 'ai-solutions'],
  },
  {
    slug: 'custom-software',
    title: 'Custom Software',
    divisionSlug: 'business-systems-automation',
    divisionName: 'Business Systems & Automation',
    blueprintCode: 'SVC-SFT // 06',
    subtitle:
      'Tailored internal portals, dispatch dashboards, and operational software built specifically around your business logic.',
    overview:
      'Built for practical operational reliability. When off-the-shelf SaaS forces awkward workarounds, custom web software gives your team a single source of truth—purpose-built for your roles, approvals, and reporting.',
    problemsAddressed: [
      'Multi-tab spreadsheets breaking under concurrent team edits and complex formulas',
      'Paying for bloated SaaS licenses while only using 10% of the features',
      'Lack of role-specific permissions and audit trails in informal workflows',
    ],
    whatWeProvide: [
      'Full-stack web portals with clean authentication and role-based access control',
      'Relational database modeling, reporting dashboards, and CSV/PDF exports',
      'Real-time job scheduling, dispatch tracking, and approval queues',
      'Comprehensive documentation and maintainable test coverage',
    ],
    benefits: [
      'Software tailored 100% to your operational rules and terminology',
      'Zero per-seat SaaS pricing spikes as your headcount grows',
      'Clean API surface ready to connect mobile apps or partner systems',
    ],
    useCases: [
      'Fleet dispatch, job assignment, and proof-of-delivery portals',
      'Clinic scheduling, intake, and inventory management dashboards',
      'Vendor onboarding and procurement approval workspaces',
    ],
    faqs: [
      {
        question: 'How do you scope custom software without runaway budgets?',
        answer:
          'We start with a clear Discovery & Plan phase, prioritizing an essential core release first and shipping in predictable milestones.',
      },
      {
        question: 'Who owns the source code?',
        answer:
          'You retain full intellectual property and repository ownership upon project completion.',
      },
    ],
    relatedSlugs: ['business-automation', 'api-integrations', 'cloud-server-solutions'],
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    divisionSlug: 'mobile-applications',
    divisionName: 'Mobile & Application Development',
    blueprintCode: 'SVC-MOB // 07',
    subtitle:
      'Dependable iOS and Android applications crafted for customer engagement, booking, and field operations.',
    overview:
      'Built for practical operational reliability. We design and engineer mobile apps with responsive native feel, clean offline handling, secure authentication, and seamless synchronization with your web backend.',
    problemsAddressed: [
      'Field staff struggling with desktop-oriented web forms on mobile connections',
      'Low customer retention without convenient mobile booking or status alerts',
      'Maintaining two separate codebases doubling maintenance costs',
    ],
    whatWeProvide: [
      'Cross-platform iOS & Android engineering (React Native / Flutter) or targeted native builds',
      'Push notifications, camera/QR capture, and offline-tolerant local caching',
      'Biometric login, secure token storage, and REST/GraphQL backend integration',
      'App Store and Google Play compliance, screenshots, and release submission',
    ],
    benefits: [
      'Faster time-to-market across both major mobile platforms',
      'Smooth 60 FPS navigation and resilient handling of flaky cellular networks',
      'Unified product experience matching your web brand',
    ],
    useCases: [
      'Patient appointment booking & lab report companion apps',
      'Driver & technician proof-of-delivery mobile tools',
      'Customer loyalty, service tracking, and subscription portals',
    ],
    faqs: [
      {
        question: 'Should we build cross-platform or native?',
        answer:
          'For most business and customer applications, React Native or Flutter delivers near-native performance at roughly half the maintenance overhead.',
      },
      {
        question: 'Do you handle App Store and Play Store publishing?',
        answer:
          'Yes, we assist with store developer accounts, build signing, privacy declarations, and review submissions.',
      },
    ],
    relatedSlugs: ['ui-ux-design', 'custom-software', 'api-integrations'],
  },
  {
    slug: 'cloud-server-solutions',
    title: 'Cloud & Server Solutions',
    divisionSlug: 'cloud-digital-infrastructure',
    divisionName: 'Cloud & Digital Infrastructure',
    blueprintCode: 'SVC-CLD // 08',
    subtitle:
      'Right-sized cloud hosting, server provisioning, automated backups, and uptime monitoring for production reliability.',
    overview:
      'Built for practical operational reliability. Over-engineered cloud setups waste money; under-engineered servers crash under load. We configure predictable, well-documented cloud infrastructure tailored to your traffic and compliance needs.',
    problemsAddressed: [
      'Unexplained server downtime, full disks, or expired SSL certificates',
      'Rising monthly cloud bills with unclear resource usage',
      'Zero automated backup or disaster recovery testing',
    ],
    whatWeProvide: [
      'VPS, container, and managed cloud architecture (AWS, DigitalOcean, Cloudflare, Vercel)',
      'Reverse proxy configuration, HTTPS/TLS automation, and firewall rules',
      'Automated off-site database backups and restore verification',
      'Uptime alerting, log aggregation, and zero-downtime CI/CD deployments',
    ],
    benefits: [
      'Predictable hosting costs and higher service availability',
      'Automated recovery paths if hardware or updates fail',
      'Clear runbooks so your team understands every running service',
    ],
    useCases: [
      'Migrating legacy shared-hosting apps to isolated cloud instances',
      'Setting up staging & production CI/CD environments',
      'Edge caching and CDN acceleration for global audiences',
    ],
    faqs: [
      {
        question: 'Will our infrastructure remain in our own cloud account?',
        answer:
          'Always. We provision resources directly inside your company’s AWS, DigitalOcean, or Cloudflare accounts.',
      },
      {
        question: 'Do you monitor servers after launch?',
        answer:
          'Yes, ongoing server patching and uptime monitoring are available via our Maintenance & Support plans.',
      },
    ],
    relatedSlugs: ['cybersecurity', 'domain-hosting-business-email', 'website-maintenance'],
  },
  {
    slug: 'domain-hosting-business-email',
    title: 'Domains, Hosting & Business Email',
    divisionSlug: 'cloud-digital-infrastructure',
    divisionName: 'Cloud & Digital Infrastructure',
    blueprintCode: 'SVC-DNS // 09',
    subtitle:
      'Clean DNS architecture, reliable domain management, and authenticated Google Workspace or Microsoft 365 email setup.',
    overview:
      'Built for practical operational reliability. Misconfigured DNS records cause lost enquiries and emails landing in spam. We clean up domain registrars, set up authenticated business inboxes, and verify SPF, DKIM, and DMARC compliance.',
    problemsAddressed: [
      'Company emails landing in customer spam folders due to missing authentication',
      'Scattered domain registrars and risky shared credentials',
      'Downtime during website or email provider migrations',
    ],
    whatWeProvide: [
      'Domain registrar consolidation, DNS migration, and Cloudflare DNS optimization',
      'Google Workspace & Microsoft 365 setup and mailbox migration',
      'SPF, DKIM, and DMARC configuration for strong inbox deliverability',
      'Transactional email domain verification (Postmark, Resend, SES)',
    ],
    benefits: [
      'Higher email deliverability and protection against domain spoofing',
      'Zero-downtime transitions when switching web hosts or email providers',
      'Cleanly documented DNS zone ownership',
    ],
    useCases: [
      'Upgrading from free webmail addresses to branded @company.com inboxes',
      'Fixing transactional order email spam issues for e-commerce stores',
      'Consolidating multiple brand domains under secure management',
    ],
    faqs: [
      {
        question: 'Will we lose existing emails when migrating to Google Workspace?',
        answer:
          'No. We schedule incremental mailbox synchronization and cut over MX records cleanly outside peak hours.',
      },
      {
        question: 'Why are SPF, DKIM, and DMARC necessary?',
        answer:
          'Major inbox providers now reject or spam-folder unauthenticated business mail; these records cryptographically verify your domain.',
      },
    ],
    relatedSlugs: ['cloud-server-solutions', 'cybersecurity', 'web-development'],
  },
  {
    slug: 'api-integrations',
    title: 'API Integrations',
    divisionSlug: 'cloud-digital-infrastructure',
    divisionName: 'Cloud & Digital Infrastructure',
    blueprintCode: 'SVC-API // 10',
    subtitle:
      'Resilient REST, GraphQL, and webhook bridges connecting your website, ERP, CRM, payment, and logistics partners.',
    overview:
      'Built for practical operational reliability. Modern businesses rely on specialized platforms that rarely talk cleanly out of the box. We engineer middleware, data mappers, and secure API integrations that keep systems synchronized.',
    problemsAddressed: [
      'Disconnected payment gateways, inventory databases, and accounting tools',
      'Brittle scripts failing silently when third-party payloads change',
      'Rate-limit errors or insecure API keys exposed in client-side code',
    ],
    whatWeProvide: [
      'Custom REST and GraphQL integration services and middleware',
      'Payment, courier tracking, CRM, ERP, and WhatsApp Business API connections',
      'Schema validation, signature verification, and rate-limit handling',
      'Comprehensive API endpoint documentation and monitoring hooks',
    ],
    benefits: [
      'Real-time data consistency across sales, finance, and fulfillment',
      'Zero exposed credentials through server-side proxy patterns',
      'Graceful error handling with clear audit trails',
    ],
    useCases: [
      'Connecting headless storefronts to Zoho Books, Tally, or ERP systems',
      'Automated shipping label generation and live tracking webhooks',
      'Unified customer profile syncing between web apps and CRMs',
    ],
    faqs: [
      {
        question: 'Can you integrate platforms that have limited or legacy APIs?',
        answer:
          'Yes. We work with modern REST/GraphQL APIs as well as SFTP/CSV batch syncs and custom webhook adapters where needed.',
      },
      {
        question: 'How do you secure integration credentials?',
        answer:
          'All secrets reside strictly in server-side environment vaults with webhook HMAC signature validation.',
      },
    ],
    relatedSlugs: ['business-automation', 'custom-software', 'ecommerce-development'],
  },
  {
    slug: 'cybersecurity',
    title: 'Cybersecurity & Hardening',
    divisionSlug: 'cloud-digital-infrastructure',
    divisionName: 'Cloud & Digital Infrastructure',
    blueprintCode: 'SVC-SEC // 11',
    subtitle:
      'Practical application hardening, dependency audits, security headers, and access hygiene for growing digital businesses.',
    overview:
      'Built for practical operational reliability. Security is most effective when built into everyday engineering habits. We review web apps, servers, and access controls to close common attack vectors before they become incidents.',
    problemsAddressed: [
      'Outdated CMS plugins, exposed admin panels, and unpatched dependencies',
      'Missing Content-Security-Policy headers, weak auth flows, or leaked keys',
      'Excessive staff privileges and lack of MFA enforcement',
    ],
    whatWeProvide: [
      'Web application & server configuration security assessments',
      'HTTP security header implementation (CSP, HSTS, X-Frame-Options) and TLS hardening',
      'Dependency vulnerability remediation and secret-scanning hygiene',
      'Practical incident readiness checklists and least-privilege access reviews',
    ],
    benefits: [
      'Reduced risk of website defacement, credential stuffing, and data leaks',
      'Greater confidence for enterprise customers and compliance reviews',
      'Actionable remediation prioritized by real-world impact',
    ],
    useCases: [
      'Pre-launch security review for customer portals and e-commerce sites',
      'Hardening cloud VPS servers and WordPress/CMS deployments',
      'Securing webhook endpoints and internal admin tools',
    ],
    faqs: [
      {
        question: 'Do you provide practical fixes or just a PDF report?',
        answer:
          'We deliver both a plain-English risk summary and hands-on engineering remediation across your codebase and server configuration.',
      },
      {
        question: 'Can you audit an existing third-party website?',
        answer:
          'Yes, provided you own or authorize access to the repository and hosting environment.',
      },
    ],
    relatedSlugs: ['cloud-server-solutions', 'website-maintenance', 'domain-hosting-business-email'],
  },
  {
    slug: 'website-maintenance',
    title: 'Maintenance & Support',
    divisionSlug: 'growth-digital-care',
    divisionName: 'Growth & Digital Care',
    blueprintCode: 'SVC-MNT // 12',
    subtitle:
      'Proactive updates, uptime monitoring, bug fixes, and steady technical care so your digital systems stay dependable.',
    overview:
      'Built for practical operational reliability. Websites and software degrade when left unattended. Our maintenance plans provide predictable engineering stewardship—handling dependency updates, backups, performance checks, and incremental improvements.',
    problemsAddressed: [
      'Freelancers disappearing after launch when urgent bugs or updates arise',
      'Broken forms, expired certificates, or silent plugin conflicts',
      'Slow accumulation of technical debt across growing sites',
    ],
    whatWeProvide: [
      'Scheduled dependency, framework, and security patch updates',
      '24/7 uptime checks, form delivery verification, and off-site backups',
      'Monthly allocation for content updates, UI refinements, and new sections',
      'Clear monthly health summaries and direct engineer communication',
    ],
    benefits: [
      'Peace of mind knowing qualified engineers watch over production',
      'Predictable monthly budget without surprise emergency rates',
      'Continuous small improvements that keep your site fresh',
    ],
    useCases: [
      'Post-launch care retainers for newly engineered web platforms',
      'Stabilizing and maintaining inherited business websites',
      'Seasonal landing page updates and campaign readiness',
    ],
    faqs: [
      {
        question: 'Do you maintain websites built by other agencies?',
        answer:
          'Yes, after an initial codebase and hosting audit to verify stability and access.',
      },
      {
        question: 'What response times do support retainers include?',
        answer:
          'Critical production issues are prioritized immediately, with routine requests scheduled cleanly on agreed SLA windows.',
      },
    ],
    relatedSlugs: ['cloud-server-solutions', 'cybersecurity', 'seo-optimization'],
  },
  {
    slug: 'seo-optimization',
    title: 'SEO & Performance Optimization',
    divisionSlug: 'growth-digital-care',
    divisionName: 'Growth & Digital Care',
    blueprintCode: 'SVC-SEO // 13',
    subtitle:
      'Technical SEO engineering, Core Web Vitals optimization, and clean semantic structure built for organic visibility.',
    overview:
      'Built for practical operational reliability. Search visibility starts with clean engineering—crawlable architecture, fast first paints, structured schema, and thoughtful page hierarchy rather than spammy shortcuts.',
    problemsAddressed: [
      'Pages failing Core Web Vitals due to oversized images and render-blocking scripts',
      'Duplicate URLs, missing canonical tags, and messy redirect chains',
      'Great content failing to rank because search engines cannot parse page intent',
    ],
    whatWeProvide: [
      'Comprehensive technical SEO and Core Web Vitals audits',
      'Structured JSON-LD schema markup, canonicals, XML sitemaps, and robots hygiene',
      'Image compression, font optimization, and JavaScript bundle reduction',
      'On-page heading hierarchy and internal linking architecture improvements',
    ],
    benefits: [
      'Stronger organic crawlability and rich search result eligibility',
      'Snappier user experience that improves bounce rate and conversion',
      'Measurable Lighthouse and Search Console health improvements',
    ],
    useCases: [
      'Technical optimization before or after a major site redesign',
      'E-commerce category & product schema implementation',
      'Resolving indexing issues in Search Console',
    ],
    faqs: [
      {
        question: 'How is technical SEO different from content marketing?',
        answer:
          'Technical SEO ensures your site’s speed, structure, metadata, and crawlability allow great content to rank cleanly without technical barriers.',
      },
      {
        question: 'Do you implement the fixes directly?',
        answer:
          'Yes—we both diagnose issues and apply the code, asset, and server optimizations directly.',
      },
    ],
    relatedSlugs: ['web-development', 'digital-marketing', 'website-maintenance'],
  },
  {
    slug: 'branding-graphic-design',
    title: 'Branding & Graphic Design',
    divisionSlug: 'growth-digital-care',
    divisionName: 'Growth & Digital Care',
    blueprintCode: 'SVC-BRD // 14',
    subtitle:
      'Cohesive visual identity systems, typography guidelines, and digital brand collateral built for modern clarity.',
    overview:
      'Built for practical operational reliability. A strong visual identity gives every website, pitch deck, and social touchpoint unmistakable coherence. We craft restrained, timeless brand systems grounded in typography, color balance, and practical usage rules.',
    problemsAddressed: [
      'Inconsistent logos, mismatched colors, and ad-hoc graphics across channels',
      'Outdated visual identities that undersell technical maturity',
      'Lack of reusable templates for decks, social posts, and marketing assets',
    ],
    whatWeProvide: [
      'Logo refinement, brand mark systems, and monochrome/dark-mode variations',
      'Typography pairings, color palettes, and accessible contrast guidelines',
      'Social media templates, pitch deck frameworks, and digital collateral',
      'Practical brand guidelines documentation for internal and vendor use',
    ],
    benefits: [
      'Consistent, recognizable visual presence across web, mobile, and print',
      'Faster creation of marketing collateral using reusable brand kits',
      'Seamless handoff directly into UI/UX and web engineering',
    ],
    useCases: [
      'Early-stage startups establishing a credible visual foundation',
      'Growing B2B firms refreshing legacy visual identities',
      'Product launches needing unified campaign assets',
    ],
    faqs: [
      {
        question: 'What file formats are included in brand deliverables?',
        answer:
          'Vector SVGs, print-ready PDFs, transparent PNGs, and a structured Figma brand guide.',
      },
      {
        question: 'Can branding be paired directly with a website build?',
        answer:
          'Yes—combining brand design and web engineering produces the cleanest visual cohesion.',
      },
    ],
    relatedSlugs: ['ui-ux-design', 'digital-marketing', 'web-development'],
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    divisionSlug: 'growth-digital-care',
    divisionName: 'Growth & Digital Care',
    blueprintCode: 'SVC-MKT // 15',
    subtitle:
      'Targeted campaign landing pages, ethical analytics setups, and conversion-focused acquisition support.',
    overview:
      'Built for practical operational reliability. Driving traffic only matters when landing pages, tracking hygiene, and lead follow-up align. We build high-clarity campaign pages and practical acquisition workflows tailored to measurable enquiries.',
    problemsAddressed: [
      'Ad spend directed to generic homepages with weak message match',
      'Broken conversion tracking or cluttered scripts slowing down pages',
      'Disconnected lead capture with slow follow-up processes',
    ],
    whatWeProvide: [
      'Dedicated, fast-loading campaign landing pages tailored to search and social intent',
      'Clean UTM strategy, privacy-conscious event tracking, and funnel diagnostics',
      'A/B messaging clarity and conversion-rate refinements',
      'Automated CRM/email welcome sequences connected to campaign forms',
    ],
    benefits: [
      'Higher lead quality and improved return on campaign effort',
      'Clear visibility into which channels drive qualified conversations',
      'Faster landing pages that boost Quality Scores and user trust',
    ],
    useCases: [
      'Dedicated landing pages for B2B service campaigns',
      'Seasonal product launch funnels for e-commerce brands',
      'Lead magnet & consultation booking pipelines',
    ],
    faqs: [
      {
        question: 'Do you focus on vanity impressions or qualified leads?',
        answer:
          'We prioritize clear landing experiences, clean attribution, and qualified enquiry conversion over vanity metrics.',
      },
      {
        question: 'Can you connect campaign forms straight to our CRM or WhatsApp?',
        answer:
          'Yes, via our Business Automation and API Integration capabilities.',
      },
    ],
    relatedSlugs: ['seo-optimization', 'branding-graphic-design', 'web-development'],
  },
  {
    slug: 'digital-transformation-consulting',
    title: 'Digital Transformation Consulting',
    divisionSlug: 'growth-digital-care',
    divisionName: 'Growth & Digital Care',
    blueprintCode: 'SVC-CNS // 16',
    subtitle:
      'Unbiased technology audits, system architecture roadmaps, and practical modernization guidance for leadership teams.',
    overview:
      'Built for practical operational reliability. Before committing capital to custom software or AI initiatives, leadership needs an honest technical perspective. We audit existing workflows, evaluate build-vs-buy trade-offs, and map phased modernization plans.',
    problemsAddressed: [
      'Conflicting vendor pitches and uncertainty over build-vs-buy decisions',
      'Legacy tools creating operational bottlenecks without a clear migration path',
      'Desire to adopt AI safely without exposing sensitive business data',
    ],
    whatWeProvide: [
      'End-to-end operational & software stack audits',
      'Vendor-neutral build-vs-buy evaluations and architecture blueprints',
      'Phased implementation roadmaps with realistic cost and timeline estimates',
      'AI readiness assessments identifying high-utility, low-risk pilots',
    ],
    benefits: [
      'Avoid costly over-engineering or mismatched SaaS commitments',
      'Clear prioritized roadmap aligned with business milestones',
      'Independent technical partner focused on long-term maintainability',
    ],
    useCases: [
      'SMEs digitizing manual paper/spreadsheet operations',
      'Founders scoping MVP architecture prior to engineering investment',
      'Organizations planning safe AI assistant and automation rollouts',
    ],
    faqs: [
      {
        question: 'Do we have to build with Actorly Systems after consulting?',
        answer:
          'No. Roadmaps and architecture documents are delivered cleanly so any competent engineering team can execute them.',
      },
      {
        question: 'How long does a typical consulting engagement take?',
        answer:
          'Focused audits and roadmaps typically span 1 to 3 weeks depending on system complexity.',
      },
    ],
    relatedSlugs: ['custom-software', 'ai-solutions', 'business-automation'],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_LIST.find((s) => s.slug === slug);
}

export function getServicesByDivision(divisionSlug: string): ServiceItem[] {
  return SERVICES_LIST.filter((s) => s.divisionSlug === divisionSlug);
}
