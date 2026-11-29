import { renderHead, renderHeader, renderFooter, DOMAIN } from '../layout.mjs';

export function buildAboutPage() {
  const head = renderHead({
    title: 'About Actorly Systems — Hybrid Technology Company',
    description:
      'Learn about Actorly Systems, our mission, vision, core values, and how we partner with businesses worldwide to build and manage digital capabilities.',
    canonicalPath: '/about/',
    depth: 1,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${DOMAIN}/about/` }
        ]
      }
    ]
  });

  const header = renderHeader({ activeNav: 'about', depth: 1 });
  const footer = renderFooter({ depth: 1 });

  const values = [
    ['Innovation', 'Applying modern engineering and practical AI where they create real operational progress—never novelty for its own sake.'],
    ['Quality', 'Writing clean, accessible, well-tested code and designing interfaces that hold up under everyday business use.'],
    ['Integrity', 'Giving honest technical advice, transparent timelines, and realistic expectations without inflated claims.'],
    ['Simplicity', 'Removing unnecessary complexity from both user interfaces and underlying software architecture.'],
    ['Partnership', 'Working alongside your team as a long-term technology partner rather than a one-off vendor.'],
    ['Continuous Growth', 'Evolving systems thoughtfully as your business, team, and market requirements mature.']
  ]
    .map(
      ([title, desc], i) => `
      <div class="surface-card" data-reveal data-delay="${(i % 3) * 0.05}">
        <span class="badge badge--teal" style="margin-bottom:0.85rem;">0${i + 1}</span>
        <h3 class="h4" style="margin-bottom:0.5rem;">${title}</h3>
        <p style="font-size:var(--text-sm); color:var(--color-ink-secondary); margin:0;">${desc}</p>
      </div>`
    )
    .join('\n');

  return `${head}
<body>
  ${header}

  <main id="main-content">
    <section class="section section--light" style="padding-top: clamp(3rem, 6vw, 5rem);">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="../">Home</a> <span aria-hidden="true">/</span> <span>About</span>
        </nav>

        <div style="max-width: 780px;" data-reveal>
          <span class="eyebrow" style="margin-bottom: 1rem;">About Us</span>
          <h1 class="h1" style="margin-bottom: 1.25rem;">Engineering clarity into digital business.</h1>
          <p class="lead">
            Actorly Systems is a hybrid technology company helping businesses build, improve, and manage their digital capabilities—from web experiences and e-commerce to applied AI and custom software.
          </p>
        </div>
      </div>
    </section>

    <hr class="divider">

    <section class="section section--white">
      <div class="container">
        <div class="split split--top">
          <div data-reveal>
            <span class="eyebrow" style="margin-bottom: 0.85rem;">Why We Exist</span>
            <h2 class="h2">Bridging fragmented digital vendors with unified engineering.</h2>
          </div>
          <div data-reveal data-delay="0.08">
            <p style="color: var(--color-ink-secondary); margin-bottom: 1.15rem;">
              Many growing businesses end up managing separate freelancers or agencies for their website, hosting, e-commerce, automation scripts, and AI experiments. The result is disconnected tools, inconsistent design, and no single partner accountable for how everything fits together.
            </p>
            <p style="color: var(--color-ink-secondary);">
              Actorly Systems brings digital development, intelligent technology, and business automation under one cohesive engineering practice—serving startups, established companies, e-commerce brands, and international clients from India and beyond.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--soft">
      <div class="container">
        <div class="grid-2">
          <div class="surface-card" data-reveal>
            <span class="eyebrow" style="margin-bottom: 0.85rem;">Mission</span>
            <h2 class="h3" style="margin-bottom: 0.75rem;">Practical, dependable digital capability.</h2>
            <p style="color: var(--color-ink-secondary); margin: 0;">
              To help businesses build, improve, and manage their digital capabilities through thoughtful technology, intelligent solutions, and reliable long-term support.
            </p>
          </div>

          <div class="surface-card" data-reveal data-delay="0.08">
            <span class="eyebrow" style="margin-bottom: 0.85rem;">Vision</span>
            <h2 class="h3" style="margin-bottom: 0.75rem;">Trusted technology partnership worldwide.</h2>
            <p style="color: var(--color-ink-secondary); margin: 0;">
              To become a trusted technology partner for businesses worldwide—making digital innovation practical, accessible, and genuinely valuable.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--light">
      <div class="container">
        <div style="max-width: 620px; margin-bottom: 2.75rem;" data-reveal>
          <span class="eyebrow" style="margin-bottom: 0.85rem;">Core Values</span>
          <h2 class="h2">Principles that guide every build.</h2>
        </div>

        <div class="grid-3">
          ${values}
        </div>
      </div>
    </section>

    <section class="section section--white">
      <div class="container">
        <div class="split split--top">
          <div data-reveal>
            <span class="eyebrow" style="margin-bottom: 0.85rem;">Philosophy &amp; Commitment</span>
            <h2 class="h2">How we work with clients.</h2>
          </div>
          <div data-reveal data-delay="0.08">
            <div class="editorial-list">
              <div class="editorial-row" style="grid-template-columns: 1fr;">
                <h3 class="h4" style="margin-bottom: 0.35rem;">Clarity Before Code</h3>
                <p style="color: var(--color-ink-secondary); font-size: var(--text-sm); margin: 0;">We document scope, architecture, and trade-offs upfront so there are no surprises mid-project.</p>
              </div>
              <div class="editorial-row" style="grid-template-columns: 1fr;">
                <h3 class="h4" style="margin-bottom: 0.35rem;">Client Ownership</h3>
                <p style="color: var(--color-ink-secondary); font-size: var(--text-sm); margin: 0;">Domains, repositories, cloud accounts, and source code remain under your organization’s control.</p>
              </div>
              <div class="editorial-row" style="grid-template-columns: 1fr;">
                <h3 class="h4" style="margin-bottom: 0.35rem;">Steady Long-Term Support</h3>
                <p style="color: var(--color-ink-secondary); font-size: var(--text-sm); margin: 0;">We build systems we are proud to maintain—clean, documented, and free of fragile shortcuts.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--soft">
      <div class="container" style="text-align: center;" data-reveal>
        <h2 class="h2" style="margin-bottom: 1rem;">Ready to discuss your next system?</h2>
        <p class="lead" style="max-width: 50ch; margin-inline: auto; margin-bottom: 2rem;">
          Tell us what you are building or improving, and we will propose a clear, practical path forward.
        </p>
        <a class="btn btn--primary btn-magnetic" href="../contact/">Let's Work Together <i data-lucide="arrow-right" aria-hidden="true"></i></a>
      </div>
    </section>
  </main>

  ${footer}
`;
}
