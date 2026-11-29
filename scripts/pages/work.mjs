import { renderHead, renderHeader, renderFooter, DOMAIN } from '../layout.mjs';
import { PROJECTS } from '../../data/projects.js';

export function buildWorkOverview() {
  const head = renderHead({
    title: 'Our Work — Concept Architectures & Case Studies | Actorly Systems',
    description:
      'Explore Actorly Systems’ portfolio of concept architectures and system blueprints across e-commerce, AI assistants, custom software, and mobile experiences.',
    canonicalPath: '/work/',
    depth: 1,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Our Work', item: `${DOMAIN}/work/` }
        ]
      }
    ]
  });

  const cards = PROJECTS.map(
    (p, i) => `
      <article class="surface-card surface-card--interactive" data-project-card data-category="${p.category}" data-reveal data-delay="${(i % 2) * 0.06}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:1rem;">
          <span class="badge">${p.categoryLabel}</span>
          <span class="badge badge--concept">${p.statusLabel}</span>
        </div>
        <h2 class="h3" style="margin-bottom: 0.75rem;">${p.title}</h2>
        <p style="color: var(--color-ink-secondary); margin-bottom: 1.25rem;">${p.summary}</p>
        <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-bottom:1.5rem;">
          ${p.technologies.map((t) => `<span class="badge">${t}</span>`).join('')}
        </div>
        <a class="text-link" href="./${p.slug}/">View Project <i data-lucide="arrow-right" aria-hidden="true"></i></a>
      </article>`
  ).join('\n');

  return `${head}
<body>
  ${renderHeader({ activeNav: 'work', depth: 1 })}
  <main id="main-content">
    <section class="section section--light" style="padding-top: clamp(3rem, 6vw, 5rem);">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="../">Home</a> <span aria-hidden="true">/</span> <span>Our Work</span>
        </nav>
        <div style="max-width: 760px;" data-reveal>
          <span class="eyebrow" style="margin-bottom: 1rem;">Our Work</span>
          <h1 class="h1" style="margin-bottom: 1.25rem;">System blueprints &amp; concept case studies.</h1>
          <p class="lead">
            Each entry below is clearly labelled as a Concept Project—demonstrating our architectural, UX, and engineering standards without fabricating client results.
          </p>
        </div>

        <div class="btn-group" data-portfolio-filters style="margin-top: 2rem;" role="group" aria-label="Filter projects by category">
          <button class="btn btn--primary btn--sm" type="button" data-filter="all" aria-pressed="true">All</button>
          <button class="btn btn--secondary btn--sm" type="button" data-filter="web" aria-pressed="false">Web &amp; E-commerce</button>
          <button class="btn btn--secondary btn--sm" type="button" data-filter="ai" aria-pressed="false">AI &amp; Automation</button>
          <button class="btn btn--secondary btn--sm" type="button" data-filter="software" aria-pressed="false">Custom Software</button>
          <button class="btn btn--secondary btn--sm" type="button" data-filter="mobile" aria-pressed="false">Mobile</button>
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
        <h2 class="h2" style="margin-bottom: 1rem;">Planning a similar architecture?</h2>
        <p class="lead" style="max-width: 50ch; margin-inline: auto; margin-bottom: 2rem;">
          Share your requirements and we will outline a practical build plan.
        </p>
        <a class="btn btn--primary btn-magnetic" href="../contact/">Start a Project <i data-lucide="arrow-right" aria-hidden="true"></i></a>
      </div>
    </section>
  </main>
  ${renderFooter({ depth: 1 })}
`;
}

