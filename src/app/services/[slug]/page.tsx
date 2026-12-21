import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { getServiceBySlug, SERVICES_LIST } from '@/data/services';
import { CONCEPT_PROJECTS } from '@/data/work';
import { PROCESS_STAGES } from '@/data/home';
import {
  MagneticButton,
  RevealText,
  ScrollReveal,
  SplitText,
  StaggerContainer,
} from '@/components/animation';
import { SystemBlueprintCard } from '@/components/sections/SystemBlueprintCard';

export function generateStaticParams() {
  return SERVICES_LIST.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const srv = getServiceBySlug(params.slug);
  if (!srv) return { title: 'Service — Actorly Systems' };
  return {
    title: `${srv.title} — Actorly Systems`,
    description: srv.subtitle,
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const srv = getServiceBySlug(params.slug);
  if (!srv) notFound();

  const related = srv.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const featuredConcept = CONCEPT_PROJECTS[0];

  const faqJsonLd =
    srv.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: srv.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <div className="pt-20">
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-warm-white dark:bg-[#0E1213] border-b border-graphite/10 dark:border-white/10 transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-mono text-graphite/55 dark:text-warm-white/55 mb-6 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-teal-dark dark:hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/services/" className="hover:text-teal-dark dark:hover:text-white">Services</Link>
            <span>/</span>
            <span className="text-teal-dark dark:text-teal-light font-semibold">{srv.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <RevealText>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-teal-light font-semibold">
                  • {srv.divisionName}
                </span>
              </RevealText>
              <SplitText
                as="h1"
                text={srv.title}
                mode="words"
                className="text-h1 text-graphite dark:text-white"
              />
              <RevealText delay={0.1}>
                <p className="text-lead text-graphite/75 dark:text-warm-white/75">{srv.subtitle}</p>
              </RevealText>
              <RevealText delay={0.18} className="pt-2 flex flex-wrap gap-3">
                <MagneticButton href="/contact/" variant="primary" size="lg">
                  Discuss This Service
                </MagneticButton>
                <MagneticButton
                  href={`/solutions/${srv.divisionSlug}/`}
                  variant="ghost-light"
                  size="lg"
                >
                  View Division
                </MagneticButton>
              </RevealText>
            </div>

            <div className="lg:col-span-5">
              <ScrollReveal>
                <SystemBlueprintCard
                  code={srv.blueprintCode}
                  title={srv.title}
                  nodes={['Discovery', 'Architecture', 'Implementation', 'Support']}
                />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Problems Addressed */}
      <section className="py-20 bg-pure-white dark:bg-[#111617] transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-teal-dark dark:text-teal-light font-semibold">
              Overview
            </span>
            <h2 className="text-2xl font-heading font-bold text-graphite dark:text-white">
              Built for practical operational reliability.
            </h2>
            <p className="text-base text-graphite/75 dark:text-warm-white/75 leading-relaxed">{srv.overview}</p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-teal-dark dark:text-teal-light font-semibold">
              Business Problems Addressed
            </span>
            <ul className="space-y-3">
              {srv.problemsAddressed.map((prob) => (
                <li
                  key={prob}
                  className="p-4 rounded-xl bg-warm-white dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 flex items-start gap-3 text-sm text-graphite/80 dark:text-warm-white/80"
                >
                  <AlertTriangle className="w-4 h-4 text-teal-dark dark:text-cyber-blue shrink-0 mt-0.5" />
                  <span>{prob}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What We Provide / Benefits / Use Cases */}
      <section className="py-20 bg-soft-grey dark:bg-[#141A1B] transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <ScrollReveal className="p-7 rounded-2xl bg-pure-white dark:bg-[#171D1E] border border-graphite/10 dark:border-white/10 space-y-4">
            <h3 className="text-xl font-heading font-bold text-graphite dark:text-white">
              What We Provide
            </h3>
            <ul className="space-y-3">
              {srv.whatWeProvide.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-graphite/80 dark:text-warm-white/80">
                  <CheckCircle2 className="w-4 h-4 text-teal-dark dark:text-cyber-blue shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="p-7 rounded-2xl bg-pure-white dark:bg-[#171D1E] border border-graphite/10 dark:border-white/10 space-y-4">
            <h3 className="text-xl font-heading font-bold text-graphite dark:text-white">
              Business Benefits
            </h3>
            <ul className="space-y-3">
              {srv.benefits.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-graphite/80 dark:text-warm-white/80">
                  <CheckCircle2 className="w-4 h-4 text-teal-dark dark:text-cyber-blue shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={0.16} className="p-7 rounded-2xl bg-pure-white dark:bg-[#171D1E] border border-graphite/10 dark:border-white/10 space-y-4">
            <h3 className="text-xl font-heading font-bold text-graphite dark:text-white">
              Industry Use Cases
            </h3>
            <ul className="space-y-3">
              {srv.useCases.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-graphite/80 dark:text-warm-white/80">
                  <CheckCircle2 className="w-4 h-4 text-teal-dark dark:text-cyber-blue shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* Delivery Process + Featured Concept */}
      <section className="py-20 bg-pure-white dark:bg-[#111617] transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8 space-y-16">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-teal-dark dark:text-teal-light font-semibold">
                  Delivery Process
                </span>
                <h2 className="text-2xl font-heading font-bold text-graphite dark:text-white mt-1">
                  7-stage engineering cadence
                </h2>
              </div>
              <MagneticButton href="/contact/" variant="secondary" size="md">
                Request a Custom Quotation
              </MagneticButton>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {PROCESS_STAGES.map((stage) => (
                <div
                  key={stage.num}
                  className="p-4 rounded-xl bg-warm-white dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 space-y-1.5"
                >
                  <span className="font-mono text-xs text-teal-dark dark:text-cyber-blue font-semibold">
                    {stage.num}
                  </span>
                  <h3 className="text-sm font-heading font-bold text-graphite dark:text-white">
                    {stage.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>

          {/* Concept Highlight */}
          <div className="rounded-3xl bg-charcoal text-warm-white p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/10">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs text-cyber-blue uppercase tracking-wider">
                Featured Concept Blueprint
              </span>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-white">
                {featuredConcept.title}
              </h3>
              <p className="text-sm text-warm-white/75">{featuredConcept.summary}</p>
            </div>
            <MagneticButton
              href={`/work/${featuredConcept.slug}/`}
              variant="primary"
              size="md"
            >
              Inspect Blueprint
            </MagneticButton>
          </div>

          {/* FAQs */}
          <div className="max-w-3xl space-y-4">
            <h2 className="text-2xl font-heading font-bold text-graphite dark:text-white">FAQs</h2>
            <div className="space-y-3">
              {srv.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl bg-warm-white dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 p-5"
                >
                  <summary className="cursor-pointer font-heading font-semibold text-graphite dark:text-white list-none flex items-center justify-between gap-4">
                    <span>{faq.question}</span>
                    <span className="text-teal-dark dark:text-cyber-blue text-lg group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-graphite/75 dark:text-warm-white/75 leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Related Services */}
          <div>
            <h2 className="text-2xl font-heading font-bold text-graphite dark:text-white mb-6">
              Related Services
            </h2>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}/`}
                  data-stagger-item
                  className="group p-6 rounded-2xl bg-warm-white dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 hover:border-teal/50 dark:hover:border-cyber-blue/45 transition-all"
                >
                  <span className="font-mono text-[11px] text-teal-dark dark:text-teal-light font-semibold">
                    {rel.divisionName}
                  </span>
                  <h3 className="text-lg font-heading font-bold text-graphite dark:text-white mt-1 group-hover:text-teal-dark dark:group-hover:text-cyber-blue transition-colors">
                    {rel.title}
                  </h3>
                  <p className="text-sm text-graphite/70 dark:text-warm-white/70 mt-2 line-clamp-2">
                    {rel.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-dark dark:text-cyber-blue">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>
    </div>
  );
}
