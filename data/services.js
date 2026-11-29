/**
 * Actorly Systems — 6 Solution Divisions & 16 Service Categories
 */
export const DIVISIONS = [
  {
    slug: 'digital-experiences',
    title: 'Digital Experiences',
    shortDesc: 'Custom websites, high-converting storefronts, and product interfaces engineered for clarity and speed.',
    overview: 'Your digital presence is often the first system a customer interacts with. We design and engineer fast, accessible websites, e-commerce storefronts, and product interfaces built on clean code rather than bloated templates.',
    services: ['web-development', 'ecommerce-development', 'ui-ux-design']
  },
  {
    slug: 'ai-intelligent-solutions',
    title: 'AI & Intelligent Solutions',
    shortDesc: 'Practical AI integrations, knowledge assistants, and support workflows built on reliable platforms.',
    overview: 'We help businesses adopt artificial intelligence where it solves measurable operational problems—integrating leading foundation model APIs, retrieval-augmented knowledge bases, and structured workflow routing.',
    services: ['ai-solutions']
  },
  {
    slug: 'business-systems-automation',
    title: 'Business Systems & Automation',
    shortDesc: 'Internal tools, custom operational software, and workflow automation that eliminate manual handoffs.',
    overview: 'Growing companies outgrow disconnected spreadsheets quickly. We build tailored internal portals, inventory and operations software, and automated workflows that connect your existing tools.',
    services: ['business-automation', 'custom-software']
  },
  {
    slug: 'mobile-applications',
    title: 'Mobile & Application Development',
    shortDesc: 'iOS, Android, and cross-platform applications designed for dependable everyday use.',
    overview: 'From customer-facing booking and commerce apps to field-operations tools, we engineer mobile applications with clean architecture, offline resilience, and maintainable release pipelines.',
    services: ['mobile-app-development']
  },
  {
    slug: 'cloud-digital-infrastructure',
    title: 'Cloud & Digital Infrastructure',
    shortDesc: 'Server architecture, hosting, business email, API integrations, and security hardening.',
    overview: 'Reliable software depends on sound infrastructure. We configure cloud servers, manage domains and business email, connect third-party APIs, and harden web properties against common threats.',
    services: ['cloud-server-solutions', 'domain-hosting-business-email', 'api-integrations', 'cybersecurity']
  },
  {
    slug: 'growth-digital-care',
    title: 'Growth & Digital Care',
    shortDesc: 'Ongoing maintenance, technical SEO, brand design, digital campaigns, and technology consulting.',
    overview: 'Launch is the beginning of a system’s lifecycle. We provide ongoing technical care, search architecture, visual identity, campaign execution, and strategic technology advisory.',
    services: ['website-maintenance', 'seo-optimization', 'branding-graphic-design', 'digital-marketing', 'digital-transformation-consulting']
  }
];

