/**
 * Actorly Systems — Simulated AI Interface Demonstrations
 * Note: All responses below are deterministic frontend simulations for
 * architectural demonstration. No live AI API keys are exposed client-side.
 */
const DEMO_SCENARIOS = {
  support: {
    label: 'Customer Support',
    initial: [
      {
        role: 'assistant',
        text: 'Hello. I am the simulated support assistant for a retail storefront. Ask about order tracking, return windows, or GST invoices.'
      }
    ],
    prompts: [
      {
        q: 'Where is order #AS-4082?',
        a: 'Simulated response: Order #AS-4082 is currently in transit via BlueDart Express (AWB #BD992104) and scheduled for delivery tomorrow by 18:00 IST. Would you like the tracking link sent to your registered email?'
      },
      {
        q: 'What is your return policy?',
        a: 'Simulated response: Unused items in original packaging can be returned within 14 days of delivery. I can initiate a pickup request once you confirm your order number and pickup PIN code.'
      },
      {
        q: 'Can I get a GST invoice?',
        a: 'Simulated response: Yes. Please share your 15-digit GSTIN and company name, and our billing automation will attach a revised tax invoice to your order record.'
      }
    ]
  },
  knowledge: {
    label: 'Knowledge Assistant',
    initial: [
      {
        role: 'assistant',
        text: 'Simulated internal knowledge assistant ready. Select a query to see how teams retrieve SOPs, onboarding steps, or technical documentation.'
      }
    ],
    prompts: [
      {
        q: 'How do we deploy a staging release?',
        a: 'Simulated response (Source: Engineering SOP v2.4): Merge into the `staging` branch, verify the GitHub Actions build check passes, and run the post-deploy smoke checklist in Section 4 before promoting to production.'
      },
      {
        q: 'What is our client onboarding checklist?',
        a: 'Simulated response (Source: Delivery Playbook): 1) Scope sign-off, 2) Repository & domain access, 3) Staging environment provisioning, 4) Weekly milestone cadence setup.'
      },
      {
        q: 'Which form providers work with static sites?',
        a: 'Simulated response (Source: Static Architecture Guide): Formspree, Basin, Web3Forms, or Getform integrate cleanly with static HTML sites via HTTPS POST without exposing credentials.'
      }
    ]
  },
  lead: {
    label: 'Lead Qualification',
    initial: [
      {
        role: 'assistant',
        text: 'Simulated lead qualification workflow. Choose a visitor scenario to inspect how structured intake data is gathered before routing to your team.'
      }
    ],
    prompts: [
      {
        q: 'We need an e-commerce store + ERP sync',
        a: 'Simulated qualification: Captured scope [E-commerce Development + API Integration]. Next step: ask for SKU count, current accounting/ERP platform, and target launch window before scheduling a technical discovery call.'
      },
      {
        q: 'Looking for WhatsApp support automation',
        a: 'Simulated qualification: Captured scope [WhatsApp AI Assistant + Knowledge Base]. Next step: confirm WhatsApp Business API eligibility, monthly support volume, and human handoff hours.'
      },
      {
        q: 'Need a custom internal operations portal',
        a: 'Simulated qualification: Captured scope [Custom Software & Business Systems]. Next step: identify user roles, existing spreadsheets/tools to replace, and authentication requirements.'
      }
    ]
  }
};

export function initAiDemos() {
  const shells = document.querySelectorAll('[data-ai-demo]');
  shells.forEach((shell) => {
    const tabs = shell.querySelectorAll('[data-demo-tab]');
    const log = shell.querySelector('[data-demo-log]');
    const promptContainer = shell.querySelector('[data-demo-prompts]');
    if (!log || !promptContainer) return;

    let currentKey = 'support';

    const appendMsg = (role, text) => {
      const div = document.createElement('div');
      div.className = `ai-msg ai-msg--${role}`;
      div.textContent = text;
      log.appendChild(div);
      log.scrollTop = log.scrollHeight;
    };

    const renderScenario = (key) => {
      currentKey = key;
      const scenario = DEMO_SCENARIOS[key];
      if (!scenario) return;

      tabs.forEach((t) => {
        const active = t.dataset.demoTab === key;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      log.textContent = '';
      scenario.initial.forEach((m) => appendMsg(m.role, m.text));

      promptContainer.textContent = '';
      scenario.prompts.forEach((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ai-prompt-btn';
        btn.textContent = item.q;
        btn.addEventListener('click', () => {
          appendMsg('user', item.q);
          window.setTimeout(() => {
            appendMsg('assistant', item.a);
          }, 260);
        });
        promptContainer.appendChild(btn);
      });
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        renderScenario(tab.dataset.demoTab);
      });
    });

    renderScenario(currentKey);
  });
}
