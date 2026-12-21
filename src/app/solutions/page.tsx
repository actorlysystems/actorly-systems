import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SOLUTION_DIVISIONS } from '@/data/solutions';
import { getServicesByDivision } from '@/data/services';
import {
  MagneticButton,
  RevealText,
  SplitText,
  StaggerContainer,
} from '@/components/animation';

export const metadata: Metadata = {
  title: 'Solutions — Actorly Systems',
  description:
    'Six specialized engineering divisions covering Digital Experiences, AI Solutions, Business Automation, Mobile Apps, Cloud Infrastructure, and Growth Care.',
};

export default function SolutionsPage() {
  return (
    <div className="pt-20">
      <section className="py-16 lg:py-24 bg-warm-white dark:bg-[#0E1213] border-b border-graphite/10 dark:border-white/10 transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs font-mono text-graphite/55 dark:text-warm-white/55 flex items-center gap-2">
            <Link href="/" className="hover:text-teal-dark dark:hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-teal-dark dark:text-teal-light font-semibold">Solutions</span>
          </nav>

          <RevealText>
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-teal-light font-semibold">
              • SOLUTIONS ARCHITECTURE
            </span>
          </RevealText>
          <SplitText
            as="h1"
            text="Six divisions designed to cover the full digital lifecycle."
            mode="words"
            className="text-h1 text-graphite dark:text-white max-w-3xl"
          />
          <RevealText delay={0.1}>
            <p className="text-lead text-graphite/75 dark:text-warm-white/75 max-w-2xl">
              Each division brings focused engineering capabilities that integrate seamlessly—whether you need a single system or a unified technology partner.
            </p>
          </RevealText>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-pure-white dark:bg-[#111617] transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {SOLUTION_DIVISIONS.map((div) => {
              const services = getServicesByDivision(div.slug);
              return (
                <div
                  key={div.slug}
                  data-stagger-item
                  className="rounded-3xl bg-warm-white dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 p-7 sm:p-8 flex flex-col justify-between hover:border-teal/50 dark:hover:border-cyber-blue/45 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(23,27,26,0.07)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-teal-dark dark:text-cyber-blue">
                        DIVISION {div.num}
                      </span>
                      <span className="font-mono text-[11px] text-graphite/50 dark:text-warm-white/45">
                        {div.blueprintCode}
                      </span>
                    </div>
                    <h2 className="text-2xl font-heading font-bold text-graphite dark:text-white">
                      {div.title}
                    </h2>
                    <p className="text-sm text-graphite/75 dark:text-warm-white/75 leading-relaxed">
                      {div.shortDesc}
                    </p>

                    <div className="pt-2 flex flex-wrap gap-2">
                      {services.map((srv) => (
                        <Link
                          key={srv.slug}
                          href={`/services/${srv.slug}/`}
                          className="px-3 py-1 rounded-full bg-pure-white dark:bg-white/5 border border-graphite/12 dark:border-white/10 text-xs font-medium text-graphite/80 dark:text-warm-white/80 hover:border-teal-dark hover:text-teal-dark dark:hover:text-cyber-blue transition-colors"
                        >
                          {srv.title}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-graphite/10 dark:border-white/10 flex items-center justify-between">
                    <Link
                      href={`/solutions/${div.slug}/`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-teal-dark dark:text-cyber-blue hover:text-graphite dark:hover:text-white transition-colors group"
                    >
                      <span>Explore Division</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </StaggerContainer>

          <div className="mt-16 rounded-3xl bg-charcoal text-warm-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-heading font-bold text-white">
                Not sure which division fits your requirement?
              </h2>
              <p className="text-sm text-warm-white/70">
                Share your operational goals and we will recommend a practical scope.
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
