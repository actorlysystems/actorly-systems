export interface CapabilityItem {
  num: string;
  title: string;
  description: string;
  href: string;
  iconName: 'globe' | 'cpu' | 'workflow' | 'smartphone' | 'cloud' | 'trending-up';
}

export interface ProcessStage {
  num: string;
  title: string;
  description: string;
  iconName: 'search' | 'compass' | 'pen-tool' | 'code-2' | 'shield-check' | 'rocket' | 'heart-handshake';
}

export interface WhyPillar {
  num: string;
  title: string;
  description: string;
  iconName: 'layers' | 'target' | 'message-square' | 'wrench';
}

export const HOME_CONTENT = {
  hero: {
    eyebrow: 'WHERE TECHNOLOGY MEETS INTELLIGENCE',
    headlineLine1: 'Technology that moves',
    headlineLine2: 'your business forward.',
    lead: 'We build smart software, AI agents, and scalable web apps—helping businesses evolve with practical engineering and automation. Ready to upgrade? Let’s talk.',
    primaryCta: { label: 'Start a Project', href: '/contact/' },
    secondaryCta: { label: 'Explore Our Solutions', href: '/solutions/' },
  },
  about: {
    eyebrow: 'WHO WE ARE',
    heading: 'A Complete Technology Partner for Modern Businesses.',
    paragraphs: [
      'Actorly Systems helps businesses build, improve, and manage their digital capabilities—combining clean software engineering, practical AI integrations, and dependable infrastructure.',
      'We work with startups, established enterprises, e-commerce brands, and international teams who want thoughtful systems rather than fragmented templates or short-lived hype. Every engagement is structured around clarity, maintainability, and measurable business utility.',
    ],
    cta: { label: 'About Actorly Systems', href: '/about/' },
  },
  capabilities: {
    eyebrow: 'CAPABILITIES',
    heading: 'Sixteen specialized disciplines, organized around business outcomes.',
  },
  solutions: {
    eyebrow: 'SOLUTIONS',
    heading: 'Six divisions built to work together.',
    cta: { label: 'View All Solutions', href: '/solutions/' },
  },
  work: {
    eyebrow: 'SELECTED WORK',
    heading: 'Concept architectures & system blueprints.',
    intro: 'Every concept project below is an internal engineering prototype demonstrating how we structure real-world solutions.',
    cta: { label: 'Explore Our Work', href: '/work/' },
  },
  ai: {
    eyebrow: 'AI & INTELLIGENT TECHNOLOGY',
    heading: 'Practical AI. Real Business Impact.',
    subtitle: 'Practical AI integrated into real business workflows.',
    copy: 'We integrate proven AI platforms into websites, WhatsApp support channels, internal knowledge bases, and lead qualification pipelines—always with clear guardrails and human escalation.',
    bullets: [
      'Website & WhatsApp AI customer support assistants',
      'Retrieval-grounded internal knowledge search',
      'Automated lead qualification & document processing',
      'Honest simulation & transparent API boundaries',
    ],
    cta: { label: 'Explore AI Solutions', href: '/ai-solutions/' },
  },
  process: {
    eyebrow: 'OUR APPROACH',
    heading: 'Seven disciplined steps from discovery to long-term care.',
    intro: 'Every engagement follows a transparent engineering cadence—so scope, design, testing, and post-launch support stay predictable.',
  },
  why: {
    eyebrow: 'WHY ACTORLY SYSTEMS',
    heading: 'Built for businesses that value clarity over noise.',
  },
  contactBanner: {
    eyebrow: 'START A CONVERSATION',
    heading: "Have Something in Mind? Let's Build It.",
    copy: 'Share your requirements for a custom website, AI integration, software system, or ongoing technical partnership.',
    primaryCta: { label: 'Start a Project', href: '/contact/' },
    secondaryCta: { label: 'Browse 16 Services', href: '/services/' },
  },
};

export const CAPABILITIES_LIST: CapabilityItem[] = [
  {
    num: '01',
    title: 'Digital Experiences',
    description:
      'Custom websites, e-commerce storefronts, and UI/UX systems engineered for speed, accessibility, and conversion clarity.',
    href: '/solutions/digital-experiences/',
    iconName: 'globe',
  },
  {
    num: '02',
    title: 'AI & Intelligent Solutions',
    description:
      'Website and WhatsApp assistants, retrieval-grounded knowledge bases, and document workflows powered by leading AI APIs.',
    href: '/solutions/ai-intelligent-solutions/',
    iconName: 'cpu',
  },
  {
    num: '03',
    title: 'Business Systems & Automation',
    description:
      'Custom internal portals, operational software, and webhook automations that eliminate repetitive manual handoffs.',
    href: '/solutions/business-systems-automation/',
    iconName: 'workflow',
  },
  {
    num: '04',
    title: 'Mobile & Application Development',
    description:
      'Dependable iOS and Android applications built for customer engagement, scheduling, and field operations.',
    href: '/solutions/mobile-applications/',
    iconName: 'smartphone',
  },
  {
    num: '05',
    title: 'Cloud & Digital Infrastructure',
    description:
      'Cloud servers, domain and authenticated business email setup, API integrations, and practical security hardening.',
    href: '/solutions/cloud-digital-infrastructure/',
    iconName: 'cloud',
  },
  {
    num: '06',
    title: 'Growth & Digital Care',
    description:
      'Ongoing maintenance, technical SEO, brand design, digital campaigns, and unbiased technology consulting.',
    href: '/solutions/growth-digital-care/',
    iconName: 'trending-up',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    num: '01',
    title: 'Discover',
    description:
      'Understand business workflows, technical constraints, and measurable objectives before proposing tools.',
    iconName: 'search',
  },
  {
    num: '02',
    title: 'Plan',
    description: 'Define scope, system architecture, milestones, and honest delivery timelines.',
    iconName: 'compass',
  },
  {
    num: '03',
    title: 'Design',
    description: 'Establish typography, layout hierarchy, and interactive states in responsive prototypes.',
    iconName: 'pen-tool',
  },
  {
    num: '04',
    title: 'Develop',
    description: 'Write clean, modular, accessible code with version control and security hygiene.',
    iconName: 'code-2',
  },
  {
    num: '05',
    title: 'Test',
    description: 'Verify cross-browser rendering, mobile performance, keyboard accessibility, and edge cases.',
    iconName: 'shield-check',
  },
  {
    num: '06',
    title: 'Launch',
    description: 'Deploy with canonical SEO, HTTPS, redirects, and monitoring readiness.',
    iconName: 'rocket',
  },
  {
    num: '07',
    title: 'Support',
    description:
      'Provide ongoing maintenance, technical care, and iterative improvements as your business evolves.',
    iconName: 'heart-handshake',
  },
];

export const WHY_PILLARS: WhyPillar[] = [
  {
    num: '01',
    title: 'Unified Technical Expertise',
    description:
      'Web, AI, automation, mobile, and infrastructure engineered to work together seamlessly under one roof.',
    iconName: 'layers',
  },
  {
    num: '02',
    title: 'Business-First Approach',
    description:
      'We recommend custom builds only where they create clear operational utility or commercial value.',
    iconName: 'target',
  },
  {
    num: '03',
    title: 'Transparent Communication',
    description:
      'Plain-English documentation, realistic timelines, and direct access to the engineers building your system.',
    iconName: 'message-square',
  },
  {
    num: '04',
    title: 'Long-Term Maintainability',
    description:
      'Clean repositories, minimal dependencies, and structured support well beyond launch day.',
    iconName: 'wrench',
  },
];
