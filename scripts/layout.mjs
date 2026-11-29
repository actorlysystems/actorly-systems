import { DIVISIONS, SERVICES } from '../data/services.js';

export const DOMAIN = 'https://actorlysystems.space';

export function prefix(depth) {
  if (depth === 0) return './';
  return '../'.repeat(depth);
}

export function renderHead({ title, description, canonicalPath, depth = 0, jsonLd = [] }) {
  const p = prefix(depth);
  const canonicalUrl = `${DOMAIN}${canonicalPath}`;

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Actorly Systems',
    url: DOMAIN,
    logo: `${DOMAIN}/assets/logos/actorly-logo-transparent.png`,
    email: 'actorlysystems@gmail.com',
    telephone: '+91 9699688530',
    sameAs: ['https://www.instagram.com/actorlysystems/'],
    description:
      'Where Technology Meets Intelligence. We build smart software, AI agents, and scalable web apps. Ready to upgrade? Let’s talk.'
  };

  const schemas = [orgSchema, ...jsonLd]
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join('\n  ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${canonicalUrl}">
  <meta name="robots" content="index, follow">
  <meta name="theme-color" content="#F8F8F5">

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Actorly Systems">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${DOMAIN}/assets/logos/actorly-logo-light-background.png">

  <!-- X / Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${DOMAIN}/assets/logos/actorly-logo-light-background.png">

  <link rel="icon" type="image/x-icon" href="${p}favicon.ico">
  <link rel="icon" type="image/png" sizes="32x32" href="${p}assets/logos/favicon-32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="${p}assets/logos/favicon-16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="${p}assets/logos/favicon-180.png">

  <!-- Typography -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700&display=swap" rel="stylesheet">

  <!-- Styles -->
  <link rel="stylesheet" href="${p}css/tailwind.min.css">
  <link rel="stylesheet" href="${p}css/variables.css">
  <link rel="stylesheet" href="${p}css/main.css">
  <link rel="stylesheet" href="${p}css/components.css">
  <link rel="stylesheet" href="${p}css/animations.css">
  <link rel="stylesheet" href="${p}css/responsive.css">

  ${schemas}
</head>`;
}

export function renderHeader({ activeNav = '', depth = 0 }) {
  const p = prefix(depth);
  const current = (key) => (activeNav === key ? ' aria-current="page"' : '');

  const divisionLinks = DIVISIONS.map(
    (d) => `<a class="dropdown-link" href="${p}solutions/${d.slug}/">
        <span class="dropdown-link__title">${d.title}</span>
        <span class="dropdown-link__desc">${d.shortDesc}</span>
      </a>`
  ).join('\n');

  const serviceLinks = SERVICES.map(
    (s) => `<a class="dropdown-link" href="${p}services/${s.slug}/">
        <span class="dropdown-link__title">${s.shortTitle}</span>
      </a>`
  ).join('\n');

  const mobileSolutionLinks = DIVISIONS.map(
    (d) => `<a class="mobile-sublink" href="${p}solutions/${d.slug}/">${d.title}</a>`
  ).join('\n');

  const mobileServiceLinks = SERVICES.map(
    (s) => `<a class="mobile-sublink" href="${p}services/${s.slug}/">${s.shortTitle}</a>`
  ).join('\n');

  return `<a class="skip-link" href="#main-content">Skip to main content</a>

  <header class="site-header" role="banner">
    <div class="container header-inner">
      <a class="brand-link" href="${p}" aria-label="Actorly Systems Home">
        <img class="brand-logo" src="${p}assets/logos/actorly-logo-transparent.png" alt="Actorly Systems" width="160" height="40" style="height: 36px; width: auto;">
      </a>

      <nav class="desktop-nav" aria-label="Primary navigation">
        <div class="nav-item">
          <a class="nav-link" href="${p}about/"${current('about')}>About</a>
        </div>

        <div class="nav-item" data-dropdown>
          <button class="nav-trigger" type="button" aria-expanded="false" aria-controls="dropdown-solutions">
            Solutions <i data-lucide="chevron-down" aria-hidden="true"></i>
          </button>
          <div class="nav-dropdown" id="dropdown-solutions">
            <div class="dropdown-grid">
              ${divisionLinks}
            </div>
            <div class="dropdown-footer">
              <a class="text-link" href="${p}solutions/">All 6 Solution Divisions <i data-lucide="arrow-right" aria-hidden="true"></i></a>
              <a class="text-link" href="${p}ai-solutions/">AI Experience <i data-lucide="arrow-right" aria-hidden="true"></i></a>
            </div>
          </div>
        </div>

        <div class="nav-item" data-dropdown>
          <button class="nav-trigger" type="button" aria-expanded="false" aria-controls="dropdown-services">
            Services <i data-lucide="chevron-down" aria-hidden="true"></i>
          </button>
          <div class="nav-dropdown nav-dropdown--wide" id="dropdown-services">
            <div class="dropdown-grid dropdown-grid--3">
              ${serviceLinks}
            </div>
            <div class="dropdown-footer">
              <a class="text-link" href="${p}services/">View all 16 Services <i data-lucide="arrow-right" aria-hidden="true"></i></a>
              <a class="text-link" href="${p}contact/">Discuss Your Requirements <i data-lucide="arrow-right" aria-hidden="true"></i></a>
            </div>
          </div>
        </div>

        <div class="nav-item">
          <a class="nav-link" href="${p}work/"${current('work')}>Our Work</a>
        </div>

        <div class="nav-item">
          <a class="nav-link" href="${p}contact/"${current('contact')}>Contact</a>
        </div>
      </nav>

      <div class="header-actions">
        <a class="btn btn--primary btn--sm header-cta btn-magnetic" href="${p}contact/">Let's Talk</a>
        <button class="mobile-menu-btn" type="button" data-mobile-open aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
          <i data-lucide="menu" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
    <div class="mobile-drawer__top">
      <a class="brand-link" href="${p}" aria-label="Actorly Systems Home">
        <img class="brand-logo" src="${p}assets/logos/actorly-logo-transparent.png" alt="Actorly Systems" width="160" height="40" style="height: 36px; width: auto;">
      </a>
      <button class="mobile-menu-btn" type="button" data-mobile-close aria-label="Close navigation menu">
        <i data-lucide="x" aria-hidden="true"></i>
      </button>
    </div>

    <nav class="mobile-drawer__nav" aria-label="Mobile navigation">
      <a class="mobile-nav-link" href="${p}">Home</a>
      <a class="mobile-nav-link" href="${p}about/">About</a>
      <a class="mobile-nav-link" href="${p}solutions/">Solutions</a>
      <div class="mobile-sublinks">
        ${mobileSolutionLinks}
      </div>
      <a class="mobile-nav-link" href="${p}services/">Services</a>
      <div class="mobile-sublinks">
        ${mobileServiceLinks}
      </div>
      <a class="mobile-nav-link" href="${p}ai-solutions/">AI Solutions</a>
      <a class="mobile-nav-link" href="${p}work/">Our Work</a>
      <a class="mobile-nav-link" href="${p}contact/">Contact</a>
    </nav>

    <div style="padding-top: 1rem;">
      <a class="btn btn--primary" style="width: 100%;" href="${p}contact/">Let's Talk</a>
    </div>
  </div>`;
}

export function renderFooter({ depth = 0 }) {
  const p = prefix(depth);
  return `<footer class="site-footer" role="contentinfo">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand-link" href="${p}" aria-label="Actorly Systems Home" style="margin-bottom: 1rem; display: inline-flex;">
            <img class="brand-logo" src="${p}assets/logos/actorly-logo-dark-background.png" alt="Actorly Systems" width="160" height="40" style="height: 38px; width: auto;">
          </a>
          <p style="font-size: var(--text-sm); color: var(--color-dark-ink-secondary); max-width: 32ch; margin-bottom: 1.25rem;">
            Where Technology Meets Intelligence. We build smart software, AI agents, and scalable web apps. Ready to upgrade? Let’s talk.
          </p>
          <a class="btn btn--dark-primary btn--sm" href="${p}contact/">Let's Talk</a>
        </div>

        <div>
          <h2 class="footer-heading">Company</h2>
          <ul class="footer-links">
            <li><a href="${p}">Home</a></li>
            <li><a href="${p}about/">About</a></li>
            <li><a href="${p}ai-solutions/">AI Solutions</a></li>
            <li><a href="${p}work/">Our Work</a></li>
            <li><a href="${p}contact/">Contact</a></li>
          </ul>
        </div>

        <div>
          <h2 class="footer-heading">Solutions</h2>
          <ul class="footer-links">
            ${DIVISIONS.map((d) => `<li><a href="${p}solutions/${d.slug}/">${d.title}</a></li>`).join('\n            ')}
          </ul>
        </div>

        <div>
          <h2 class="footer-heading">Core Services</h2>
          <ul class="footer-links">
            <li><a href="${p}services/web-development/">Web Development</a></li>
            <li><a href="${p}services/ecommerce-development/">E-commerce Development</a></li>
            <li><a href="${p}services/ai-solutions/">AI Solutions</a></li>
            <li><a href="${p}services/business-automation/">Business Automation</a></li>
            <li><a href="${p}services/custom-software/">Custom Software</a></li>
            <li><a href="${p}services/">All 16 Services</a></li>
          </ul>
        </div>

        <div>
          <h2 class="footer-heading">Connect</h2>
          <ul class="footer-links">
            <li><a data-config="email" href="mailto:actorlysystems@gmail.com">actorlysystems@gmail.com</a></li>
            <li data-config-wrap="phone"><a data-config="phone" href="tel:+919699688530">+91 9699688530</a></li>
            <li data-config-wrap="whatsapp"><a data-config="whatsapp" href="https://wa.me/919699688530" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li data-config-social="linkedin" hidden><a data-config-social="linkedin" href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li data-config-social="instagram"><a data-config-social="instagram" href="https://www.instagram.com/actorlysystems/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p style="margin: 0;">&copy; <span data-config="year">2026</span> Actorly Systems. All rights reserved.</p>
        <div class="footer-legal">
          <a href="${p}privacy-policy/">Privacy Policy</a>
          <a href="${p}terms-and-conditions/">Terms &amp; Conditions</a>
        </div>
      </div>
    </div>
  </footer>

  <script defer src="${p}js/vendor/lucide.min.js"></script>
  <script defer src="${p}js/vendor/gsap.min.js"></script>
  <script defer src="${p}js/vendor/ScrollTrigger.min.js"></script>
  <script type="module" src="${p}js/main.js"></script>
</body>
</html>`;
}

export function renderServiceVisual(visualType, title) {
  return `<div class="surface-card" style="background-color: var(--color-charcoal); color: var(--color-dark-ink); border-color: var(--color-dark-border);">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.25rem; font-family:var(--font-mono); font-size:0.75rem; color:var(--color-dark-ink-muted);">
      <span>SYSTEM ARCHITECTURE // ${visualType.toUpperCase()}</span>
      <span class="badge badge--teal">Blueprint</span>
    </div>
    <svg viewBox="0 0 480 260" width="480" height="260" role="img" aria-label="Architectural diagram for ${title}" style="width:100%; height:auto;">
      <rect x="1" y="1" width="478" height="258" rx="12" fill="#1F2422" stroke="rgba(248,248,245,0.12)"/>
      <g stroke="rgba(248,248,245,0.12)" stroke-width="1">
        <line x1="160" y1="0" x2="160" y2="260"/>
        <line x1="320" y1="0" x2="320" y2="260"/>
        <line x1="0" y1="130" x2="480" y2="130"/>
      </g>
      <rect x="36" y="42" width="110" height="58" rx="8" fill="#171B1A" stroke="#5B8F88" stroke-width="1.5"/>
      <text x="52" y="76" fill="#F8F8F5" font-family="Inter, sans-serif" font-size="12" font-weight="600">Discovery</text>
      <rect x="185" y="42" width="110" height="58" rx="8" fill="#171B1A" stroke="rgba(248,248,245,0.28)"/>
      <text x="205" y="76" fill="#F8F8F5" font-family="Inter, sans-serif" font-size="12" font-weight="600">Architecture</text>
      <rect x="334" y="42" width="110" height="58" rx="8" fill="#171B1A" stroke="rgba(248,248,245,0.28)"/>
      <text x="355" y="76" fill="#F8F8F5" font-family="Inter, sans-serif" font-size="12" font-weight="600">Engineering</text>
      <path d="M146 71 H185 M295 71 H334" stroke="#5B8F88" stroke-width="1.5" stroke-dasharray="4 4"/>
      <rect x="108" y="156" width="264" height="64" rx="10" fill="rgba(91,143,136,0.16)" stroke="#5B8F88"/>
      <text x="140" y="193" fill="#F8F8F5" font-family="Inter, sans-serif" font-size="13" font-weight="600">Production Delivery &amp; Long-Term Care</text>
    </svg>
  </div>`;
}