export function buildCaseStudyPage(project) {
  const head = renderHead({
    title: `${project.title} | Our Work — Actorly Systems`,
    description: project.summary,
    canonicalPath: `/work/${project.slug}/`,
    depth: 2,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Our Work', item: `${DOMAIN}/work/` },
          { '@type': 'ListItem', position: 3, name: project.title, item: `${DOMAIN}/work/${project.slug}/` }
        ]
      }
    ]
  });

  const related = PROJECTS.filter((p) => p.slug !== project.slug)
    .slice(0, 2)
    .map(
      (r) => `
      <article class="surface-card surface-card--interactive">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem;">
          <span class="badge">${r.categoryLabel}</span>
          <span class="badge badge--concept">${r.statusLabel}</span>
        </div>
        <h3 class="h4" style="margin-bottom:0.5rem;">${r.title}</h3>
        <p style="font-size:var(--text-sm); color:var(--color-ink-secondary); margin-bottom:1rem;">${r.summary}</p>
        <a class="text-link" href="../${r.slug}/">View Project <i data-lucide="arrow-right" aria-hidden="true"></i></a>
      </article>`
    )
    .join('\n');

  return `${head}
<body>
  ${renderHeader({ activeNav: 'work', depth: 2 })}
  <main id="main-content">
    <section class="section section--light" style="padding-top: clamp(3rem, 6vw, 5rem);">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="../../">Home</a> <span aria-hidden="true">/</span>
          <a href="../">Our Work</a> <span aria-hidden="true">/</span>
          <span>${project.categoryLabel}</span>
        </nav>

        <div style="max-width: 820px;" data-reveal>
          <div style="display:flex; flex-wrap:wrap; gap:0.6rem; margin-bottom:1.15rem;">
            <span class="badge badge--teal">${project.categoryLabel}</span>
            <span class="badge badge--concept">${project.statusLabel}</span>
          </div>
          <h1 class="h1" style="margin-bottom: 1.25rem;">${project.title}</h1>
          <p class="lead">${project.overview}</p>
        </div>
      </div>
    </section>

    <hr class="divider">

    <section class="section section--white">
      <div class="container">
        <div class="grid-2" style="margin-bottom: 2.5rem;">
          <div class="surface-card" data-reveal>
            <h2 class="h3" style="margin-bottom: 0.75rem;">The Challenge</h2>
            <p style="color: var(--color-ink-secondary); margin: 0;">${project.challenge}</p>
          </div>
          <div class="surface-card" data-reveal data-delay="0.06">
            <h2 class="h3" style="margin-bottom: 0.75rem;">Proposed Solution</h2>
            <p style="color: var(--color-ink-secondary); margin: 0;">${project.solution}</p>
          </div>
        </div>

        <div class="split split--top">
          <div data-reveal>
            <h2 class="h3" style="margin-bottom: 1rem;">Implementation Architecture</h2>
            <ul style="display:flex; flex-direction:column; gap:0.85rem; color:var(--color-ink-secondary);">
              ${project.implementation.map((item) => `<li>• ${item}</li>`).join('\n              ')}
            </ul>
          </div>

          <div class="surface-card" data-reveal data-delay="0.08">
            <h2 class="h4" style="margin-bottom: 0.85rem;">Technologies &amp; Patterns</h2>
            <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:1.5rem;">
              ${project.technologies.map((t) => `<span class="badge">${t}</span>`).join('')}
            </div>
            <p style="font-size: var(--text-xs); color: var(--color-ink-muted); margin: 0;">
              Status note: ${project.resultsNote}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--soft">
      <div class="container">
        <h2 class="h2" style="margin-bottom: 1.75rem;">Related Concept Projects</h2>
        <div class="grid-2">
          ${related}
        </div>
      </div>
    </section>

    <section class="section section--white">
      <div class="container" style="text-align: center;" data-reveal>
        <h2 class="h2" style="margin-bottom: 1rem;">Want to build something similar?</h2>
        <p class="lead" style="max-width: 50ch; margin-inline: auto; margin-bottom: 2rem;">
          Let’s adapt this architecture to your organization’s exact workflows.
        </p>
        <a class="btn btn--primary btn-magnetic" href="../../contact/">Start a Similar Project <i data-lucide="arrow-right" aria-hidden="true"></i></a>
      </div>
    </section>
  </main>
  ${renderFooter({ depth: 2 })}
`;
}
