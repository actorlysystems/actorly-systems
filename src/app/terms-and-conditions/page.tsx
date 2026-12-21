import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_INFO } from '@/data/navigation';

export const metadata: Metadata = {
  title: 'Terms & Conditions — Actorly Systems',
  description: 'Terms & Conditions for Actorly Systems (actorlysystems.space).',
};

export default function TermsPage() {
  return (
    <div className="pt-20">
      <section className="py-16 lg:py-24 bg-warm-white dark:bg-[#0E1213] transition-colors duration-300">
        <div className="max-w-narrow mx-auto px-5 sm:px-8 space-y-8">
          <nav aria-label="Breadcrumb" className="text-xs font-mono text-graphite/55 dark:text-warm-white/55 flex items-center gap-2">
            <Link href="/" className="hover:text-teal-dark dark:hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-teal-dark dark:text-teal-light font-semibold">Terms &amp; Conditions</span>
          </nav>

          <div className="space-y-3 border-b border-graphite/10 dark:border-white/10 pb-6">
            <span className="font-mono text-xs text-teal-dark dark:text-teal-light uppercase tracking-widest">
              Effective November 2026
            </span>
            <h1 className="text-h1 text-graphite dark:text-white">Terms &amp; Conditions</h1>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-graphite/80 dark:text-warm-white/80 leading-relaxed">
            <p>
              By accessing <strong>actorlysystems.space</strong>, you agree to the following terms governing informational use of this website.
            </p>
            <h2 className="text-xl font-heading font-bold text-graphite dark:text-white">
              1. Informational Content &amp; Concept Projects
            </h2>
            <p>
              Service descriptions, architectural blueprints, and concept case studies (such as Meridian Specialty Goods, Kestrel Support Copilot, Verve Dispatch Portal, and Solis Clinic) are presented as internal engineering demonstrations illustrating technical capability.
            </p>
            <h2 className="text-xl font-heading font-bold text-graphite dark:text-white">
              2. Project Engagements &amp; Quotations
            </h2>
            <p>
              All client engagements, deliverables, timelines, intellectual property transfers, and payment milestones are governed exclusively by a mutually executed Statement of Work (SOW) or service agreement. Submitting an enquiry form does not create a binding contract.
            </p>
            <h2 className="text-xl font-heading font-bold text-graphite dark:text-white">
              3. Simulated AI Demos
            </h2>
            <p>
              On-site AI chat experiences are local simulations provided for preview purposes only and do not constitute live automated advice or binding commitments.
            </p>
            <h2 className="text-xl font-heading font-bold text-graphite dark:text-white">
              4. Contact
            </h2>
            <p>
              Questions regarding these terms may be sent to{' '}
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
