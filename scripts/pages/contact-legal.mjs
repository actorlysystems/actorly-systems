import { renderHead, renderHeader, renderFooter, DOMAIN } from '../layout.mjs';
import { SERVICES } from '../../data/services.js';

export function buildContactPage() {
  const head = renderHead({
    title: 'Contact Actorly Systems — Start a Project',
    description:
      'Get in touch with Actorly Systems to discuss web development, e-commerce, AI integrations, custom software, or ongoing technical support.',
    canonicalPath: '/contact/',
    depth: 1,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: `${DOMAIN}/contact/` }
        ]
      }
    ]
  });

  const serviceOptions = SERVICES.map((s) => `<option value="${s.title}">${s.title}</option>`).join('\n');

  return `${head}
<body>
  ${renderHeader({ activeNav: 'contact', depth: 1 })}
  <main id="main-content">
    <section class="section section--light" style="padding-top: clamp(3rem, 6vw, 5rem);">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="../">Home</a> <span aria-hidden="true">/</span> <span>Contact</span>
        </nav>
        <div style="max-width: 720px;" data-reveal>
          <span class="eyebrow" style="margin-bottom: 1rem;">Contact</span>
          <h1 class="h1" style="margin-bottom: 1.25rem;">Start a project conversation.</h1>
          <p class="lead">
            Share your requirements below. All engagements are scoped and quoted individually based on your technical needs and timeline.
          </p>
        </div>
      </div>
    </section>

    <hr class="divider">

    <section class="section section--white">
      <div class="container">
        <div class="split split--top split--sidebar">
          <aside class="surface-card" data-reveal>
            <h2 class="h4" style="margin-bottom: 1rem;">Direct Channels</h2>
            <ul style="display:flex; flex-direction:column; gap:0.85rem; font-size:var(--text-sm); color:var(--color-ink-secondary); margin-bottom:1.5rem;">
              <li>
                <strong style="display:block; color:var(--color-ink-primary);">Email</strong>
                <a data-config="email" href="mailto:actorlysystems@gmail.com">actorlysystems@gmail.com</a>
              </li>
              <li data-config-wrap="phone">
                <strong style="display:block; color:var(--color-ink-primary);">Phone</strong>
                <a data-config="phone" href="tel:+919699688530">+91 9699688530</a>
              </li>
              <li data-config-wrap="whatsapp">
                <strong style="display:block; color:var(--color-ink-primary);">WhatsApp</strong>
                <a data-config="whatsapp" href="https://wa.me/919699688530" target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
              </li>
              <li data-config-social="linkedin" hidden>
                <strong style="display:block; color:var(--color-ink-primary);">LinkedIn</strong>
                <a data-config-social="linkedin" href="#" target="_blank" rel="noopener noreferrer">Actorly Systems on LinkedIn</a>
              </li>
              <li data-config-social="instagram">
                <strong style="display:block; color:var(--color-ink-primary);">Instagram</strong>
                <a data-config-social="instagram" href="https://www.instagram.com/actorlysystems/" target="_blank" rel="noopener noreferrer">@actorlysystems</a>
              </li>
            </ul>
            <p style="font-size:var(--text-xs); color:var(--color-ink-muted); margin:0;">
              Serving clients across India and international time zones.
            </p>
          </aside>

          <div class="surface-card" data-reveal data-delay="0.08">
            <h2 class="h3" style="margin-bottom: 0.5rem;">Project Enquiry Form</h2>
            <p style="font-size: var(--text-sm); color: var(--color-ink-secondary); margin-bottom: 1.5rem;">
              Fields marked with <span class="field__req">*</span> are required.
            </p>

            <div id="form-status" class="form-status" role="status" aria-live="polite" hidden style="margin-bottom: 1.5rem;"></div>

            <form id="project-enquiry-form" action="https://formsubmit.co/actorlysystems@gmail.com" method="POST" novalidate>
              <input type="hidden" name="_subject" value="New Project Enquiry — Actorly Systems">
              <input type="hidden" name="_template" value="table">
              <input type="hidden" name="_autoresponse" value="Thank you for contacting Actorly Systems. We have received your project enquiry and will review your requirements shortly.">

              <!-- Honeypot spam field -->
              <div style="position:absolute; left:-9999px;" aria-hidden="true">
                <label for="_honey">Leave this field blank</label>
                <input type="text" id="_honey" name="_honey" tabindex="-1" autocomplete="off">
              </div>

              <div class="form-grid form-grid--2" style="margin-bottom: 1.25rem;">
                <div class="field">
                  <label class="field__label" for="full_name">Full Name <span class="field__req">*</span></label>
                  <input class="field__input" type="text" id="full_name" name="full_name" required autocomplete="name">
                  <span class="field__error" data-error-for="full_name" role="alert"></span>
                </div>

                <div class="field">
                  <label class="field__label" for="company_name">Business / Company Name <span class="field__req">*</span></label>
                  <input class="field__input" type="text" id="company_name" name="company_name" required autocomplete="organization">
                  <span class="field__error" data-error-for="company_name" role="alert"></span>
                </div>

                <div class="field">
                  <label class="field__label" for="email">Email Address <span class="field__req">*</span></label>
                  <input class="field__input" type="email" id="email" name="email" required autocomplete="email">
                  <span class="field__error" data-error-for="email" role="alert"></span>
                </div>

                <div class="field">
                  <label class="field__label" for="phone">Phone / WhatsApp <span class="field__req">*</span></label>
                  <input class="field__input" type="tel" id="phone" name="phone" required autocomplete="tel">
                  <span class="field__error" data-error-for="phone" role="alert"></span>
                </div>

                <div class="field">
                  <label class="field__label" for="service">Service Required <span class="field__req">*</span></label>
                  <select class="field__select" id="service" name="service" required>
                    <option value="">Select a service...</option>
                    ${serviceOptions}
                    <option value="Multiple Services / Custom Partnership">Multiple Services / Custom Partnership</option>
                  </select>
                  <span class="field__error" data-error-for="service" role="alert"></span>
                </div>

                <div class="field">
                  <label class="field__label" for="budget">Estimated Budget Range <span class="field__req">*</span></label>
                  <select class="field__select" id="budget" name="budget" required>
                    <option value="">Select a range...</option>
                    <option value="Under $1,500 / ₹1.2L">Under \$1,500 / ₹1.2L</option>
                    <option value="$1,500 – $5,000 / ₹1.2L – ₹4L">\$1,500 – \$5,000 / ₹1.2L – ₹4L</option>
                    <option value="$5,000 – $15,000 / ₹4L – ₹12L">\$5,000 – \$15,000 / ₹4L – ₹12L</option>
                    <option value="$15,000+ / ₹12L+">\$15,000+ / ₹12L+</option>
                    <option value="To be discussed after scoping">To be discussed after scoping</option>
                  </select>
                  <span class="field__error" data-error-for="budget" role="alert"></span>
                </div>

                <div class="field">
                  <label class="field__label" for="timeline">Expected Timeline <span class="field__req">*</span></label>
                  <select class="field__select" id="timeline" name="timeline" required>
                    <option value="">Select timeline...</option>
                    <option value="Immediate (2–4 weeks)">Immediate (2–4 weeks)</option>
                    <option value="Standard (1–2 months)">Standard (1–2 months)</option>
                    <option value="Flexible (2–3+ months)">Flexible (2–3+ months)</option>
                    <option value="Ongoing monthly support">Ongoing monthly support</option>
                  </select>
                  <span class="field__error" data-error-for="timeline" role="alert"></span>
                </div>

                <div class="field">
                  <label class="field__label" for="reference_url">Reference Website (Optional)</label>
                  <input class="field__input" type="url" id="reference_url" name="reference_url" placeholder="https://example.com">
                  <span class="field__error" data-error-for="reference_url" role="alert"></span>
                </div>
              </div>

              <div class="field" style="margin-bottom: 1.5rem;">
                <label class="field__label" for="description">Project Description <span class="field__req">*</span></label>
                <textarea class="field__textarea" id="description" name="description" rows="5" required placeholder="Briefly describe your goals, current tools, and key features needed."></textarea>
                <span class="field__error" data-error-for="description" role="alert"></span>
              </div>

              <p style="font-size: var(--text-xs); color: var(--color-ink-muted); margin-bottom: 1.25rem;">
                By submitting this form, you agree that your enquiry details may be processed via our configured external form processor solely to respond to your request. See our <a href="../privacy-policy/">Privacy Policy</a>.
              </p>

              <button class="btn btn--primary" type="submit">Submit Project Enquiry</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>
  ${renderFooter({ depth: 1 })}
`;
}

