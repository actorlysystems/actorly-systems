import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_INFO } from '@/data/navigation';

export const metadata: Metadata = {
  title: 'Privacy Policy — Actorly Systems',
  description: 'Privacy Policy for Actorly Systems (actorlysystems.space).',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-20">
      <section className="py-16 lg:py-24 bg-warm-white dark:bg-[#0E1213] transition-colors duration-300">
        <div className="max-w-narrow mx-auto px-5 sm:px-8 space-y-8">
          <nav aria-label="Breadcrumb" className="text-xs font-mono text-graphite/55 dark:text-warm-white/55 flex items-center gap-2">
            <Link href="/" className="hover:text-teal-dark dark:hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-teal-dark dark:text-teal-light font-semibold">Privacy Policy</span>
          </nav>

          <div className="space-y-3 border-b border-graphite/10 dark:border-white/10 pb-6">
            <span className="font-mono text-xs text-teal-dark dark:text-teal-light uppercase tracking-widest">
              Effective November 2026
            </span>
            <h1 className="text-h1 text-graphite dark:text-white">Privacy Policy</h1>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-graphite/80 dark:text-warm-white/80 leading-relaxed">
            <p>
              Actorly Systems respects your privacy. This website operates with zero third-party analytics trackers, zero marketing cookies, and zero behavioral advertising pixels.
            </p>
            <h2 className="text-xl font-heading font-bold text-graphite dark:text-white">
              1. Information You Submit
            </h2>
            <p>
              When you submit a project enquiry via our Contact form, the details you enter (name, company name, email address, phone/WhatsApp number, service selection, budget range, timeline, and project description) are transmitted securely via FormSubmit directly to{' '}
              <a href={`mailto:${SITE_INFO.email}`} className="text-teal-dark dark:text-cyber-blue underline">
                {SITE_INFO.email}
              </a>{' '}
              solely to respond to your enquiry.
            </p>
            <h2 className="text-xl font-heading font-bold text-graphite dark:text-white">
              2. Simulated AI Demonstrations
            </h2>
            <p>
              Interactive AI chat previews on this website run strictly as deterministic local frontend simulations. No prompts or interactions in the demo are sent to external AI APIs or stored on remote servers.
            </p>
            <h2 className="text-xl font-heading font-bold text-graphite dark:text-white">
              3. Session Storage Usage
            </h2>
            <p>
              Your browser’s temporary <code>sessionStorage</code> may record whether the introductory loading screen has played during your current tab session so navigation stays fast. No personal identifiers are stored.
            </p>
            <h2 className="text-xl font-heading font-bold text-graphite dark:text-white">
              4. Contact
            </h2>
            <p>
              For privacy questions or data removal requests regarding prior enquiries, write to{' '}
              <a href={`mailto:${SITE_INFO.email}`} className="text-teal-dark dark:text-cyber-blue underline">
                {SITE_INFO.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
