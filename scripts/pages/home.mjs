import { renderHead, renderHeader, renderFooter, DOMAIN } from '../layout.mjs';
import { DIVISIONS } from '../../data/services.js';
import { PROJECTS } from '../../data/projects.js';

export function buildHomePage() {
  const head = renderHead({
    title: 'Actorly Systems — Digital Foundations & Practical Intelligence',
    description:
      'Actorly Systems is a hybrid technology company helping businesses build, improve, and manage digital experiences, AI integrations, custom software, and business automation.',
    canonicalPath: '/',
    depth: 0,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Actorly Systems',
        url: DOMAIN
      }
    ]
  });

  const header = renderHeader({ activeNav: 'home', depth: 0 });
  const footer = renderFooter({ depth: 0 });

  const divisionCards = DIVISIONS.map(
    (d, i) => `
      <article class="surface-card surface-card--interactive" data-reveal data-delay="${(i % 3) * 0.06}">
        <span class="badge badge--teal" style="margin-bottom: 1rem;">0${i + 1}</span>
        <h3 class="h3" style="margin-bottom: 0.65rem;">${d.title}</h3>
        <p style="color: var(--color-ink-secondary); font-size: var(--text-sm); margin-bottom: 1.25rem;">${d.shortDesc}</p>
        <a class="text-link" href="./solutions/${d.slug}/">Explore division <i data-lucide="arrow-right" aria-hidden="true"></i></a>
      </article>`
  ).join('\n');

  const featuredProjects = PROJECTS.slice(0, 3)
    .map(
      (proj, i) => `
      <article class="surface-card surface-card--interactive" data-reveal data-delay="${i * 0.06}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:1rem;">
          <span class="badge">${proj.categoryLabel}</span>
          <span class="badge badge--concept">${proj.statusLabel}</span>
        </div>
        <h3 class="h3" style="margin-bottom: 0.65rem;">${proj.title}</h3>
        <p style="color: var(--color-ink-secondary); font-size: var(--text-sm); margin-bottom: 1.25rem;">${proj.summary}</p>
        <a class="text-link" href="./work/${proj.slug}/">View Case Study <i data-lucide="arrow-right" aria-hidden="true"></i></a>
      </article>`
    )
    .join('\n');

  const approachSteps = [
    ['01', 'Discover', 'Understand business workflows, technical constraints, and measurable objectives before proposing tools.'],
    ['02', 'Plan', 'Define scope, system architecture, milestones, and honest delivery timelines.'],
    ['03', 'Design', 'Establish typography, layout hierarchy, and interactive states in responsive prototypes.'],
    ['04', 'Develop', 'Write clean, modular, accessible code with version control and security hygiene.'],
    ['05', 'Test', 'Verify cross-browser rendering, mobile performance, keyboard accessibility, and edge cases.'],
    ['06', 'Launch', 'Deploy with canonical SEO, HTTPS, redirects, and monitoring readiness.'],
    ['07', 'Support', 'Provide ongoing maintenance, technical care, and iterative improvements as your business evolves.']
  ]
    .map(
      ([num, title, desc]) => `
      <div class="timeline-step" data-reveal>
        <span class="process-step__index">${num}</span>
        <h3 class="h4" style="margin-bottom: 0.45rem;">${title}</h3>
        <p style="font-size: var(--text-sm); color: var(--color-ink-secondary); margin: 0;">${desc}</p>
      </div>`
    )
    .join('\n');

  return `${head}
<body>
  ${header}

  <main id="main-content">
    <!-- Section 1: Hero -->
    <section class="section section--light" style="padding-top: clamp(3.5rem, 7vw, 6.5rem); padding-bottom: clamp(4rem, 7vw, 6.5rem);">
      <div class="container">
        <div class="split">
          <div>
            <span class="eyebrow" data-hero-stagger style="margin-bottom: 1.25rem;">Actorly Systems</span>
            <h1 class="display-title" data-hero-stagger style="margin-bottom: 1.35rem;">Technology that moves your business forward.</h1>
            <p class="lead" data-hero-stagger style="max-width: 52ch; margin-bottom: 2rem;">
              From digital experiences and intelligent AI solutions to custom software and business automation, we build technology that helps businesses evolve.
            </p>
            <div class="btn-group" data-hero-stagger>
              <a class="btn btn--primary btn-magnetic" href="./contact/">Start a Project <i data-lucide="arrow-right" aria-hidden="true"></i></a>
              <a class="btn btn--secondary" href="./solutions/">Explore Our Solutions</a>
            </div>
          </div>

          <div data-reveal data-delay="0.12" data-parallax>
            <!-- Restrained Geometric System Composition -->
            <div style="background-color: var(--color-pure-white); border: 1px solid var(--color-border-subtle); border-radius: var(--radius-xl); padding: clamp(1.5rem, 3vw, 2.25rem); box-shadow: var(--shadow-md);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.25rem;">
                <span style="font-family:var(--font-mono); font-size:0.75rem; color:var(--color-ink-muted);">SYSTEMS ARCHITECTURE</span>
                <span class="badge badge--teal">Hybrid Engineering</span>
              </div>
              <svg viewBox="0 0 460 320" width="460" height="320" role="img" aria-label="Abstract geometric composition representing connected digital systems" style="width:100%; height:auto;">
                <rect x="0" y="0" width="460" height="320" rx="14" fill="#F8F8F5"/>
                <circle cx="230" cy="160" r="112" fill="none" stroke="rgba(32,35,33,0.09)" stroke-width="1"/>
                <circle class="hero-orbit" cx="230" cy="160" r="72" fill="none" stroke="#5B8F88" stroke-width="1.5" stroke-dasharray="5 6"/>
                <g stroke="#5B8F88" stroke-width="1.25" opacity="0.72">
                  <line class="hero-connector" x1="176" y1="104" x2="202" y2="132"/>
                  <line class="hero-connector" x1="284" y1="104" x2="258" y2="132"/>
                  <line class="hero-connector" x1="176" y1="216" x2="202" y2="188"/>
                  <line class="hero-connector" x1="284" y1="216" x2="258" y2="188"/>
                </g>
                <g class="hero-node">
                  <rect x="38" y="46" width="144" height="58" rx="10" fill="#FFFFFF" stroke="rgba(32,35,33,0.12)"/>
                  <circle cx="58" cy="75" r="5" fill="#5B8F88"/>
                  <text x="72" y="79" fill="#202321" font-family="Inter, sans-serif" font-size="12" font-weight="600">Web &amp; Commerce</text>
                </g>
                <g class="hero-node">
                  <rect x="278" y="46" width="144" height="58" rx="10" fill="#FFFFFF" stroke="rgba(32,35,33,0.12)"/>
                  <circle cx="298" cy="75" r="5" fill="#202321"/>
                  <text x="312" y="79" fill="#202321" font-family="Inter, sans-serif" font-size="12" font-weight="600">Cloud &amp; APIs</text>
                </g>
                <g class="hero-node">
                  <rect x="38" y="216" width="144" height="58" rx="10" fill="#FFFFFF" stroke="rgba(32,35,33,0.12)"/>
                  <circle cx="58" cy="245" r="5" fill="#202321"/>
                  <text x="72" y="249" fill="#202321" font-family="Inter, sans-serif" font-size="12" font-weight="600">Automation</text>
                </g>
                <g class="hero-node">
                  <rect x="278" y="216" width="144" height="58" rx="10" fill="#171B1A"/>
                  <circle cx="298" cy="245" r="5" fill="#5B8F88"/>
                  <text x="312" y="249" fill="#F8F8F5" font-family="Inter, sans-serif" font-size="12" font-weight="600">Applied AI</text>
                </g>
                <g class="hero-node">
                  <rect x="170" y="132" width="120" height="56" rx="12" fill="#FFFFFF" stroke="#5B8F88" stroke-width="1.5"/>
                  <text x="230" y="165" text-anchor="middle" fill="#202321" font-family="Manrope, sans-serif" font-size="13" font-weight="700">Core System</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>

    <hr class="divider">

    <!-- Section 2: Brand Introduction -->
    <section class="section section--white">
      <div class="container">
        <div class="split split--top">
          <div data-reveal>
            <span class="eyebrow" style="margin-bottom: 1rem;">Who We Are</span>
            <h2 class="h2">A complete technology partner for modern businesses.</h2>
          </div>
          <div data-reveal data-delay="0.08">
            <p class="lead" style="margin-bottom: 1.25rem;">
              Actorly Systems helps businesses build, improve, and manage their digital capabilities—combining clean software engineering, practical AI integrations, and dependable infrastructure.
            </p>
            <p style="color: var(--color-ink-secondary); margin-bottom: 1.5rem;">
              We work with startups, established enterprises, e-commerce brands, and international teams who want thoughtful systems rather than fragmented templates or short-lived hype. Every engagement is structured around clarity, maintainability, and measurable business utility.
            </p>
            <a class="text-link" href="./about/">About Actorly Systems <i data-lucide="arrow-right" aria-hidden="true"></i></a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Featured Capabilities (Editorial List) -->
    <section class="section section--soft">
      <div class="container">
        <div style="max-width: 640px; margin-bottom: 3rem;" data-reveal>
          <span class="eyebrow" style="margin-bottom: 0.85rem;">Capabilities</span>
          <h2 class="h2">Sixteen specialized disciplines, organized around business outcomes.</h2>
        </div>

        <div class="editorial-list">
          <div class="editorial-row" data-reveal>
            <span class="editorial-row__num">01</span>
            <h3 class="h3">Digital Experiences</h3>
            <p style="color: var(--color-ink-secondary); margin: 0;">Custom websites, e-commerce storefronts, and UI/UX systems engineered for speed, accessibility, and conversion clarity.</p>
          </div>
          <div class="editorial-row" data-reveal>
            <span class="editorial-row__num">02</span>
            <h3 class="h3">AI &amp; Intelligent Solutions</h3>
            <p style="color: var(--color-ink-secondary); margin: 0;">Website and WhatsApp assistants, retrieval-grounded knowledge bases, and document workflows powered by leading AI APIs.</p>
          </div>
          <div class="editorial-row" data-reveal>
            <span class="editorial-row__num">03</span>
            <h3 class="h3">Business Systems &amp; Automation</h3>
            <p style="color: var(--color-ink-secondary); margin: 0;">Custom internal portals, operational software, and webhook automations that eliminate repetitive manual handoffs.</p>
          </div>
          <div class="editorial-row" data-reveal>
            <span class="editorial-row__num">04</span>
            <h3 class="h3">Mobile &amp; Application Development</h3>
            <p style="color: var(--color-ink-secondary); margin: 0;">Dependable iOS and Android applications built for customer engagement, scheduling, and field operations.</p>
          </div>
          <div class="editorial-row" data-reveal>
            <span class="editorial-row__num">05</span>
            <h3 class="h3">Cloud &amp; Digital Infrastructure</h3>
            <p style="color: var(--color-ink-secondary); margin: 0;">Cloud servers, domain and authenticated business email setup, API integrations, and practical security hardening.</p>
          </div>
          <div class="editorial-row" data-reveal>
            <span class="editorial-row__num">06</span>
            <h3 class="h3">Growth &amp; Digital Care</h3>
            <p style="color: var(--color-ink-secondary); margin: 0;">Ongoing maintenance, technical SEO, brand design, digital campaigns, and unbiased technology consulting.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: Solutions Overview -->
    <section class="section section--light">
      <div class="container">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:1.5rem; margin-bottom:2.75rem;" data-reveal>
          <div style="max-width: 600px;">
            <span class="eyebrow" style="margin-bottom: 0.85rem;">Solutions</span>
            <h2 class="h2">Six divisions built to work together.</h2>
          </div>
          <a class="btn btn--secondary" href="./solutions/">View All Solutions</a>
        </div>

        <div class="grid-3">
          ${divisionCards}
        </div>
      </div>
    </section>

    <!-- Section 5: Featured Projects (Clearly Labelled Concept Work) -->
    <section class="section section--white">
      <div class="container">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:1.5rem; margin-bottom:2.75rem;" data-reveal>
          <div style="max-width: 620px;">
            <span class="eyebrow" style="margin-bottom: 0.85rem;">Selected Work</span>
            <h2 class="h2">Concept architectures &amp; system blueprints.</h2>
            <p style="color: var(--color-ink-secondary); margin-top: 0.75rem;">
              Every concept project below is an internal engineering prototype demonstrating how we structure real-world solutions.
            </p>
          </div>
          <a class="btn btn--secondary" href="./work/">Explore Our Work</a>
        </div>

        <div class="grid-3">
          ${featuredProjects}
        </div>
      </div>
    </section>

    <!-- Section 6: AI & Intelligent Technology (Dark Showcase ~20% of experience) -->
    <section class="section section--dark">
      <div class="container">
        <div class="split split--top">
          <div data-reveal>
            <span class="eyebrow" style="margin-bottom: 1rem;">AI &amp; Intelligent Technology</span>
            <h2 class="h2" style="margin-bottom: 1.25rem;">Practical AI integrated into real business workflows.</h2>
            <p class="lead" style="margin-bottom: 1.5rem;">
              We integrate proven AI platforms into websites, WhatsApp support channels, internal knowledge bases, and lead qualification pipelines—always with clear guardrails and human escalation.
            </p>
            <ul style="display:flex; flex-direction:column; gap:0.75rem; color: var(--color-dark-ink-secondary); margin-bottom: 2rem; font-size: var(--text-sm);">
              <li>• Website &amp; WhatsApp AI customer support assistants</li>
              <li>• Retrieval-grounded internal knowledge search</li>
              <li>• Automated lead qualification &amp; document processing</li>
              <li>• Honest simulation &amp; transparent API boundaries</li>
            </ul>
            <a class="btn btn--dark-primary" href="./ai-solutions/">Explore AI Solutions <i data-lucide="arrow-right" aria-hidden="true"></i></a>
          </div>

          <div class="ai-shell" data-ai-demo data-reveal data-delay="0.1">
            <div class="ai-shell__bar">
              <div class="ai-shell__tabs" role="tablist" aria-label="AI Simulation Scenarios">
                <button class="ai-tab is-active" type="button" role="tab" aria-selected="true" data-demo-tab="support">Support</button>
                <button class="ai-tab" type="button" role="tab" aria-selected="false" data-demo-tab="knowledge">Knowledge</button>
                <button class="ai-tab" type="button" role="tab" aria-selected="false" data-demo-tab="lead">Lead Triage</button>
              </div>
              <span class="badge badge--teal">Simulated Demo</span>
            </div>
            <div class="ai-shell__body">
              <div class="ai-chat-log" data-demo-log aria-live="polite"></div>
              <p style="font-size: var(--text-xs); color: var(--color-dark-ink-muted); margin-bottom: 0.6rem;">Try a simulated prompt:</p>
              <div class="ai-prompts" data-demo-prompts></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 7: Our Approach -->
    <section class="section section--light">
      <div class="container">
        <div class="split split--top">
          <div class="sticky-col" data-reveal>
            <span class="eyebrow" style="margin-bottom: 0.85rem;">Our Approach</span>
            <h2 class="h2" style="margin-bottom: 1rem;">Seven disciplined steps from discovery to long-term care.</h2>
            <p class="lead" style="max-width: 40ch;">
              Every engagement follows a transparent engineering cadence—so scope, design, testing, and post-launch support stay predictable.
            </p>
          </div>

          <div class="timeline">
            <div class="timeline__track" aria-hidden="true">
              <div class="timeline__fill"></div>
            </div>
            ${approachSteps}
          </div>
        </div>
      </div>
    </section>

    <!-- Section 8: Why Actorly Systems -->
    <section class="section section--soft">
      <div class="container">
        <div class="split split--top">
          <div data-reveal>
            <span class="eyebrow" style="margin-bottom: 1rem;">Why Actorly Systems</span>
            <h2 class="h2">Built for businesses that value clarity over noise.</h2>
          </div>

          <div class="grid-2" data-reveal data-delay="0.08">
            <div class="surface-card">
              <h3 class="h4" style="margin-bottom: 0.45rem;">Unified Technical Breadth</h3>
              <p style="font-size: var(--text-sm); color: var(--color-ink-secondary); margin: 0;">Web, AI, automation, mobile, and infrastructure engineered to work together under one roof.</p>
            </div>
            <div class="surface-card">
              <h3 class="h4" style="margin-bottom: 0.45rem;">Business-First Scoping</h3>
              <p style="font-size: var(--text-sm); color: var(--color-ink-secondary); margin: 0;">We recommend custom builds only where they create clear operational or commercial value.</p>
            </div>
            <div class="surface-card">
              <h3 class="h4" style="margin-bottom: 0.45rem;">Transparent Communication</h3>
              <p style="font-size: var(--text-sm); color: var(--color-ink-secondary); margin: 0;">Plain-English documentation, realistic timelines, and direct access to the people building your system.</p>
            </div>
            <div class="surface-card">
              <h3 class="h4" style="margin-bottom: 0.45rem;">Long-Term Maintainability</h3>
              <p style="font-size: var(--text-sm); color: var(--color-ink-secondary); margin: 0;">Clean repositories, minimal dependencies, and structured support well beyond launch day.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 10: Project Enquiry CTA -->
    <section class="section section--white">
      <div class="container">
        <div class="surface-card" style="background-color: var(--color-warm-white); padding: clamp(2.5rem, 5vw, 4.5rem); text-align: center;" data-reveal>
          <span class="eyebrow" style="margin-bottom: 1rem;">Start a Conversation</span>
          <h2 class="h1" style="margin-bottom: 1rem;">Have something in mind? Let's build it.</h2>
          <p class="lead" style="max-width: 52ch; margin-inline: auto; margin-bottom: 2rem;">
            Share your requirements for a custom website, AI integration, software system, or ongoing technical partnership.
          </p>
          <div class="btn-group" style="justify-content: center;">
            <a class="btn btn--primary btn-magnetic" href="./contact/">Start a Project <i data-lucide="arrow-right" aria-hidden="true"></i></a>
            <a class="btn btn--secondary" href="./services/">Browse 16 Services</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  ${footer}
`;
}