export function buildPrivacyPage() {
  const head = renderHead({
    title: 'Privacy Policy & Data Notice | Actorly Systems',
    description:
      'Privacy Policy, Contact Form Data Notice, and Cookie Policy for Actorly Systems (actorlysystems.space).',
    canonicalPath: '/privacy-policy/',
    depth: 1
  });

  return `${head}
<body>
  ${renderHeader({ depth: 1 })}
  <main id="main-content">
    <section class="section section--light" style="padding-top: clamp(3rem, 6vw, 5rem);">
      <div class="container container--narrow prose">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="../">Home</a> <span aria-hidden="true">/</span> <span>Privacy Policy</span>
        </nav>
        <h1 class="h1" style="margin-bottom: 1rem;">Privacy Policy</h1>
        <p class="lead">Last updated: November 2026</p>

        <h2>1. Overview</h2>
        <p>
          Actorly Systems ("we", "our", "us") respects your privacy. This website (<a href="https://actorlysystems.space/">actorlysystems.space</a>) is a static informational website designed without invasive visitor tracking.
        </p>

        <h2>2. Analytics &amp; Cookies</h2>
        <p>
          We do not run Google Analytics, advertising pixels, behavioral heatmaps, or third-party marketing cookies on this website. Standard static hosting infrastructure (such as GitHub Pages or Cloudflare) may process basic server access logs (such as IP address and user-agent) for security and delivery.
        </p>

        <h2>3. Contact Form Data Notice</h2>
        <p>
          When you submit a project enquiry through our Contact page, the information you provide (name, company, email address, phone/WhatsApp number, service selection, budget range, timeline, and project description) is transmitted to a configured third-party static form-processing provider solely to deliver your enquiry to our team and send you a confirmation email.
        </p>
        <ul>
          <li>We do not sell, rent, or trade your enquiry details to third parties.</li>
          <li>If no external form endpoint is active, no form data is transmitted by the website; you may contact us directly via email.</li>
        </ul>

        <h2>4. Simulated AI Demonstrations</h2>
        <p>
          The interactive AI demonstrations on this website are deterministic frontend simulations. Any prompts clicked or viewed in the demo run locally in your browser and are not stored or sent to external AI APIs.
        </p>

        <h2>5. Data Requests &amp; Contact</h2>
        <p>
          To request deletion or correction of enquiry correspondence you have sent to us, email <a data-config="email" href="mailto:actorlysystems@gmail.com">actorlysystems@gmail.com</a>.
        </p>
      </div>
    </section>
  </main>
  ${renderFooter({ depth: 1 })}
`;
}

