export interface NavItem {
  label: string;
  href: string;
}

export interface SolutionNavLink {
  num: string;
  label: string;
  description: string;
  href: string;
}

export interface ServiceNavLink {
  label: string;
  href: string;
  division: string;
}

export const SITE_INFO = {
  name: 'Actorly Systems',
  tagline: 'Where Technology Meets Intelligence.',
  description:
    'We build smart software, AI agents, and scalable web apps—helping businesses evolve with practical engineering and automation.',
  email: 'actorlysystems@gmail.com',
  phoneDisplay: '+91 9699688530',
  phoneHref: 'tel:+919699688530',
  whatsappHref: 'https://wa.me/919699688530',
  instagramHref: 'https://www.instagram.com/actorlysystems/',
  formSubmitAction: 'https://formsubmit.co/actorlysystems@gmail.com',
  copyright: '© 2026 Actorly Systems. All rights reserved.',
};

export const SOLUTION_NAV_LINKS: SolutionNavLink[] = [
  {
    num: '01',
    label: 'Digital Experiences',
    description: 'Websites, e-commerce & UI/UX systems',
    href: '/solutions/digital-experiences/',
  },
  {
    num: '02',
    label: 'AI & Intelligent Solutions',
    description: 'Assistants, RAG knowledge & AI workflows',
    href: '/solutions/ai-intelligent-solutions/',
  },
  {
    num: '03',
    label: 'Business Systems & Automation',
    description: 'Internal portals & workflow automation',
    href: '/solutions/business-systems-automation/',
  },
  {
    num: '04',
    label: 'Mobile & Application Development',
    description: 'iOS, Android & cross-platform apps',
    href: '/solutions/mobile-applications/',
  },
  {
    num: '05',
    label: 'Cloud & Digital Infrastructure',
    description: 'Cloud servers, APIs, email & security',
    href: '/solutions/cloud-digital-infrastructure/',
  },
  {
    num: '06',
    label: 'Growth & Digital Care',
    description: 'SEO, maintenance, brand & consulting',
    href: '/solutions/growth-digital-care/',
  },
];

export const SERVICE_NAV_LINKS: ServiceNavLink[] = [
  { label: 'Web Development', href: '/services/web-development/', division: 'Digital Experiences' },
  { label: 'E-commerce', href: '/services/ecommerce-development/', division: 'Digital Experiences' },
  { label: 'UI/UX Design', href: '/services/ui-ux-design/', division: 'Digital Experiences' },
  { label: 'AI Solutions', href: '/services/ai-solutions/', division: 'AI & Intelligent Solutions' },
  { label: 'Business Automation', href: '/services/business-automation/', division: 'Business Systems' },
  { label: 'Custom Software', href: '/services/custom-software/', division: 'Business Systems' },
  { label: 'Mobile Apps', href: '/services/mobile-app-development/', division: 'Mobile & Applications' },
  { label: 'Cloud & Servers', href: '/services/cloud-server-solutions/', division: 'Cloud & Infrastructure' },
  { label: 'Domains & Email', href: '/services/domain-hosting-business-email/', division: 'Cloud & Infrastructure' },
  { label: 'API Integrations', href: '/services/api-integrations/', division: 'Cloud & Infrastructure' },
  { label: 'Cybersecurity', href: '/services/cybersecurity/', division: 'Cloud & Infrastructure' },
  { label: 'Maintenance & Support', href: '/services/website-maintenance/', division: 'Growth & Digital Care' },
  { label: 'SEO & Performance', href: '/services/seo-optimization/', division: 'Growth & Digital Care' },
  { label: 'Branding & Design', href: '/services/branding-graphic-design/', division: 'Growth & Digital Care' },
  { label: 'Digital Marketing', href: '/services/digital-marketing/', division: 'Growth & Digital Care' },
  { label: 'Tech Consulting', href: '/services/digital-transformation-consulting/', division: 'Growth & Digital Care' },
];
