import { renderHead, renderHeader, renderFooter, DOMAIN } from '../layout.mjs';

export function buildAiSolutionsPage() {
  const head = renderHead({
    title: 'AI Solutions — Practical Business AI Integrations | Actorly Systems',
    description:
      'Explore Actorly Systems’ practical AI integrations: website and WhatsApp assistants, AI knowledge bases, lead qualification, and document workflows.',
    canonicalPath: '/ai-solutions/',
    depth: 1,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'AI Solutions', item: `${DOMAIN}/ai-solutions/` }
        ]
      }
    ]
  });

  const capabilities = [
    ['Website & WhatsApp AI Assistants', 'Handle common customer questions about orders, policies, and services with clear escalation to human staff.'],
    ['AI Knowledge Bases (RAG)', 'Index internal SOPs, PDFs, and documentation so teams retrieve verified answers with source references.'],
    ['Lead Qualification Workflows', 'Capture structured project or product requirements from visitors before routing to your sales inbox.'],
    ['Document Processing & Triage', 'Extract structured fields from invoices, forms, or inbound requests using OpenAI and Anthropic APIs.']
  ]
    .map(
      ([title, desc]) => `
      <div class="surface-card surface-card--dark" data-reveal>
        <h3 class="h4" style="margin-bottom:0.5rem;">${title}</h3>
        <p style="font-size:var(--text-sm); color:var(--color-dark-ink-secondary); margin:0;">${desc}</p>
      </div>`
    )
    .join('\n');

  return `${head}
<body>
  ${renderHeader({ activeNav: 'solutions', depth: 1 })}
  <main id="main-content">
    <section class="section section--dark" style="padding-top: clamp(3rem, 6vw, 5.5rem);">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb" style="color: var(--color-dark-ink-muted);">
          <a href="../" style="color: var(--color-dark-ink-secondary);">Home</a> <span aria-hidden="true">/</span> <span>AI Solutions</span>
        </nav>

        <div class="split split--top">
          <div data-reveal>
            <span class="eyebrow" style="margin-bottom: 1rem;">Applied Intelligence</span>
            <h1 class="h1" style="margin-bottom: 1.25rem;">Practical AI integrations built on reliable engineering.</h1>
            <p class="lead" style="margin-bottom: 1.75rem;">
              We integrate proven third-party AI platforms (such as OpenAI) with your approved business data, websites, and messaging workflows—without hype or exposed credentials.
            </p>
            <div class="btn-group">
              <a class="btn btn--dark-primary" href="../contact/">Discuss an AI Integration <i data-lucide="arrow-right" aria-hidden="true"></i></a>
              <a class="btn btn--dark-secondary" href="../services/ai-solutions/">Service Specification</a>
            </div>
          </div>

          <div class="ai-shell" data-ai-demo data-reveal data-delay="0.1">
            <div class="ai-shell__bar">
              <div class="ai-shell__tabs" role="tablist" aria-label="Interactive AI Simulation">
                <button class="ai-tab is-active" type="button" role="tab" aria-selected="true" data-demo-tab="support">Support</button>
                <button class="ai-tab" type="button" role="tab" aria-selected="false" data-demo-tab="knowledge">Knowledge</button>
                <button class="ai-tab" type="button" role="tab" aria-selected="false" data-demo-tab="lead">Lead Triage</button>
              </div>
              <span class="badge badge--teal">Frontend Simulation</span>
            </div>
            <div class="ai-shell__body">
              <div class="ai-chat-log" data-demo-log aria-live="polite"></div>
              <p style="font-size: var(--text-xs); color: var(--color-dark-ink-muted); margin-bottom: 0.6rem;">Select a simulated prompt:</p>
              <div class="ai-prompts" data-demo-prompts></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--dark" style="padding-top: 0;">
      <div class="container">
        <hr class="divider" style="margin-bottom: 3.5rem;">
        <div style="max-width: 640px; margin-bottom: 2.5rem;" data-reveal>
          <span class="eyebrow" style="margin-bottom: 0.75rem;">Capabilities</span>
          <h2 class="h2">Where AI adds measurable operational value.</h2>
        </div>
        <div class="grid-2">
          ${capabilities}
        </div>
      </div>
    </section>

    <section class="section section--light">
      <div class="container">
        <div class="split split--top">
          <div data-reveal>
            <span class="eyebrow" style="margin-bottom: 0.85rem;">Transparent Architecture</span>
            <h2 class="h2">Third-party AI platforms, engineered safely.</h2>
          </div>
          <div data-reveal data-delay="0.08">
            <p style="color: var(--color-ink-secondary); margin-bottom: 1.15rem;">
              We are transparent about how AI systems are built: Actorly Systems integrates established foundation model APIs rather than claiming proprietary foundation-model training. Every production deployment keeps API keys strictly on secure backend workers, grounds answers in your verified documents, and provides clear human handoff.
            </p>
            <p style="color: var(--color-ink-secondary); margin: 0;">
              Note: The interactive interface above is a deterministic frontend simulation so you can preview interaction patterns without live API calls or exposed keys.
            </p>
          </div>
        </div>
      </div>
    </section>
  </main>
  ${renderFooter({ depth: 1 })}
`;
}