export const SERVICES = [
  {
    slug: 'web-development',
    division: 'digital-experiences',
    title: 'Web Development & Digital Experiences',
    shortTitle: 'Web Development',
    metaDesc: 'Custom static and web application engineering focused on Core Web Vitals, clean semantics, and long-term maintainability.',
    heroLead: 'Fast, maintainable websites and web applications built with clean architecture—without template bloat.',
    intro: 'Most business websites slow down over time because they are assembled from heavy themes and overlapping plugins. We engineer custom web experiences from the ground up using semantic HTML, modern CSS, and lean JavaScript or modern web frameworks matched to your actual operational needs.',
    problems: [
      'Slow mobile load times caused by oversized page builders and unoptimized media.',
      'Rigid templates that make simple layout or content updates fragile.',
      'Poor accessibility and inconsistent rendering across desktop and mobile browsers.'
    ],
    deliverables: [
      'Custom responsive frontend architecture (static or web app)',
      'Component library and design-token system',
      'Semantic HTML5, WCAG 2.2 AA accessibility structure, and technical SEO setup',
      'Static hosting or cloud deployment pipeline (GitHub Pages, Cloudflare Pages, or VPS)'
    ],
    benefits: [
      'Predictable performance and strong Core Web Vitals on mobile networks.',
      'Clean, readable codebase that your team or ours can extend without rewrites.',
      'Zero unnecessary runtime dependencies or licensing lock-in.'
    ],
    useCases: [
      'B2B technology and manufacturing company websites',
      'Product launch microsites and interactive documentation portals',
      'Service-sector booking and enquiry platforms'
    ],
    visualType: 'browser-architecture',
    faqs: [
      {
        q: 'Do you build static websites as well as dynamic web applications?',
        a: 'Yes. For marketing sites, portfolios, and documentation, we often recommend static architectures for speed and security. When user accounts, live dashboards, or transactional workflows are required, we build full web applications.'
      },
      {
        q: 'Can we update content easily after launch?',
        a: 'Yes. Depending on your preference, we structure clean configuration files, modular templates, or integrate a lightweight headless CMS where editorial teams need browser-based editing.'
      }
    ],
    related: ['ui-ux-design', 'seo-optimization', 'website-maintenance']
  },
  {
    slug: 'ecommerce-development',
    division: 'digital-experiences',
    title: 'E-commerce Development',
    shortTitle: 'E-commerce',
    metaDesc: 'Custom e-commerce storefronts, checkout optimization, and inventory integrations for growing retail and D2C brands.',
    heroLead: 'Storefronts engineered for clear product discovery, reliable checkout, and clean back-office sync.',
    intro: 'An e-commerce store is both a brand experience and an operational system. Whether building on Shopify, WooCommerce, or a custom headless storefront, we focus on fast catalog browsing, transparent checkout flows, and dependable integration with payment gateways, shipping partners, and GST/accounting tools.',
    problems: [
      'High cart abandonment due to cluttered checkout steps and slow mobile pages.',
      'Manual inventory updates between warehouse spreadsheets and the online store.',
      'Fragile third-party checkout or shipping plugins breaking during updates.'
    ],
    deliverables: [
      'Custom storefront theme or headless commerce frontend',
      'Payment gateway integration (Razorpay, Stripe, or regional providers)',
      'Shipping, tax, and order notification workflow setup',
      'Structured product schema for search engines'
    ],
    benefits: [
      'Faster product page loads on mobile connections.',
      'Cleaner order-to-fulfilment handoff with fewer manual errors.',
      'Scalable catalog structure ready for seasonal campaigns.'
    ],
    useCases: [
      'Direct-to-consumer (D2C) consumer goods brands',
      'B2B wholesale ordering portals with tiered pricing',
      'Multi-category specialty retail storefronts'
    ],
    visualType: 'commerce-flow',
    faqs: [
      {
        q: 'Which e-commerce platforms do you work with?',
        a: 'We build on Shopify, WooCommerce, and custom headless architectures depending on your catalog complexity, regional payment needs, and internal team workflow.'
      },
      {
        q: 'Can you integrate Indian and international payment gateways?',
        a: 'Yes. We configure gateways such as Razorpay, Stripe, and PayU with proper webhook verification and order status synchronization.'
      }
    ],
    related: ['web-development', 'api-integrations', 'seo-optimization']
  },
  {
    slug: 'ui-ux-design',
    division: 'digital-experiences',
    title: 'UI/UX & Product Design',
    shortTitle: 'UI/UX Design',
    metaDesc: 'User research, wireframing, design systems, and high-clarity product interfaces for web and mobile software.',
    heroLead: 'Interfaces structured around how people actually read, decide, and complete tasks.',
    intro: 'Good design reduces cognitive friction. Before writing production code, we map user journeys, information architecture, and component states so every screen feels intentional—whether it is a customer-facing website or a complex internal operations dashboard.',
    problems: [
      'Users struggling to find core actions or dropping off mid-flow.',
      'Inconsistent spacing, typography, and component behaviour across screens.',
      'Engineering delays caused by ambiguous mockups missing edge states.'
    ],
    deliverables: [
      'User flows, sitemap, and low-fidelity wireframes',
      'High-fidelity responsive UI screens (mobile, tablet, desktop)',
      'Reusable design token specification (type, colour, spacing, states)',
      'Interactive clickable prototypes for stakeholder review'
    ],
    benefits: [
      'Faster, cleaner frontend engineering with fewer mid-build revisions.',
      'Higher user confidence through consistent, accessible interaction patterns.',
      'Clear visual hierarchy that communicates value without clutter.'
    ],
    useCases: [
      'SaaS web application dashboards and onboarding flows',
      'Mobile app interface design prior to native or cross-platform build',
      'Website redesigns focused on clarity and enquiry conversion'
    ],
    visualType: 'design-system',
    faqs: [
      {
        q: 'Do you design both the visual system and the interactive states?',
        a: 'Yes. We specify hover, focus, loading, empty, and error states alongside desktop and mobile layouts so developers have complete clarity.'
      },
      {
        q: 'Can you work with our existing brand guidelines?',
        a: 'Yes. We adapt your existing typography, colour palette, and logo assets into a structured digital interface system.'
      }
    ],
    related: ['web-development', 'branding-graphic-design', 'mobile-app-development']
  },
  {
    slug: 'ai-solutions',
    division: 'ai-intelligent-solutions',
    title: 'AI Solutions & Intelligent Technology',
    shortTitle: 'AI Solutions',
    metaDesc: 'Practical AI integrations, website & WhatsApp assistants, knowledge bases, and document workflows powered by leading AI APIs.',
    heroLead: 'Applied AI integrations that automate support, search internal knowledge, and structure customer intake.',
    intro: 'We integrate established foundation model platforms (such as OpenAI and Anthropic APIs) with your business data, websites, and messaging channels. Rather than claiming proprietary foundation-model research, we focus on reliable engineering: retrieval-augmented generation (RAG) over your verified documents, strict guardrails, and clean human handoff.',
    problems: [
      'Support teams answering the same policy, pricing, or order questions repeatedly.',
      'Important company SOPs and manuals buried across PDFs and shared drives.',
      'Unstructured enquiry messages that require manual follow-up before quoting.'
    ],
    deliverables: [
      'Website or WhatsApp AI assistant integrated with approved knowledge sources',
      'Document indexing and retrieval-augmented Q&A pipelines',
      'Structured lead-qualification and ticket-triage workflows',
      'Human-escalation rules, logging, and prompt/guardrail documentation'
    ],
    benefits: [
      'Faster initial responses for customers across time zones.',
      'Grounded answers sourced from your own documentation rather than generic guesses.',
      'Clear separation between automated triage and human decision-making.'
    ],
    useCases: [
      'Customer support assistants for e-commerce and SaaS',
      'Internal SOP and onboarding knowledge search for operations teams',
      'Automated document summarization and structured data extraction'
    ],
    visualType: 'ai-pipeline',
    faqs: [
      {
        q: 'Do you train custom foundation models from scratch?',
        a: 'No—and for most businesses, training from scratch is unnecessary and cost-prohibitive. We integrate proven third-party AI APIs (such as OpenAI) with retrieval over your private knowledge base and structured business rules.'
      },
      {
        q: 'How do you prevent the assistant from inventing inaccurate answers?',
        a: 'We constrain responses using retrieval-augmented generation (RAG) tied to your approved documents, set clear fallback messages when confidence is low, and provide direct human handoff paths.'
      }
    ],
    related: ['business-automation', 'api-integrations', 'custom-software']
  },
  {
    slug: 'business-automation',
    division: 'business-systems-automation',
    title: 'Business Automation',
    shortTitle: 'Business Automation',
    metaDesc: 'Workflow automation connecting forms, email, spreadsheets, invoicing, and operational tools to reduce manual work.',
    heroLead: 'Eliminate repetitive copy-paste work by connecting the tools your business already relies on.',
    intro: 'Every hour spent manually copying order details, formatting weekly reports, or chasing status updates is operational drag. We design and deploy dependable workflow automations using webhook pipelines, scheduled jobs, and APIs so routine tasks happen accurately in the background.',
    problems: [
      'Staff manually transferring data between forms, spreadsheets, and billing tools.',
      'Delayed notifications when new enquiries, orders, or support tickets arrive.',
      'Inconsistent reporting compiled by hand every week.'
    ],
    deliverables: [
      'Workflow audit and automation architecture map',
      'Event-driven integrations (webhooks, scheduled syncs, automated alerts)',
      'Error handling, retry logic, and activity logging',
      'Documentation for your operations team'
    ],
    benefits: [
      'Fewer human transcription errors across billing and fulfilment.',
      'Immediate routing of enquiries and operational alerts.',
      'More team capacity for high-judgement customer and strategic work.'
    ],
    useCases: [
      'Enquiry-to-email and task-board routing',
      'Automated invoice generation and payment status updates',
      'Scheduled inventory and sales summary digests'
    ],
    visualType: 'automation-graph',
    faqs: [
      {
        q: 'Do we need to replace our existing software to automate workflows?',
        a: 'Usually not. We connect the tools you already use via their APIs and webhooks, and only recommend custom software where off-the-shelf tools fall short.'
      },
      {
        q: 'What happens if an external API is temporarily unavailable?',
        a: 'We build retry mechanisms and failure alerts so missed events are surfaced rather than silently lost.'
      }
    ],
    related: ['api-integrations', 'custom-software', 'ai-solutions']
  },
  {
    slug: 'custom-software',
    division: 'business-systems-automation',
    title: 'Custom Software & Business Systems',
    shortTitle: 'Custom Software',
    metaDesc: 'Tailored internal portals, inventory tools, booking engines, and operational software built around your exact workflow.',
    heroLead: 'Purpose-built software for operations that outgrew spreadsheets and rigid off-the-shelf tools.',
    intro: 'When off-the-shelf software forces your team into awkward workarounds—or charges per-seat fees for features you never use—custom software becomes a practical investment. We build focused, role-based web systems for scheduling, inventory, client portals, and internal operations.',
    problems: [
      'Critical business processes running on fragile, multi-tab spreadsheets.',
      'Disconnected tools requiring duplicate data entry across departments.',
      'Off-the-shelf SaaS products that do not match your regional tax or approval rules.'
    ],
    deliverables: [
      'Requirements specification and data-model architecture',
      'Role-based web application with clean authentication and audit trails',
      'Export/reporting tools and API hooks for accounting or third-party services',
      'Deployment, testing, and team handover documentation'
    ],
    benefits: [
      'Software shaped around your exact operational rules and terminology.',
      'Full ownership of your codebase and business data.',
      'Cleaner visibility for management without manual status meetings.'
    ],
    useCases: [
      'Fleet, dispatch, and job-scheduling portals',
      'Client onboarding and project status portals',
      'Custom inventory, quotation, and approval systems'
    ],
    visualType: 'system-modules',
    faqs: [
      {
        q: 'How do you scope a custom software project?',
        a: 'We begin with a structured discovery phase to map your current workflow, user roles, and must-have MVP features before quoting a phased build.'
      },
      {
        q: 'Who owns the source code?',
        a: 'You do. All custom application code is delivered in a clean repository under your organization’s ownership.'
      }
    ],
    related: ['business-automation', 'cloud-server-solutions', 'ui-ux-design']
  },
  {
    slug: 'mobile-app-development',
    division: 'mobile-applications',
    title: 'Mobile Application Development',
    shortTitle: 'Mobile Apps',
    metaDesc: 'iOS and Android mobile applications engineered for smooth performance, intuitive navigation, and reliable backend sync.',
    heroLead: 'Dependable mobile apps for customers and field teams on iOS and Android.',
    intro: 'Mobile applications succeed when they feel effortless in everyday use—fast startup, clear navigation, and graceful handling of weak network connections. We build cross-platform and native mobile apps backed by clean APIs and structured App Store / Play Store release support.',
    problems: [
      'Mobile web experiences that lack push notifications, camera access, or offline support.',
      'Clunky hybrid apps that feel sluggish on mid-range Android devices.',
      'Field teams needing reliable mobile data capture on the move.'
    ],
    deliverables: [
      'Mobile UX/UI design for iOS and Android conventions',
      'Cross-platform or native application build',
      'API integration, push notifications, and offline state handling',
      'App Store & Google Play submission preparation'
    ],
    benefits: [
      'Consistent, responsive experience across iOS and Android devices.',
      'Direct engagement channel via timely, relevant notifications.',
      'Maintainable shared codebase where cross-platform fits best.'
    ],
    useCases: [
      'Appointment booking and patient/client companion apps',
      'On-demand service, delivery, and field-inspection apps',
      'Loyalty and repeat-ordering apps for retail brands'
    ],
    visualType: 'mobile-frame',
    faqs: [
      {
        q: 'Do you build for both iOS and Android?',
        a: 'Yes. We typically use cross-platform frameworks when a single shared codebase is practical, or native tooling when hardware-specific performance demands it.'
      },
      {
        q: 'Do you assist with App Store and Play Store publishing?',
        a: 'Yes. We prepare store assets, privacy disclosures, and release builds under your organization’s developer accounts.'
      }
    ],
    related: ['ui-ux-design', 'api-integrations', 'custom-software']
  },
  {
    slug: 'cloud-server-solutions',
    division: 'cloud-digital-infrastructure',
    title: 'Cloud & Server Solutions',
    shortTitle: 'Cloud & Servers',
    metaDesc: 'Cloud architecture, VPS provisioning, automated backups, SSL, and deployment pipelines for reliable uptime.',
    heroLead: 'Resilient hosting and server infrastructure configured for speed, backups, and predictable scaling.',
    intro: 'Great software still fails if the server behind it is misconfigured. We set up and maintain cloud servers, static edge hosting, SSL certificates, automated backups, and CI/CD deployment workflows so your applications stay fast and recoverable.',
    problems: [
      'Unexplained downtime or slow server response times during traffic spikes.',
      'Lack of automated off-site backups or tested recovery procedures.',
      'Manual FTP uploads causing broken deployments.'
    ],
    deliverables: [
      'Cloud/VPS or edge hosting architecture setup',
      'Automated daily backups and restore verification',
      'SSL/TLS configuration and firewall hardening',
      'Git-based deployment pipelines'
    ],
    benefits: [
      'Predictable uptime and faster time-to-first-byte globally.',
      'Peace of mind with automated, versioned backups.',
      'Clean separation between staging and production environments.'
    ],
    useCases: [
      'High-traffic websites moving off shared hosting',
      'Custom web applications requiring managed cloud VPS environments',
      'Global static deployments via GitHub Pages or Cloudflare Pages'
    ],
    visualType: 'infra-nodes',
    faqs: [
      {
        q: 'Which cloud and hosting providers do you work with?',
        a: 'We work with Cloudflare, GitHub Pages, AWS, DigitalOcean, and Hetzner depending on workload, budget, and regional latency requirements.'
      },
      {
        q: 'Will we have full administrative access to our servers?',
        a: 'Yes. Infrastructure is provisioned under your organization’s accounts so you retain full ownership.'
      }
    ],
    related: ['domain-hosting-business-email', 'cybersecurity', 'website-maintenance']
  },
  {
    slug: 'domain-hosting-business-email',
    division: 'cloud-digital-infrastructure',
    title: 'Domain, Hosting & Business Email',
    shortTitle: 'Domains & Email',
    metaDesc: 'DNS management, domain configuration, reliable web hosting, and authenticated business email (SPF, DKIM, DMARC).',
    heroLead: 'Clean domain management, dependable hosting, and business email that actually reaches inboxes.',
    intro: 'Misconfigured DNS records and unauthenticated email domains silently hurt credibility and deliverability. We handle domain transfers, DNS architecture, fast hosting, and professional email setup (Google Workspace or Microsoft 365) with proper SPF, DKIM, and DMARC authentication.',
    problems: [
      'Business emails landing in customers’ spam folders.',
      'Confusion over where domains, DNS, and hosting renewals are managed.',
      'Downtime during domain or hosting migrations.'
    ],
    deliverables: [
      'Zero-downtime DNS & domain migration planning',
      'Google Workspace or Microsoft 365 business email setup',
      'SPF, DKIM, and DMARC email authentication records',
      'SSL certificate and clean redirect rules (www / apex / HTTPS)'
    ],
    benefits: [
      'Higher email deliverability and protection against domain spoofing.',
      'Organized, documented DNS records in one place.',
      'Professional @yourdomain.com communication from day one.'
    ],
    useCases: [
      'New companies launching their domain and team email',
      'Businesses migrating away from unreliable shared hosting',
      'Organizations fixing email deliverability and DNS hygiene'
    ],
    visualType: 'dns-matrix',
    faqs: [
      {
        q: 'Can you migrate our email without losing historical messages?',
        a: 'Yes. We plan staged mailbox migrations so existing emails, folders, and contacts transfer cleanly.'
      },
      {
        q: 'Why do SPF, DKIM, and DMARC matter?',
        a: 'Major inbox providers require them to verify that emails sent from your domain are legitimate, preventing spoofing and spam filtering.'
      }
    ],
    related: ['cloud-server-solutions', 'cybersecurity', 'website-maintenance']
  },
  {
    slug: 'api-integrations',
    division: 'cloud-digital-infrastructure',
    title: 'API & Third-party Integrations',
    shortTitle: 'API Integrations',
    metaDesc: 'Reliable REST, GraphQL, and webhook integrations connecting payment, shipping, ERP, and messaging platforms.',
    heroLead: 'Connect payment gateways, logistics partners, CRMs, and internal systems cleanly.',
    intro: 'Modern businesses run on specialized services—payment processors, courier APIs, accounting software, and messaging gateways. We build clean, well-documented integration layers with proper authentication, rate-limit handling, and webhook verification.',
    problems: [
      'Fragile point-to-point scripts that break silently when an API updates.',
      'Manual CSV exports and imports between sales and accounting teams.',
      'Unverified webhooks creating duplicate or inconsistent records.'
    ],
    deliverables: [
      'API integration architecture and data mapping',
      'Secure credential handling and webhook signature verification',
      'Error logging, idempotency, and retry handling',
      'Integration test suite and maintenance notes'
    ],
    benefits: [
      'Real-time data consistency across business tools.',
      'Reduced manual reconciliation at month-end.',
      'Clean abstraction so future provider swaps are straightforward.'
    ],
    useCases: [
      'Payment gateway + invoicing + order fulfilment sync',
      'Shipping carrier tracking updates pushed to customer portals',
      'WhatsApp Business API and transactional email triggers'
    ],
    visualType: 'api-bridge',
    faqs: [
      {
        q: 'Can you integrate legacy software that only supports CSV or older APIs?',
        a: 'Yes. We can build scheduled bridge workers that parse structured exports or wrap older SOAP/REST endpoints cleanly.'
      },
      {
        q: 'How do you handle API keys and secrets?',
        a: 'Secrets are always stored in server-side environment variables or secret managers—never exposed in frontend JavaScript.'
      }
    ],
    related: ['business-automation', 'ecommerce-development', 'custom-software']
  },
  {
    slug: 'cybersecurity',
    division: 'cloud-digital-infrastructure',
    title: 'Cybersecurity & Website Protection',
    shortTitle: 'Cybersecurity',
    metaDesc: 'Website security hardening, CSP headers, dependency audits, access control reviews, and malware recovery.',
    heroLead: 'Practical security hardening to protect your websites, domains, and customer trust.',
    intro: 'Most website compromises happen through outdated plugins, weak access controls, or missing security headers—not sophisticated zero-day attacks. We audit and harden your web properties, configure Content Security Policy (CSP) and HTTPS headers, enforce least-privilege access, and establish clean recovery procedures.',
    problems: [
      'Outdated CMS plugins or third-party scripts introducing vulnerabilities.',
      'Missing HTTP security headers and exposed administrative endpoints.',
      'No clear incident-response or backup-restore plan.'
    ],
    deliverables: [
      'Website & hosting security posture audit',
      'HTTP security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy)',
      'Access control, 2FA, and dependency vulnerability cleanup',
      'Backup & incident recovery checklist'
    ],
    benefits: [
      'Dramatically reduced attack surface for common automated exploits.',
      'Stronger protection for visitor sessions and enquiry data.',
      'Clear visibility into third-party scripts running on your site.'
    ],
    useCases: [
      'Hardening business websites and e-commerce storefronts',
      'Cleaning and securing previously compromised sites',
      'Pre-launch security review for new web applications'
    ],
    visualType: 'security-shield',
    faqs: [
      {
        q: 'Why is a static website inherently more secure than a traditional CMS?',
        a: 'Static sites have no live database or server-side plugin runtime to exploit. Combined with HTTPS and strict security headers, they eliminate most common web attack vectors.'
      },
      {
        q: 'Do you perform full enterprise penetration testing?',
        a: 'We focus on practical web application hardening, configuration audits, and dependency hygiene; for regulated compliance audits, we coordinate with specialized external auditors.'
      }
    ],
    related: ['cloud-server-solutions', 'website-maintenance', 'domain-hosting-business-email']
  },
  {
    slug: 'website-maintenance',
    division: 'growth-digital-care',
    title: 'Website Maintenance & Technical Support',
    shortTitle: 'Maintenance & Support',
    metaDesc: 'Ongoing website updates, uptime monitoring, performance checks, and dependable technical support.',
    heroLead: 'Consistent technical care so your website stays fast, secure, and up to date.',
    intro: 'Websites are living assets. Browsers update, content evolves, and dependencies age. Our maintenance and technical support service gives you a reliable engineering partner to handle content updates, security patches, uptime checks, and incremental improvements.',
    problems: [
      'No one available when a layout breaks or an SSL certificate needs attention.',
      'Pages gradually slowing down as unoptimized images or scripts accumulate.',
      'Simple text or landing-page updates taking weeks.'
    ],
    deliverables: [
      'Scheduled backups and dependency/security updates',
      'Uptime and Core Web Vitals health checks',
      'Content, landing page, and asset updates',
      'Direct technical support channel with clear turnaround'
    ],
    benefits: [
      'Predictable site reliability without hiring a full-time developer.',
      'Continuous performance hygiene rather than periodic emergencies.',
      'A partner who already knows your codebase and hosting setup.'
    ],
    useCases: [
      'Growing companies publishing regular case studies and product updates',
      'E-commerce teams needing dependable technical backup',
      'Businesses inheriting an older site that needs steady stabilization'
    ],
    visualType: 'care-pulse',
    faqs: [
      {
        q: 'Do you maintain websites built by other agencies?',
        a: 'Yes, after an initial code and hosting audit so we can document the setup and flag any immediate risks.'
      },
      {
        q: 'Can maintenance include small feature additions?',
        a: 'Yes. Routine updates and minor enhancements are handled smoothly under an ongoing support arrangement.'
      }
    ],
    related: ['web-development', 'cybersecurity', 'seo-optimization']
  },
  {
    slug: 'seo-optimization',
    division: 'growth-digital-care',
    title: 'SEO & Website Optimization',
    shortTitle: 'SEO & Performance',
    metaDesc: 'Technical SEO, structured data, site speed optimization, and clean information architecture for sustainable search visibility.',
    heroLead: 'Technical search foundations and speed optimization—without keyword stuffing or hollow promises.',
    intro: 'Search engines reward websites that are fast, clearly structured, and genuinely helpful to visitors. We focus on technical SEO fundamentals: clean URL architecture, semantic headings, structured JSON-LD schema, XML sitemaps, internal linking, and Core Web Vitals performance.',
    problems: [
      'Important service pages failing to index cleanly or competing with each other.',
      'Slow mobile rendering hurting both user experience and search visibility.',
      'Missing structured data, canonical tags, and clean metadata.'
    ],
    deliverables: [
      'Technical SEO & site-speed audit',
      'Metadata, canonical, sitemap, and robots.txt implementation',
      'JSON-LD structured data (Organization, Service, BreadcrumbList)',
      'Core Web Vitals asset & script optimization'
    ],
    benefits: [
      'Clean crawlability for Google Search Console and international search.',
      'Faster page loads that improve both organic discovery and conversion.',
      'Transparent, sustainable practices aligned with search guidelines.'
    ],
    useCases: [
      'New websites launching with a complete technical SEO foundation',
      'Existing sites migrating domains or restructuring URLs without losing equity',
      'Regional and international businesses targeting multi-market search'
    ],
    visualType: 'seo-structure',
    faqs: [
      {
        q: 'Do you guarantee first-page Google rankings?',
        a: 'No reputable technical team can guarantee specific rankings, as search algorithms and competition constantly evolve. We guarantee sound technical foundations, clean structure, and measurable speed improvements.'
      },
      {
        q: 'Do you configure Google Search Console readiness?',
        a: 'Yes. We prepare clean XML sitemaps, canonical URLs, and robots.txt so you can verify and monitor indexing directly in Search Console.'
      }
    ],
    related: ['web-development', 'digital-marketing', 'website-maintenance']
  },
  {
    slug: 'branding-graphic-design',
    division: 'growth-digital-care',
    title: 'Graphic Design & Branding',
    shortTitle: 'Branding & Design',
    metaDesc: 'Visual identity systems, brand guidelines, pitch decks, and digital collateral designed for clarity and consistency.',
    heroLead: 'Cohesive visual identities and digital collateral that make your company recognizable.',
    intro: 'A strong brand system gives every touchpoint—your website, proposals, social channels, and product UI—a unified voice. We craft clean visual guidelines, typography pairings, colour systems, presentation decks, and digital marketing graphics.',
    problems: [
      'Inconsistent visuals across website, pitch decks, and social posts.',
      'Generic stock templates that make an established business look interchangeable.',
      'Lack of clear brand guidelines for internal teams or external vendors.'
    ],
    deliverables: [
      'Visual identity refinement (colour, typography, graphic language)',
      'Brand guidelines document for digital and print use',
      'Presentation deck and proposal templates',
      'Social media and campaign graphic templates'
    ],
    benefits: [
      'Immediate visual credibility with enterprise and international clients.',
      'Faster collateral creation using reusable, on-brand templates.',
      'Seamless alignment between brand identity and digital UI.'
    ],
    useCases: [
      'Startups preparing for investor or enterprise sales conversations',
      'Established businesses modernizing an outdated visual identity',
      'Product launches requiring cohesive campaign assets'
    ],
    visualType: 'brand-grid',
    faqs: [
      {
        q: 'Can you refine an existing brand without throwing away our logo?',
        a: 'Yes. We frequently build modern typography, colour, and layout systems around an existing company logo.'
      },
      {
        q: 'What file formats do we receive?',
        a: 'You receive editable source files alongside web-ready SVG, PNG, and PDF exports.'
      }
    ],
    related: ['ui-ux-design', 'digital-marketing', 'web-development']
  },
  {
    slug: 'digital-marketing',
    division: 'growth-digital-care',
    title: 'Digital Marketing & Social Media',
    shortTitle: 'Digital Marketing',
    metaDesc: 'Structured digital campaigns, landing pages, and brand-consistent social media presence for B2B and D2C growth.',
    heroLead: 'Clear messaging, dedicated campaign landing pages, and consistent digital presence.',
    intro: 'Effective digital marketing starts with clear positioning and a fast landing experience—not noise. We help businesses plan structured campaigns, design conversion-focused landing pages, and maintain a cohesive social media presence across LinkedIn and Instagram.',
    problems: [
      'Sending paid or organic traffic to generic homepages that do not convert.',
      'Irregular social posting with disconnected messaging.',
      'Difficulty aligning marketing visuals with product and sales teams.'
    ],
    deliverables: [
      'Campaign landing page design and copy structure',
      'Social media content calendar and visual templates',
      'Channel setup and messaging alignment for LinkedIn & Instagram',
      'Enquiry funnel optimization'
    ],
    benefits: [
      'Higher relevance between campaign messaging and landing pages.',
      'Consistent, trustworthy brand presence across channels.',
      'Clearer enquiry quality rather than vanity impressions.'
    ],
    useCases: [
      'B2B service launches and LinkedIn thought-leadership presence',
      'Seasonal e-commerce product campaigns',
      'New market entry for regional and international brands'
    ],
    visualType: 'campaign-funnel',
    faqs: [
      {
        q: 'Do you build dedicated landing pages for campaigns?',
        a: 'Yes. Dedicated landing pages tailored to a specific offer or audience consistently outperform sending visitors to a general homepage.'
      },
      {
        q: 'Can you work alongside our internal marketing lead?',
        a: 'Yes. We often handle landing page engineering, visual assets, and technical setup in partnership with in-house marketers.'
      }
    ],
    related: ['branding-graphic-design', 'seo-optimization', 'web-development']
  },
  {
    slug: 'digital-transformation-consulting',
    division: 'growth-digital-care',
    title: 'Digital Transformation & Technology Consulting',
    shortTitle: 'Tech Consulting',
    metaDesc: 'Practical technology roadmaps, vendor evaluation, architecture reviews, and AI readiness consulting for growing businesses.',
    heroLead: 'Clear, unbiased technology decisions before you commit budget to software or vendors.',
    intro: 'Choosing the right stack, deciding between build vs. buy, or planning an AI integration can save months of wasted effort. We act as a practical technology advisor—auditing your current systems, identifying bottlenecks, and delivering an actionable roadmap.',
    problems: [
      'Uncertainty over whether to buy off-the-shelf SaaS or commission custom software.',
      'Rising software subscriptions with overlapping features and poor adoption.',
      'Pressure to "adopt AI" without a clear operational use case.'
    ],
    deliverables: [
      'Current-state systems & workflow audit',
      'Build vs. buy and vendor evaluation matrix',
      'Phased technical roadmap with realistic scope estimates',
      'Architecture review for existing web or software projects'
    ],
    benefits: [
      'Avoid costly platform mistakes before engineering begins.',
      'Clear prioritization of high-impact operational improvements.',
      'Plain-English recommendations tailored to business goals.'
    ],
    useCases: [
      'Founders planning a new digital product or platform migration',
      'SMEs consolidating fragmented operations tools',
      'Leadership teams evaluating practical AI and automation opportunities'
    ],
    visualType: 'roadmap-timeline',
    faqs: [
      {
        q: 'Can we engage Actorly Systems for consulting before committing to a build?',
        a: 'Yes. Many clients start with a focused discovery and roadmap engagement before deciding on implementation.'
      },
      {
        q: 'Do you recommend specific vendors only because of partnerships?',
        a: 'No. Our recommendations are based on your operational requirements, budget, and long-term maintainability.'
      }
    ],
    related: ['custom-software', 'ai-solutions', 'business-automation']
  }
];

export function getDivisionBySlug(slug) {
  return DIVISIONS.find((d) => d.slug === slug);
}

export function getServiceBySlug(slug) {
  return SERVICES.find((s) => s.slug === slug);
}
