import { renderHead, renderHeader, renderFooter, renderServiceVisual, DOMAIN } from '../layout.mjs';
import { DIVISIONS, SERVICES, getDivisionBySlug, getServiceBySlug } from '../../data/services.js';
import { PROJECTS } from '../../data/projects.js';

export function buildSolutionsOverview() {
  const head = renderHead({
    title: 'Solutions — Six Technology Divisions | Actorly Systems',
    description:
      'Explore Actorly Systems’ six technology divisions: Digital Experiences, AI & Intelligent Solutions, Business Systems & Automation, Mobile Applications, Cloud Infrastructure, and Growth & Care.',
    canonicalPath: '/solutions/',
    depth: 1,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Solutions', item: `${DOMAIN}/solutions/` }
        ]
      }
    ]
  });

  const cards = DIVISIONS.map((d, i) => {
    const childServices = d.services
      .map((slug) => getServiceBySlug(slug))
      .filter(Boolean)
      .map((s) => `<li><a class="text-link" href="../services/${s.slug}/">${s.title} <i data-lucide="arrow-right" aria-hidden="true"></i></a></li>`)
      .join('\n');

    return `
      <article class="surface-card" data-reveal data-delay="${(i % 2) * 0.06}">
        <span class="badge badge--teal" style="margin-bottom: 1rem;">Division 0${i + 1}</span>
        <h2 class="h3" style="margin-bottom: 0.75rem;">${d.title}</h2>
        <p style="color: var(--color-ink-secondary); margin-bottom: 1.25rem;">${d.overview}</p>
        <ul style="display:flex; flex-direction:column; gap:0.55rem; margin-bottom:1.5rem;">
          ${childServices}
        </ul>
        <a class="btn btn--secondary btn--sm" href="./${d.slug}/">Explore ${d.title}</a>
      </article>`;
  }).join('\n');

  return `${head}
<body>
  ${renderHeader({ activeNav: 'solutions', depth: 1 })}
  <main id="main-content">
    <section class="section section--light" style="padding-top: clamp(3rem, 6vw, 5rem);">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="../">Home</a> <span aria-hidden="true">/</span> <span>Solutions</span>
        </nav>
        <div style="max-width: 760px;" data-reveal>
          <span class="eyebrow" style="margin-bottom: 1rem;">Solutions Architecture</span>
          <h1 class="h1" style="margin-bottom: 1.25rem;">Six divisions designed to cover the full digital lifecycle.</h1>
          <p class="lead">
            Whether you need a high-clarity website, a custom operations portal, or practical AI automation, our six divisions organize 16 specialized capabilities into cohesive engagements.
          </p>
        </div>
      </div>
    </section>

    <hr class="divider">

    <section class="section section--white">
      <div class="container">
        <div class="grid-2">
          ${cards}
        </div>
      </div>
    </section>

    <section class="section section--soft">
      <div class="container" style="text-align: center;" data-reveal>
        <h2 class="h2" style="margin-bottom: 1rem;">Not sure which division fits your project?</h2>
        <p class="lead" style="max-width: 50ch; margin-inline: auto; margin-bottom: 2rem;">
          Share your business goal and we will recommend the right combination of services.
        </p>
        <a class="btn btn--primary btn-magnetic" href="../contact/">Explore Solutions With Us <i data-lucide="arrow-right" aria-hidden="true"></i></a>
      </div>
    </section>
  </main>
  ${renderFooter({ depth: 1 })}
`;
}

