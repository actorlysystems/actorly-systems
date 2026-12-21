import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICES_LIST } from '@/data/services';
import {
  MagneticButton,
  RevealText,
  SplitText,
  StaggerContainer,
} from '@/components/animation';

export const metadata: Metadata = {
  title: 'Services — Actorly Systems',
  description:
    'Explore all 16 specialized technology services at Actorly Systems, delivered under custom quotation.',
};

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <section className="py-16 lg:py-24 bg-warm-white dark:bg-[#0E1213] border-b border-graphite/10 dark:border-white/10 transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs font-mono text-graphite/55 dark:text-warm-white/55 flex items-center gap-2">
            <Link href="/" className="hover:text-teal-dark dark:hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-teal-dark dark:text-teal-light font-semibold">Services</span>
          </nav>

          <RevealText>
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-teal-light font-semibold">
              • CAPABILITIES DIRECTORY
            </span>
          </RevealText>
          <SplitText
            as="h1"
            text="Sixteen specialized services, delivered under custom quotation."
            mode="words"
            className="text-h1 text-graphite dark:text-white max-w-3xl"
          />
          <RevealText delay={0.1}>
            <p className="text-lead text-graphite/75 dark:text-warm-white/75 max-w-2xl">
              Every project is scoped to your business operations, timeline, and technical requirements—never forced into rigid packages.
            </p>
          </RevealText>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-pure-white dark:bg-[#111617] transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_LIST.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}/`}
                data-stagger-item
                data-cursor="service"
                className="group rounded-2xl bg-warm-white dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 hover:border-teal/60 dark:hover:border-cyber-blue/45 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(23,27,26,0.08)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-teal-dark dark:text-teal-light font-semibold">{srv.divisionName}</span>
                    <span className="text-graphite/45 dark:text-warm-white/45">{srv.blueprintCode}</span>
                  </div>
                  <h2 className="text-xl font-heading font-bold text-graphite dark:text-white group-hover:text-teal-dark dark:group-hover:text-cyber-blue transition-colors">
                    {srv.title}
                  </h2>
                  <p className="text-sm text-graphite/70 dark:text-warm-white/70 leading-relaxed">
                    {srv.subtitle}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-graphite/10 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-teal-dark dark:text-cyber-blue">
                  <span>View Service Details</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </StaggerContainer>

          <div className="mt-16 rounded-3xl bg-charcoal text-warm-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-heading font-bold text-white">
                Need a custom quotation across multiple services?
              </h2>
              <p className="text-sm text-warm-white/70">
                Tell us what you need and we will reply with clear next steps.
              </p>
            </div>
            <MagneticButton href="/contact/" variant="primary" size="lg">
              Request Custom Quotation
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
