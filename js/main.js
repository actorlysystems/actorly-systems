import { SITE_CONFIG } from '../data/site-config.js';
import { initNavigation } from './navigation.js';
import { initAnimations } from './animations.js';
import { initEnquiryForm } from './forms.js';
import { initAiDemos } from './ai-demo.js';
import { initPortfolioFilters } from './portfolio.js';

function hydrateSiteConfig() {
  // Copyright year
  document.querySelectorAll('[data-config="year"]').forEach((el) => {
    el.textContent = String(SITE_CONFIG.copyrightYear);
  });

  // Email links
  document.querySelectorAll('[data-config="email"]').forEach((el) => {
    if (!SITE_CONFIG.email) {
      el.hidden = true;
      return;
    }
    el.textContent = SITE_CONFIG.email;
    if (el.tagName === 'A') {
      el.href = `mailto:${SITE_CONFIG.email}`;
    }
  });

  // Optional phone
  document.querySelectorAll('[data-config-wrap="phone"]').forEach((wrap) => {
    if (!SITE_CONFIG.phone) {
      wrap.hidden = true;
      return;
    }
    const el = wrap.querySelector('[data-config="phone"]');
    if (el) {
      el.textContent = SITE_CONFIG.phone;
      if (el.tagName === 'A') el.href = `tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`;
    }
  });

  // Optional WhatsApp
  document.querySelectorAll('[data-config-wrap="whatsapp"]').forEach((wrap) => {
    if (!SITE_CONFIG.whatsapp) {
      wrap.hidden = true;
      return;
    }
    const el = wrap.querySelector('[data-config="whatsapp"]');
    if (el && el.tagName === 'A') {
      el.href = `https://wa.me/${SITE_CONFIG.whatsapp}`;
    }
  });

  // Optional Social Links (hide if unverified/empty)
  ['linkedin', 'instagram'].forEach((network) => {
    const url = SITE_CONFIG.social[network];
    document.querySelectorAll(`[data-config-social="${network}"]`).forEach((el) => {
      if (!url) {
        el.hidden = true;
      } else if (el.tagName === 'A') {
        el.href = url;
        el.hidden = false;
      }
    });
  });
}

function initFaqs() {
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateSiteConfig();
  initNavigation();
  initFaqs();
  initAiDemos();
  initPortfolioFilters();
  initEnquiryForm();

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  initAnimations();
});
