import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { CONCEPT_PROJECTS, getConceptBySlug } from '@/data/work';
import {
  MagneticButton,
  RevealText,
  ScrollReveal,
  SplitText,
} from '@/components/animation';
import { SystemBlueprintCard } from '@/components/sections/SystemBlueprintCard';

export function generateStaticParams() {
  return CONCEPT_PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getConceptBySlug(params.slug);
  if (!project) return { title: 'Case Study — Actorly Systems' };
  return {
    title: `${project.shortTitle} — Concept Case Study | Actorly Systems`,
    description: project.summary,
  };
}

export default function ConceptCaseStudyPage({ params }: { params: { slug: string } }) {
  const project = getConceptBySlug(params.slug);
  if (!project) notFound();

  const related = project.relatedSlugs
    .map((slug) => getConceptBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="pt-20">
      <section className="py-16 lg:py-24 bg-warm-white dark:bg-[#0E1213] border-b border-graphite/10 dark:border-white/10 transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-mono text-graphite/55 dark:text-warm-white/55 mb-6 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-teal-dark dark:hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/work/" className="hover:text-teal-dark dark:hover:text-white">Our Work</Link>
            <span>/</span>
            <span className="text-teal-dark dark:text-teal-light font-semibold">{project.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <RevealText>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-teal-light font-semibold">
                  • {project.tag}
                </span>
              </RevealText>
              <SplitText
                as="h1"
                text={project.title}
                mode="words"
                className="text-h1 text-graphite dark:text-white"
              />
              <RevealText delay={0.1}>
                <p className="text-lead text-graphite/75 dark:text-warm-white/75">{project.summary}</p>
              </RevealText>
              <div className="flex flex-wrap gap-2 pt-1">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-pure-white dark:bg-white/5 border border-graphite/12 dark:border-white/10 text-xs font-medium text-graphite/80 dark:text-warm-white/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <ScrollReveal>
                <SystemBlueprintCard
                  code={project.blueprintCode}
                  title={project.shortTitle}
                  accent={project.accentColor}
                  nodes={project.technologies.slice(0, 4)}
                />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-pure-white dark:bg-[#111617] transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8 space-y-12">
          {/* Honest Concept Status Notice */}
          <div className="p-5 rounded-2xl bg-soft-grey dark:bg-[#161C1D] border border-graphite/12 dark:border-white/10 flex items-start gap-3 text-sm text-graphite/80 dark:text-warm-white/80">
            <Info className="w-5 h-5 text-teal-dark dark:text-cyber-blue shrink-0 mt-0.5" />
            <p>{project.disclaimer}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal className="p-7 rounded-2xl bg-warm-white dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-teal-dark dark:text-teal-light font-semibold">
                The Challenge
              </span>
              <h2 className="text-xl font-heading font-bold text-graphite dark:text-white">
                Operational friction to solve
              </h2>
              <p className="text-sm sm:text-base text-graphite/75 dark:text-warm-white/75 leading-relaxed">
                {project.challenge}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="p-7 rounded-2xl bg-warm-white dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-teal-dark dark:text-teal-light font-semibold">
                Proposed Solution
              </span>
              <h2 className="text-xl font-heading font-bold text-graphite dark:text-white">
                Architectural response
              </h2>
              <p className="text-sm sm:text-base text-graphite/75 dark:text-warm-white/75 leading-relaxed">
                {project.proposedSolution}
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal className="p-8 rounded-3xl bg-charcoal text-warm-white space-y-5 border border-white/10">
            <span className="font-mono text-xs uppercase tracking-widest text-cyber-blue">
              Implementation Architecture
            </span>
            <h2 className="text-2xl font-heading font-bold text-white">
              System components &amp; engineering patterns
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.implementationArchitecture.map((item) => (
                <li
                  key={item}
                  className="p-4 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-3 text-sm text-warm-white/85"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyber-blue shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Related Concepts */}
          <div className="pt-4">
            <h2 className="text-2xl font-heading font-bold text-graphite dark:text-white mb-6">
              Related Concept Blueprints
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/work/${rel.slug}/`}
                  className="group p-6 rounded-2xl bg-warm-white dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 hover:border-teal/50 dark:hover:border-cyber-blue/45 transition-all"
                >
                  <span className="font-mono text-xs text-teal-dark dark:text-teal-light font-semibold">
                    {rel.tag}
                  </span>
                  <h3 className="text-lg font-heading font-bold text-graphite dark:text-white mt-1 group-hover:text-teal-dark dark:group-hover:text-cyber-blue transition-colors">
                    {rel.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-dark dark:text-cyber-blue">
                    View Case Study <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-soft-grey dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-2xl font-heading font-bold text-graphite dark:text-white">
                Want a similar architecture built for your business?
              </h2>
              <p className="text-sm text-graphite/70 dark:text-warm-white/70">
                Let’s review your workflow and prepare a tailored technical scope.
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
