import type { Metadata } from 'next';
import Link from 'next/link';
import { MagneticButton, RevealText, SplitText } from '@/components/animation';
import { WorkShowcase } from '@/components/sections/WorkShowcase';

export const metadata: Metadata = {
  title: 'Our Work — Actorly Systems',
  description:
    'System blueprints and internal engineering concept case studies across e-commerce, AI copilots, operations software, and mobile apps.',
};

export default function WorkPage() {
  return (
    <div className="pt-20">
      <section className="py-16 lg:py-24 bg-warm-white dark:bg-[#0E1213] border-b border-graphite/10 dark:border-white/10 transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs font-mono text-graphite/55 dark:text-warm-white/55 flex items-center gap-2">
            <Link href="/" className="hover:text-teal-dark dark:hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-teal-dark dark:text-teal-light font-semibold">Our Work</span>
          </nav>

          <RevealText>
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-teal-light font-semibold">
              • CONCEPT ARCHITECTURES
            </span>
          </RevealText>
          <SplitText
            as="h1"
            text="System blueprints & concept case studies."
            mode="words"
            className="text-h1 text-graphite dark:text-white max-w-3xl"
          />
          <RevealText delay={0.1}>
            <p className="text-lead text-graphite/75 dark:text-warm-white/75 max-w-2xl">
              Each concept below is an internal Actorly Systems prototype illustrating how we structure real-world web, AI, custom software, and mobile systems—without fabricated client metrics.
            </p>
          </RevealText>
        </div>
      </section>

      <section className="py-20 bg-soft-grey dark:bg-[#121718] transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8">
          <WorkShowcase />

          <div className="mt-16 rounded-3xl bg-charcoal text-warm-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-heading font-bold text-white">
                Have a real system you want engineered?
              </h2>
              <p className="text-sm text-warm-white/70">
                Share your requirements and we will design a custom blueprint tailored to your operations.
              </p>
            </div>
            <MagneticButton href="/contact/" variant="primary" size="lg">
              Start a Project
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
