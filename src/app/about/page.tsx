import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BackgroundMotion,
  MagneticButton,
  RevealText,
  ScrollReveal,
  SplitText,
  StaggerContainer,
} from '@/components/animation';
import { SystemBlueprintCard } from '@/components/sections/SystemBlueprintCard';

export const metadata: Metadata = {
  title: 'About — Actorly Systems',
  description:
    'Engineering clarity into digital business. Learn about Actorly Systems, our mission, vision, values, and commitment to long-term maintainability.',
};

const CORE_VALUES = [
  {
    num: '01',
    title: 'Innovation',
    desc: 'Applying modern software and practical AI where they genuinely improve workflows, speed, and reliability.',
  },
  {
    num: '02',
    title: 'Quality',
    desc: 'Writing clean, accessible, version-controlled code designed to stand up to real production usage.',
  },
  {
    num: '03',
    title: 'Integrity',
    desc: 'Honest scoping, transparent communication, and clear disclaimers without inflated claims or lock-in.',
  },
  {
    num: '04',
    title: 'Simplicity',
    desc: 'Removing unnecessary complexity so teams can understand, operate, and evolve their systems with confidence.',
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      <section className="py-16 lg:py-24 bg-warm-white dark:bg-[#0E1213] border-b border-graphite/10 dark:border-white/10 relative overflow-hidden transition-colors duration-300">
        <div className="absolute inset-0 bg-light-grid dark:bg-cyber-grid opacity-60 dark:opacity-25 pointer-events-none" />
        <div className="relative z-10 max-w-site mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-mono text-graphite/55 dark:text-warm-white/55 mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-teal-dark dark:hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-teal-dark dark:text-teal-light font-semibold">About</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <RevealText>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-teal-light font-semibold">
                  • ABOUT ACTORLY SYSTEMS
                </span>
              </RevealText>
              <SplitText
                as="h1"
                text="Engineering clarity into digital business."
                mode="words"
                className="text-h1 text-graphite dark:text-white"
              />
              <RevealText delay={0.12}>
                <p className="text-lead text-graphite/75 dark:text-warm-white/75 max-w-2xl">
                  Bridging fragmented digital vendors with unified engineering—serving startups, established companies, e-commerce brands, and international clients from India and beyond.
                </p>
              </RevealText>
            </div>

            <div className="lg:col-span-5">
              <ScrollReveal>
                <SystemBlueprintCard
                  code="ORG // UNIFIED-PARTNER"
                  title="Actorly Engineering Model"
                  nodes={['Web & UX', 'AI Copilots', 'Automation', 'Cloud & Care']}
                />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-pure-white dark:bg-[#111617] transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <ScrollReveal className="p-8 rounded-3xl bg-warm-white dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-teal-dark dark:text-teal-light font-semibold">
              Our Mission
            </span>
            <h2 className="text-2xl font-heading font-bold text-graphite dark:text-white">
              Practical, dependable digital capability.
            </h2>
            <p className="text-sm sm:text-base text-graphite/75 dark:text-warm-white/75 leading-relaxed">
              To help growing businesses replace disconnected templates and manual bottlenecks with thoughtfully engineered websites, custom software, practical AI tools, and reliable cloud foundations.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="p-8 rounded-3xl bg-charcoal text-warm-white border border-white/10 space-y-3 relative overflow-hidden">
            <BackgroundMotion tone="dark" density={12} />
            <div className="relative z-10 space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-cyber-blue font-semibold">
                Our Vision
              </span>
              <h2 className="text-2xl font-heading font-bold text-white">
                Trusted technology partnership worldwide.
              </h2>
              <p className="text-sm sm:text-base text-warm-white/75 leading-relaxed">
                To be the engineering team businesses rely on for years—known for calm execution, honest architectural guidance, and systems that keep performing long after launch day.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-soft-grey dark:bg-[#141A1B] transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-12 space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-teal-dark dark:text-teal-light font-semibold">
              • CORE VALUES
            </span>
            <SplitText
              as="h2"
              text="Principles guiding every repository and client relationship."
              mode="words"
              className="text-h2 text-graphite dark:text-white"
            />
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((v) => (
              <div
                key={v.num}
                data-stagger-item
                className="p-6 rounded-2xl bg-pure-white dark:bg-[#181F20] border border-graphite/10 dark:border-white/10 space-y-3 hover:-translate-y-1 transition-transform duration-300"
              >
                <span className="font-mono text-xs text-teal-dark dark:text-cyber-blue font-semibold">
                  {v.num}
                </span>
                <h3 className="text-lg font-heading font-bold text-graphite dark:text-white">
                  {v.title}
                </h3>
                <p className="text-sm text-graphite/70 dark:text-warm-white/70 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-warm-white dark:bg-[#0E1213] transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {[
              {
                title: 'Clarity Before Code',
                desc: 'Every build begins with structured discovery and plain-English scoping so expectations stay aligned.',
              },
              {
                title: 'Client Ownership',
                desc: 'Domains, cloud accounts, repositories, and source code stay cleanly owned by your organization.',
              },
              {
                title: 'Steady Long-Term Support',
                desc: 'We remain available post-launch for updates, security hygiene, and incremental capabilities.',
              },
            ].map((item) => (
              <div
                key={item.title}
                data-stagger-item
                className="p-7 rounded-2xl bg-pure-white dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 space-y-2.5"
              >
                <h3 className="text-lg font-heading font-bold text-graphite dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-graphite/70 dark:text-warm-white/70 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </StaggerContainer>

          <div className="rounded-3xl bg-charcoal text-warm-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-white/10">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
                Ready to discuss your next system?
              </h2>
              <p className="text-sm text-warm-white/70">
                Tell us what you are building and we will map a clear engineering approach.
              </p>
            </div>
            <MagneticButton href="/contact/" variant="primary" size="lg">
              Let&apos;s Work Together
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