export function buildDivisionPage(division) {
  const head = renderHead({
    title: `${division.title} | Solutions — Actorly Systems`,
    description: division.overview,
    canonicalPath: `/solutions/${division.slug}/`,
    depth: 2,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Solutions', item: `${DOMAIN}/solutions/` },
          { '@type': 'ListItem', position: 3, name: division.title, item: `${DOMAIN}/solutions/${division.slug}/` }
        ]
      }
    ]
  });

  const serviceList = division.services
    .map((slug) => getServiceBySlug(slug))
    .filter(Boolean)
    .map(
      (s) => `
      <article class="surface-card surface-card--interactive" data-reveal>
        <h2 class="h3" style="margin-bottom: 0.65rem;">${s.title}</h2>
        <p style="color: var(--color-ink-secondary); margin-bottom: 1.25rem;">${s.heroLead}</p>
        <a class="text-link" href="../../services/${s.slug}/">View Service Details <i data-lucide="arrow-right" aria-hidden="true"></i></a>
      </article>`
    )
    .join('\n');

  return `${head}
<body>
  ${renderHeader({ activeNav: 'solutions', depth: 2 })}
  <main id="main-content">
    <section class="section section--light" style="padding-top: clamp(3rem, 6vw, 5rem);">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="../../">Home</a> <span aria-hidden="true">/</span>
          <a href="../">Solutions</a> <span aria-hidden="true">/</span>
          <span>${division.title}</span>
        </nav>
        <div style="max-width: 760px;" data-reveal>
          <span class="eyebrow" style="margin-bottom: 1rem;">Solution Division</span>
          <h1 class="h1" style="margin-bottom: 1.25rem;">${division.title}</h1>
          <p class="lead">${division.overview}</p>
        </div>
      </div>
    </section>

    <hr class="divider">

    <section class="section section--white">
      <div class="container">
        <div style="margin-bottom: 2.25rem;" data-reveal>
          <h2 class="h2">Services in this division</h2>
        </div>
        <div class="grid-2">
          ${serviceList}
        </div>
      </div>
    </section>

    <section class="section section--soft">
      <div class="container" style="text-align: center;" data-reveal>
        <h2 class="h2" style="margin-bottom: 1rem;">Discuss a ${division.title} engagement</h2>
        <p class="lead" style="max-width: 50ch; margin-inline: auto; margin-bottom: 2rem;">
          Tell us about your current setup and goals for a tailored scope and custom quotation.
        </p>
        <a class="btn btn--primary" href="../../contact/">Start a Project <i data-lucide="arrow-right" aria-hidden="true"></i></a>
      </div>
    </section>
  </main>
  ${renderFooter({ depth: 2 })}
`;
}