export function buildTermsPage() {
  const head = renderHead({
    title: 'Terms & Conditions | Actorly Systems',
    description: 'Terms and Conditions governing the use of the Actorly Systems website and informational materials.',
    canonicalPath: '/terms-and-conditions/',
    depth: 1
  });

  return `${head}
<body>
  ${renderHeader({ depth: 1 })}
  <main id="main-content">
    <section class="section section--light" style="padding-top: clamp(3rem, 6vw, 5rem);">
      <div class="container container--narrow prose">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="../">Home</a> <span aria-hidden="true">/</span> <span>Terms &amp; Conditions</span>
        </nav>
        <h1 class="h1" style="margin-bottom: 1rem;">Terms &amp; Conditions</h1>
        <p class="lead">Last updated: November 2026</p>

        <h2>1. Informational Purpose</h2>
        <p>
          This website provides general information about the services and capabilities of Actorly Systems. Content on this website does not constitute a binding offer, fixed-price quote, or service-level guarantee.
        </p>

        <h2>2. Project Scoping &amp; Quotations</h2>
        <p>
          All client engagements are governed by a separate written Statement of Work (SOW) or service agreement detailing scope, deliverables, fees, timelines, and intellectual property ownership.
        </p>

        <h2>3. Concept Projects &amp; Simulated Demos</h2>
        <p>
          Items labelled as "Concept Project" or "Simulated Demo" represent internal architectural prototypes and frontend demonstrations created by Actorly Systems. They are not representations of live client deployments or guaranteed performance metrics.
        </p>

        <h2>4. Intellectual Property</h2>
        <p>
          All original text, layouts, code, and graphics published on this website belong to Actorly Systems unless otherwise noted.
        </p>

        <h2>5. External Links</h2>
        <p>
          Links to external platforms (such as LinkedIn or third-party documentation) are provided for convenience. Actorly Systems is not responsible for the content or privacy practices of external websites.
        </p>
      </div>
    </section>
  </main>
  ${renderFooter({ depth: 1 })}
`;
}

export function build404Page() {
  const head = renderHead({
    title: 'Page Not Found (404) | Actorly Systems',
    description: 'The page you requested could not be found on Actorly Systems.',
    canonicalPath: '/404.html',
    depth: 0
  });

  return `${head}
<body>
  ${renderHeader({ depth: 0 })}
  <main id="main-content">
    <section class="section section--light" style="padding-block: clamp(5rem, 12vw, 9rem); text-align:center;">
      <div class="container container--narrow">
        <span class="eyebrow" style="margin-bottom: 1rem;">404 — Not Found</span>
        <h1 class="h1" style="margin-bottom: 1rem;">This page does not exist.</h1>
        <p class="lead" style="margin-bottom: 2rem;">
          The link may have moved or been mistyped. You can return to the homepage or explore our solutions and services below.
        </p>
        <div class="btn-group" style="justify-content:center;">
          <a class="btn btn--primary" href="./">Back to Home</a>
          <a class="btn btn--secondary" href="./services/">View Services</a>
          <a class="btn btn--secondary" href="./contact/">Contact Us</a>
        </div>
      </div>
    </section>
  </main>
  ${renderFooter({ depth: 0 })}
`;
}
