/**
 * Actorly Systems — Centralized Site Configuration
 * Replace placeholder values with verified company details before production launch.
 * Any optional field left empty ('') or marked with 'PLACEHOLDER_' will be hidden or
 * safely routed to the fallback contact experience.
 */
export const SITE_CONFIG = {
  companyName: 'Actorly Systems',
  tagline: 'Where Technology Meets Intelligence.',
  summary: 'Where Technology Meets Intelligence. We build smart software, AI agents, and scalable web apps. Ready to upgrade? Let’s talk.',
  domain: 'https://actorlysystems.space',
  copyrightYear: 2026,

  // Verified Contact Details
  email: 'actorlysystems@gmail.com',
  phone: '+91 9699688530',
  whatsapp: '919699688530',

  // Verified Social Profiles (leave empty string '' until verified URL is ready)
  social: {
    linkedin: '', // e.g. 'https://www.linkedin.com/company/actorly-systems/'
    instagram: 'https://www.instagram.com/actorlysystems/'
  },

  // Configurable Asset Paths (relative to site root)
  assets: {
    logoMain: 'assets/logos/actorly-logo-transparent.png',
    logoLight: 'assets/logos/actorly-logo-dark-background.png',
    logoDark: 'assets/logos/actorly-logo-light-background.png',
    favicon: 'assets/logos/favicon-32.png',
    ogImage: 'assets/logos/actorly-logo-light-background.png'
  },

  // External Static Form Endpoint (routes submissions to actorlysystems@gmail.com)
  // First submission triggers a one-time activation email to actorlysystems@gmail.com.
  form: {
    endpoint: 'https://formsubmit.co/ajax/actorlysystems@gmail.com',
    providerName: 'FormSubmit'
  }
};