export function buildServicesOverview() {
  const head = renderHead({
    title: 'Services — 16 Technology & Digital Capabilities | Actorly Systems',
    description:
      'Browse all 16 services offered by Actorly Systems across web development, e-commerce, AI integrations, business automation, custom software, mobile apps, cloud, and growth.',
    canonicalPath: '/services/',
    depth: 1,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${DOMAIN}/services/` }
        ]
      }
    ]
  });

  const sections = DIVISIONS.map((d) => {
    const items = d.services
      .map((slug) => getServiceBySlug(slug))
      .filter(Boolean)
      .map(
        (s) => `
        <article class="surface-card surface-card--interactive" data-reveal>
          <h3 class="h4" style="margin-bottom: 0.5rem;">${s.title}</h3>
          <p style="font-size: var(--text-sm); color: var(--color-ink-secondary); margin-bottom: 1.15rem;">${s.heroLead}</p>
          <a class="text-link" href="./${s.slug}/">Explore service <i data-lucide="arrow-right" aria-hidden="true"></i></a>
        </article>`
      )
      .join('\n');

    return `
      <div style="margin-bottom: 3.5rem;">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:baseline; gap:1rem; margin-bottom:1.5rem;" data-reveal>
          <h2 class="h2">${d.title}</h2>
          <a class="text-link" href="../solutions/${d.slug}/">Division overview <i data-lucide="arrow-right" aria-hidden="true"></i></a>
        </div>
        <div class="grid-3">
          ${items}
        </div>
      </div>`;
  }).join('\n');

  return `${head}
<body>
  ${renderHeader({ activeNav: 'services', depth: 1 })}
  <main id="main-content">
    <section class="section section--light" style="padding-top: clamp(3rem, 6vw, 5rem);">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="../">Home</a> <span aria-hidden="true">/</span> <span>Services</span>
        </nav>
        <div style="max-width: 760px;" data-reveal>
          <span class="eyebrow" style="margin-bottom: 1rem;">All Services</span>
          <h1 class="h1" style="margin-bottom: 1.25rem;">Sixteen specialized services, delivered under custom quotation.</h1>
          <p class="lead">
            Every business has different operational constraints. We scope and quote each engagement around your actual requirements rather than rigid one-size-fits-all packages.
          </p>
        </div>
      </div>
    </section>

    <hr class="divider">

    <section class="section section--white">
      <div class="container">
        ${sections}
      </div>
    </section>
  </main>
  ${renderFooter({ depth: 1 })}
`;
}

export function buildServicePage(service) {
  const division = getDivisionBySlug(service.division);
  const head = renderHead({
    title: `${service.title} | Actorly Systems`,
    description: service.metaDesc,
    canonicalPath: `/services/${service.slug}/`,
    depth: 2,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.title,
        description: service.metaDesc,
        provider: { '@type': 'Organization', name: 'Actorly Systems', url: DOMAIN }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${DOMAIN}/services/` },
          { '@type': 'ListItem', position: 3, name: service.title, item: `${DOMAIN}/services/${service.slug}/` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  });

  const faqHtml = service.faqs
    .map(
      (f, idx) => `
      <div class="faq-item">
        <button class="faq-trigger" type="button" aria-expanded="false" aria-controls="faq-panel-${idx}">
          <span>${f.q}</span>
          <i data-lucide="plus" aria-hidden="true"></i>
        </button>
        <div class="faq-panel" id="faq-panel-${idx}" hidden>
          <p style="margin:0;">${f.a}</p>
        </div>
      </div>`
    )
    .join('\n');

  const relatedHtml = service.related
    .map((slug) => getServiceBySlug(slug))
    .filter(Boolean)
    .map(
      (rel) => `
      <article class="surface-card surface-card--interactive">
        <h3 class="h4" style="margin-bottom:0.45rem;">${rel.title}</h3>
        <p style="font-size:var(--text-sm); color:var(--color-ink-secondary); margin-bottom:1rem;">${rel.heroLead}</p>
        <a class="text-link" href="../${rel.slug}/">Explore service <i data-lucide="arrow-right" aria-hidden="true"></i></a>
      </article>`
    )
    .join('\n');

  const sampleProject = PROJECTS[0];

  return `${head}
<body>
  ${renderHeader({ activeNav: 'services', depth: 2 })}
  <main id="main-content">
    <!-- 1. Service-specific Hero -->
    <section class="section section--light" style="padding-top: clamp(3rem, 6vw, 5rem);">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="../../">Home</a> <span aria-hidden="true">/</span>
          <a href="../">Services</a> <span aria-hidden="true">/</span>
          <span>${service.shortTitle}</span>
        </nav>

        <div class="split">
          <div data-reveal>
            <span class="eyebrow" style="margin-bottom: 1rem;">${division ? division.title : 'Service'}</span>
            <h1 class="h1" style="margin-bottom: 1.25rem;">${service.title}</h1>
            <p class="lead" style="margin-bottom: 2rem;">${service.heroLead}</p>
            <div class="btn-group">
              <a class="btn btn--primary btn-magnetic" href="../../contact/">Discuss This Service <i data-lucide="arrow-right" aria-hidden="true"></i></a>
              <a class="btn btn--secondary" href="../../solutions/${service.division}/">View Division</a>
            </div>
          </div>

          <div data-reveal data-delay="0.1">
            ${renderServiceVisual(service.visualType, service.title)}
          </div>
        </div>
      </div>
    </section>

    <hr class="divider">

    <!-- 2. Introduction & 3. Business Problems Addressed -->
    <section class="section section--white">
      <div class="container">
        <div class="split split--top">
          <div data-reveal>
            <span class="eyebrow" style="margin-bottom: 0.85rem;">Overview</span>
            <h2 class="h2" style="margin-bottom: 1.15rem;">Built for practical operational reliability.</h2>
            <p style="color: var(--color-ink-secondary);">${service.intro}</p>
          </div>
          <div class="surface-card" data-reveal data-delay="0.08">
            <h3 class="h4" style="margin-bottom: 1rem;">Business Problems Addressed</h3>
            <ul style="display:flex; flex-direction:column; gap:0.85rem; color:var(--color-ink-secondary); font-size:var(--text-sm);">
              ${service.problems.map((p) => `<li>• ${p}</li>`).join('\n              ')}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. What We Provide / Features & 5. Business Benefits / 6. Use Cases -->
    <section class="section section--soft">
      <div class="container">
        <div class="grid-3">
          <div class="surface-card" data-reveal>
            <h2 class="h4" style="margin-bottom: 1rem;">What We Provide</h2>
            <ul style="display:flex; flex-direction:column; gap:0.75rem; color:var(--color-ink-secondary); font-size:var(--text-sm);">
              ${service.deliverables.map((d) => `<li>• ${d}</li>`).join('\n              ')}
            </ul>
          </div>
          <div class="surface-card" data-reveal data-delay="0.06">
            <h2 class="h4" style="margin-bottom: 1rem;">Business Benefits</h2>
            <ul style="display:flex; flex-direction:column; gap:0.75rem; color:var(--color-ink-secondary); font-size:var(--text-sm);">
              ${service.benefits.map((b) => `<li>• ${b}</li>`).join('\n              ')}
            </ul>
          </div>
          <div class="surface-card" data-reveal data-delay="0.12">
            <h2 class="h4" style="margin-bottom: 1rem;">Industry Use Cases</h2>
            <ul style="display:flex; flex-direction:column; gap:0.75rem; color:var(--color-ink-secondary); font-size:var(--text-sm);">
              ${service.useCases.map((u) => `<li>• ${u}</li>`).join('\n              ')}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. Our Process & 8. Concept Project Reference -->
    <section class="section section--white">
      <div class="container">
        <div class="split split--top">
          <div data-reveal>
            <span class="eyebrow" style="margin-bottom: 0.85rem;">Delivery Process</span>
            <h2 class="h2" style="margin-bottom: 1rem;">Structured from discovery to support.</h2>
            <p style="color: var(--color-ink-secondary); margin-bottom: 1.5rem;">
              Every ${service.shortTitle} engagement follows our seven-stage delivery model: Discover, Plan, Design, Develop, Test, Launch, and Support—with custom scoping and transparent milestones.
            </p>
            <a class="text-link" href="../../contact/">Request a Custom Quotation <i data-lucide="arrow-right" aria-hidden="true"></i></a>
          </div>

          <div class="surface-card" data-reveal data-delay="0.08">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem;">
              <span class="badge">${sampleProject.categoryLabel}</span>
              <span class="badge badge--concept">${sampleProject.statusLabel}</span>
            </div>
            <h3 class="h4" style="margin-bottom: 0.5rem;">${sampleProject.title}</h3>
            <p style="font-size: var(--text-sm); color: var(--color-ink-secondary); margin-bottom: 1rem;">${sampleProject.summary}</p>
            <a class="text-link" href="../../work/${sampleProject.slug}/">View Concept Case Study <i data-lucide="arrow-right" aria-hidden="true"></i></a>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. FAQs -->
    <section class="section section--light">
      <div class="container container--narrow">
        <div style="margin-bottom: 2rem;" data-reveal>
          <span class="eyebrow" style="margin-bottom: 0.75rem;">FAQs</span>
          <h2 class="h2">Common questions about ${service.shortTitle}.</h2>
        </div>
        <div class="faq-list" data-reveal>
          ${faqHtml}
        </div>
      </div>
    </section>

    <!-- 10. Related Services -->
    <section class="section section--soft">
      <div class="container">
        <div style="margin-bottom: 2rem;" data-reveal>
          <h2 class="h2">Related Services</h2>
        </div>
        <div class="grid-3">
          ${relatedHtml}
        </div>
      </div>
    </section>

    <!-- 11. Project Enquiry CTA -->
    <section class="section section--white">
      <div class="container" style="text-align:center;" data-reveal>
        <h2 class="h2" style="margin-bottom:1rem;">Interested in ${service.title}?</h2>
        <p class="lead" style="max-width:50ch; margin-inline:auto; margin-bottom:2rem;">
          Share your requirements and we will prepare a clear, custom-scoped proposal.
        </p>
        <a class="btn btn--primary btn-magnetic" href="../../contact/">Discuss This Service <i data-lucide="arrow-right" aria-hidden="true"></i></a>
      </div>
    </section>
  </main>
  ${renderFooter({ depth: 2 })}
`;
}
