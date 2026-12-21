import type { Metadata } from 'next';
import Link from 'next/link';
import { Bot, Database, FileText, GitBranch, ShieldCheck, Sparkles } from 'lucide-react';
import {
  BackgroundMotion,
  MagneticButton,
  RevealText,
  ScrollReveal,
  SplitText,
  StaggerContainer,
} from '@/components/animation';
import { InteractiveAIChat } from '@/components/sections/InteractiveAIChat';
import { DynamicLivingAICore3D } from '@/components/three/DynamicScenes';

export const metadata: Metadata = {
  title: 'AI Solutions — Actorly Systems',
  description:
    'Practical AI integrations built on reliable engineering: website & WhatsApp assistants, RAG knowledge bases, lead qualification, and document processing.',
};

const AI_CAPABILITIES = [
  {
    icon: Bot,
    title: 'Website & WhatsApp AI Assistants',
    desc: 'Customer-facing assistants trained on verified FAQs, order status APIs, and clear human escalation triggers.',
  },
  {
    icon: Database,
    title: 'AI Knowledge Bases (RAG)',
    desc: 'Retrieval-grounded search across internal SOPs, onboarding playbooks, and technical docs with source citations.',
  },
  {
    icon: GitBranch,
    title: 'Lead Qualification Workflows',
    desc: 'Structured conversational intake capturing project scope, timelines, and requirements before routing to your team.',
  },
  {
    icon: FileText,
    title: 'Document Processing & Triage',
    desc: 'Automated classification and structured extraction using OpenAI and Anthropic APIs with human review checkpoints.',
  },
];

export default function AISolutionsPage() {
  return (
    <div>
      {/* Dark AI Hero */}
      <section className="pt-28 pb-20 lg:pb-28 bg-soft-grey dark:bg-charcoal text-graphite dark:text-warm-white relative overflow-hidden transition-colors duration-300">
        <div className="absolute inset-0 bg-light-grid dark:bg-cyber-grid opacity-55 dark:opacity-30 pointer-events-none" />
        <BackgroundMotion tone="dark" density={22} />

        <div className="relative z-10 max-w-site mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-mono text-graphite/55 dark:text-warm-white/55 mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-teal-dark dark:hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-teal-dark dark:text-cyber-blue font-semibold">AI Solutions</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <RevealText>
                <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-cyber-blue font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  AI &amp; INTELLIGENT SOLUTIONS
                </span>
              </RevealText>

              <SplitText
                as="h1"
                text="Practical AI integrations built on reliable engineering."
                mode="words"
                className="text-h1 text-graphite dark:text-white"
              />

              <RevealText delay={0.1}>
                <p className="text-lead text-graphite/75 dark:text-warm-white/75">
                  We integrate OpenAI, Anthropic, and retrieval-grounded workflows into real business systems—with strict guardrails, deterministic fallbacks, and transparent API boundaries.
                </p>
              </RevealText>

              <div className="h-[230px] rounded-2xl border border-graphite/10 dark:border-white/10 bg-[#E6EEEC] dark:bg-[#0D1213] overflow-hidden relative">
                <div className="absolute top-3 left-4 z-10 font-mono text-[10px] uppercase tracking-widest text-teal-dark dark:text-teal-light font-semibold">
                  INTERACTIVE AI CORE
                </div>
                <DynamicLivingAICore3D />
              </div>

              <div className="pt-1">
                <MagneticButton href="/contact/" variant="primary" size="lg">
                  Scope an AI Integration
                </MagneticButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ScrollReveal>
                <InteractiveAIChat />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 lg:py-24 bg-warm-white dark:bg-[#0E1213] transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-teal-dark dark:text-teal-light font-semibold">
              • APPLIED AI CAPABILITIES
            </span>
            <SplitText
              as="h2"
              text="Four focused ways AI adds measurable operational value."
              mode="words"
              className="text-h2 text-graphite dark:text-white"
            />
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AI_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  data-stagger-item
                  className="p-7 rounded-2xl bg-pure-white dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 space-y-3 hover:border-teal/50 dark:hover:border-cyber-blue/45 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-charcoal text-cyber-blue flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-graphite dark:text-white">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-graphite/75 dark:text-warm-white/75 leading-relaxed">{cap.desc}</p>
                </div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Transparent Architecture */}
      <section className="py-20 bg-pure-white dark:bg-[#111617] border-t border-graphite/10 dark:border-white/10 transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8">
          <div className="rounded-3xl bg-soft-grey dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-teal-dark dark:text-teal-light font-semibold">
                <ShieldCheck className="w-4 h-4" />
                Transparent Architecture
              </div>
              <h2 className="text-2xl font-heading font-bold text-graphite dark:text-white">
                Third-party AI platforms, engineered safely.
              </h2>
              <p className="text-sm sm:text-base text-graphite/75 dark:text-warm-white/75 leading-relaxed">
                The interactive chat widget on this page is a deterministic frontend simulation designed to illustrate support, knowledge retrieval, and triage flows without making live API calls or exposing credentials. Production client systems connect through authenticated server-side backends inside your own organization accounts.
              </p>
            </div>
            <MagneticButton href="/contact/" variant="secondary" size="lg">
              Discuss AI Architecture
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
