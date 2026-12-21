import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { getDivisionBySlug, SOLUTION_DIVISIONS } from '@/data/solutions';
import { getServicesByDivision } from '@/data/services';
import {
  MagneticButton,
  RevealText,
  ScrollReveal,
  SplitText,
  StaggerContainer,
} from '@/components/animation';
import { SystemBlueprintCard } from '@/components/sections/SystemBlueprintCard';

export function generateStaticParams() {
  return SOLUTION_DIVISIONS.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const div = getDivisionBySlug(params.slug);
  if (!div) return { title: 'Solution — Actorly Systems' };
  return {
    title: `${div.title} — Actorly Systems`,
    description: div.heroSubtitle,
  };
}

export default function SolutionDivisionPage({ params }: { params: { slug: string } }) {
  const div = getDivisionBySlug(params.slug);
  if (!div) notFound();

  const divisionServices = getServicesByDivision(div.slug);

  return (
    <div className="pt-20">
      <section className="py-16 lg:py-24 bg-warm-white dark:bg-[#0E1213] border-b border-graphite/10 dark:border-white/10 transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-mono text-graphite/55 dark:text-warm-white/55 mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-teal-dark dark:hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/solutions/" className="hover:text-teal-dark dark:hover:text-white">Solutions</Link>
            <span>/</span>
            <span className="text-teal-dark dark:text-teal-light font-semibold">{div.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <RevealText>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-teal-light font-semibold">
                  • DIVISION {div.num}
                </span>
              </RevealText>
              <SplitText
                as="h1"
                text={div.title}
                mode="words"
                className="text-h1 text-graphite dark:text-white"
              />
              <RevealText delay={0.1}>
                <p className="text-lead text-graphite/75 dark:text-warm-white/75">{div.heroSubtitle}</p>
              </RevealText>
              <RevealText delay={0.2} className="pt-2 flex flex-wrap gap-3">
                <MagneticButton href="/contact/" variant="primary" size="lg">
                  Discuss {div.title}
                </MagneticButton>
                <MagneticButton href="/services/" variant="ghost-light" size="lg">
                  All 16 Services
                </MagneticButton>
              </RevealText>
            </div>

            <div className="lg:col-span-5">
              <ScrollReveal>
                <SystemBlueprintCard
                  code={div.blueprintCode}
                  title={div.title}
                  nodes={divisionServices.map((s) => s.title).slice(0, 4)}
                />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-pure-white dark:bg-[#111617] transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-teal-dark dark:text-teal-light font-semibold">
              Overview
            </span>
            <h2 className="text-2xl font-heading font-bold text-graphite dark:text-white">
              Engineered for business utility.
            </h2>
            <p className="text-base text-graphite/75 dark:text-warm-white/75 leading-relaxed">{div.overview}</p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-teal-dark dark:text-teal-light font-semibold">
              Key Outcomes
            </span>
            <ul className="space-y-3">
              {div.keyOutcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-3 text-sm sm:text-base text-graphite/80 dark:text-warm-white/80">
                  <CheckCircle2 className="w-5 h-5 text-teal-dark dark:text-cyber-blue shrink-0 mt-0.5" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 bg-soft-grey dark:bg-[#141A1B] transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8">
          <div className="mb-10 space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-teal-dark dark:text-teal-light font-semibold">
              Included Capabilities
            </span>
            <h2 className="text-h2 text-graphite dark:text-white">
              Services in {div.title}
            </h2>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {divisionServices.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}/`}
                data-stagger-item
                className="group p-6 rounded-2xl bg-pure-white dark:bg-[#171D1E] border border-graphite/10 dark:border-white/10 hover:border-teal/50 dark:hover:border-cyber-blue/45 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="font-mono text-[11px] text-teal-dark dark:text-teal-light font-semibold">
                    {srv.blueprintCode}
                  </span>
                  <h3 className="text-xl font-heading font-bold text-graphite dark:text-white group-hover:text-teal-dark dark:group-hover:text-cyber-blue transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-graphite/70 dark:text-warm-white/70 leading-relaxed">
                    {srv.subtitle}
                  </p>
                </div>
                <div className="pt-5 mt-5 border-t border-graphite/10 dark:border-white/10 inline-flex items-center gap-2 text-xs font-semibold text-teal-dark dark:text-cyber-blue">
                  <span>Explore service</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
}
