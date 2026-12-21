import type { Metadata } from 'next';
import { MagneticButton } from '@/components/animation';

export const metadata: Metadata = {
  title: 'Page Not Found (404) — Actorly Systems',
  description: 'The page you requested could not be found on Actorly Systems.',
};

export default function NotFound() {
  return (
    <section className="pt-32 pb-24 lg:py-40 bg-warm-white dark:bg-[#0E1213] transition-colors duration-300">
      <div className="max-w-narrow mx-auto px-5 sm:px-8 text-center space-y-6">
        <span className="inline-block font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-teal-light font-semibold">
          • 404 — Not Found
        </span>
        <h1 className="text-h1 text-graphite dark:text-white">
          This page does not exist.
        </h1>
        <p className="text-lead text-graphite/75 dark:text-warm-white/75 max-w-xl mx-auto">
          The link may have moved or been mistyped. You can return to the homepage or explore our solutions and services below.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <MagneticButton href="/" variant="primary" size="lg">
            Back to Home
          </MagneticButton>
          <MagneticButton href="/services/" variant="secondary" size="lg">
            View Services
          </MagneticButton>
          <MagneticButton href="/contact/" variant="ghost-light" size="lg">
            Contact Us
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
