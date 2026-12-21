export interface AiPromptOption {
  prompt: string;
  response: string;
}

export interface AiDemoTab {
  id: 'support' | 'knowledge' | 'triage';
  label: string;
  greeting: string;
  options: AiPromptOption[];
}

export const AI_DEMO_TABS: AiDemoTab[] = [
  {
    id: 'support',
    label: 'Support',
    greeting:
      'Hello. I am the simulated support assistant for a retail storefront. Ask about order tracking, return windows, or GST invoices.',
    options: [
      {
        prompt: 'Where is order #AS-4082?',
        response:
          'Simulated response: Order #AS-4082 is currently in transit via BlueDart Express (AWB #BD992104) and scheduled for delivery tomorrow by 18:00 IST. Would you like the tracking link sent to your registered email?',
      },
      {
        prompt: 'What is your return policy?',
        response:
          'Simulated response: Unused items in original packaging can be returned within 14 days of delivery. I can initiate a pickup request once you confirm your order number and pickup PIN code.',
      },
      {
        prompt: 'Can I get a GST invoice?',
        response:
          'Simulated response: Yes. Please share your 15-digit GSTIN and company name, and our billing automation will attach a revised tax invoice to your order record.',
      },
    ],
  },
  {
    id: 'knowledge',
    label: 'Knowledge',
    greeting:
      'Simulated internal knowledge assistant ready. Select a query to see how teams retrieve SOPs, onboarding steps, or technical documentation.',
    options: [
      {
        prompt: 'How do we deploy a staging release?',
        response:
          'Simulated response (Source: Engineering SOP v2.4): Merge into the staging branch, verify the GitHub Actions build check passes, and run the post-deploy smoke checklist in Section 4 before promoting to production.',
      },
      {
        prompt: 'What is our client onboarding checklist?',
        response:
          'Simulated response (Source: Delivery Playbook): 1) Scope sign-off, 2) Repository & domain access, 3) Staging environment provisioning, 4) Weekly milestone cadence setup.',
      },
      {
        prompt: 'Which form providers work with static sites?',
        response:
          'Simulated response (Source: Static Architecture Guide): Formspree, Basin, Web3Forms, or Getform integrate cleanly with static HTML sites via HTTPS POST without exposing credentials.',
      },
    ],
  },
  {
    id: 'triage',
    label: 'Lead Triage',
    greeting:
      'Simulated lead qualification workflow. Choose a visitor scenario to inspect how structured intake data is gathered before routing to your team.',
    options: [
      {
        prompt: 'We need an e-commerce store + ERP sync',
        response:
          'Simulated qualification: Captured scope [E-commerce Development + API Integration]. Next step: ask for SKU count, current accounting/ERP platform, and target launch window before scheduling a technical discovery call.',
      },
      {
        prompt: 'Looking for WhatsApp support automation',
        response:
          'Simulated qualification: Captured scope [WhatsApp AI Assistant + Knowledge Base]. Next step: confirm WhatsApp Business API eligibility, monthly support volume, and human handoff hours.',
      },
      {
        prompt: 'Need a custom internal operations portal',
        response:
          'Simulated qualification: Captured scope [Custom Software & Business Systems]. Next step: identify user roles, existing spreadsheets/tools to replace, and authentication requirements.',
      },
    ],
  },
];
