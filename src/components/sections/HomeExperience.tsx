'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Target,
  MessageSquare,
  Wrench,
  Sparkles,
  Mail,
  Phone,
  MessageCircle,
} from 'lucide-react';
import {
  CAPABILITIES_LIST,
  HOME_CONTENT,
  WHY_PILLARS,
} from '@/data/home';
import { CONCEPT_PROJECTS } from '@/data/work';
import { SITE_INFO } from '@/data/navigation';
import {
  BackgroundMotion,
  MagneticButton,
  ParallaxImage,
  RevealText,
  ScrollReveal,
  SplitText,
  StaggerContainer,
  useAnimation,
  useTheme,
} from '@/components/animation';
import {
  DynamicAboutStructure3D,
  DynamicContactSphere3D,
  DynamicHeroCoreScene,
  DynamicLivingAICore3D,
  DynamicTechShowcase3D,
} from '@/components/three/DynamicScenes';
import {
  TECH_SHOWCASE_ITEMS,
  TechModelId,
} from '@/components/three/TechShowcase3D';
import { ServiceCard3D } from './ServiceCard3D';
import { InteractiveAIChat } from './InteractiveAIChat';
import { ProcessTimeline } from './ProcessTimeline';
import { SystemBlueprintCard } from './SystemBlueprintCard';
import { ContactForm } from './ContactForm';

const WHY_ICONS = {
  layers: Layers,
  target: Target,
  'message-square': MessageSquare,
  wrench: Wrench,
};

export function HomeExperience() {
  const { reducedMotion } = useAnimation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const heroSectionRef = useRef<HTMLElement>(null);
  const heroScrollProgress = useRef(0);
  const aboutSectionRef = useRef<HTMLElement>(null);
  const aboutScrollProgress = useRef(0);
  const [activeTechId, setActiveTechId] = useState<TechModelId>('ai');

  const activeTech =
    TECH_SHOWCASE_ITEMS.find((t) => t.id === activeTechId) ?? TECH_SHOWCASE_ITEMS[0];

  const featuredProjects = CONCEPT_PROJECTS.filter((p) => p.featuredOnHome);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (heroSectionRef.current) {
        ScrollTrigger.create({
          trigger: heroSectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            heroScrollProgress.current = self.progress;
          },
        });
      }

      if (aboutSectionRef.current) {
        ScrollTrigger.create({
          trigger: aboutSectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: true,
          onUpdate: (self) => {
            aboutScrollProgress.current = self.progress;
          },
        });
      }
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCycleTech = () => {
    const idx = TECH_SHOWCASE_ITEMS.findIndex((i) => i.id === activeTechId);
    const next = TECH_SHOWCASE_ITEMS[(idx + 1) % TECH_SHOWCASE_ITEMS.length];
    setActiveTechId(next.id);
  };

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. HERO SECTION — CINEMATIC 3D AI CORE */}
      <section
        ref={heroSectionRef}
        className={`relative min-h-[100svh] flex items-center overflow-hidden pt-20 pb-16 transition-colors duration-300 ${
          isDark ? 'bg-[#0B0F10] text-warm-white' : 'bg-[#F3F6F5] text-graphite'
        }`}
      >
        {/* Atmospheric radial gradient mesh */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 70% 42%, rgba(56,189,248,0.16) 0%, rgba(129,140,248,0.10) 32%, rgba(11,15,16,0.96) 72%)'
              : 'radial-gradient(circle at 70% 42%, rgba(91,143,136,0.18) 0%, rgba(56,189,248,0.10) 34%, rgba(243,246,245,0.96) 74%)',
          }}
        />
        <div
          className={`absolute inset-0 pointer-events-none ${
            isDark ? 'bg-cyber-grid opacity-30' : 'bg-light-grid opacity-75'
          }`}
        />

        {/* Full-screen 3D AI Core Backdrop */}
        <div className="absolute inset-0 lg:left-[18%] z-0 opacity-90">
          <DynamicHeroCoreScene scrollProgressRef={heroScrollProgress} />
        </div>

        {/* Readability vignette on left text side */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r ${
            isDark
              ? 'from-[#0B0F10]/95 via-[#0B0F10]/65 to-transparent lg:via-[#0B0F10]/45'
              : 'from-[#F3F6F5]/95 via-[#F3F6F5]/70 to-transparent lg:via-[#F3F6F5]/50'
          }`}
        />

        <div className="relative z-10 max-w-site mx-auto px-5 sm:px-8 w-full">
          <div className="max-w-2xl space-y-7">
            <RevealText immediate waitForPreloader delay={0.05}>
              <div
                className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full backdrop-blur-md border ${
                  isDark
                    ? 'bg-white/[0.06] border-teal-light/30'
                    : 'bg-pure-white/85 border-teal/30 shadow-sm'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse" />
                <span
                  className={`font-mono text-[11px] tracking-[0.2em] uppercase ${
                    isDark ? 'text-teal-light' : 'text-teal-dark font-semibold'
                  }`}
                >
                  {HOME_CONTENT.hero.eyebrow}
                </span>
              </div>
            </RevealText>

            <div className="space-y-1">
              <SplitText
                as="h1"
                text={HOME_CONTENT.hero.headlineLine1}
                mode="words"
                immediate
                waitForPreloader
                delay={0.12}
                className={`text-display tracking-tight ${
                  isDark ? 'text-white' : 'text-graphite'
                }`}
              />
              <SplitText
                as="h1"
                text={HOME_CONTENT.hero.headlineLine2}
                mode="words"
                gradient={isDark ? 'accent' : 'light'}
                immediate
                waitForPreloader
                delay={0.28}
                className="text-display tracking-tight"
              />
            </div>

            <RevealText immediate waitForPreloader delay={0.44}>
              <p
                className={`text-lead max-w-xl ${
                  isDark ? 'text-warm-white/75' : 'text-graphite/75'
                }`}
              >
                {HOME_CONTENT.hero.lead}
              </p>
            </RevealText>

            <RevealText immediate waitForPreloader delay={0.58}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton
                  href={HOME_CONTENT.hero.primaryCta.href}
                  variant="primary"
                  size="lg"
                >
                  {HOME_CONTENT.hero.primaryCta.label}
                </MagneticButton>
                <MagneticButton
                  href={HOME_CONTENT.hero.secondaryCta.href}
                  variant={isDark ? 'ghost-dark' : 'ghost-light'}
                  size="lg"
                >
                  {HOME_CONTENT.hero.secondaryCta.label}
                </MagneticButton>
              </div>
            </RevealText>
          </div>
        </div>

        {/* Continuous Scroll Indicator */}
        <div
          aria-hidden="true"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <span
            className={`font-mono text-[10px] tracking-[0.24em] uppercase ${
              isDark ? 'text-warm-white/50' : 'text-graphite/55'
            }`}
          >
            Scroll to explore
          </span>
          <div
            className={`w-[1px] h-10 overflow-hidden relative ${
              isDark ? 'bg-white/15' : 'bg-graphite/15'
            }`}
          >
            <div className="w-full h-1/2 bg-gradient-to-b from-transparent via-cyber-blue to-transparent animate-[bounce_1.8s_infinite]" />
          </div>
        </div>
      </section>

      {/* 2. ABOUT SECTION — SCROLL STORYTELLING */}
      <section
        ref={aboutSectionRef}
        className="relative py-24 lg:py-32 bg-warm-white dark:bg-[#0E1213] text-graphite dark:text-[#F4F7F6] overflow-hidden transition-colors duration-300"
      >
        <div className="absolute inset-0 bg-light-grid dark:bg-cyber-grid opacity-70 dark:opacity-25 pointer-events-none" />
        <BackgroundMotion tone={isDark ? 'dark' : 'light'} density={16} />

        <div className="relative z-10 max-w-site mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <RevealText>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-teal-light font-semibold">
                  • {HOME_CONTENT.about.eyebrow}
                </span>
              </RevealText>

              <SplitText
                as="h2"
                text={HOME_CONTENT.about.heading}
                mode="words"
                className="text-h2 text-graphite dark:text-white"
              />

              <div className="space-y-4">
                {HOME_CONTENT.about.paragraphs.map((para, idx) => (
                  <RevealText key={idx} delay={0.1 * (idx + 1)}>
                    <p className="text-base sm:text-[17px] text-graphite/75 dark:text-warm-white/75 leading-relaxed">
                      {para}
                    </p>
                  </RevealText>
                ))}
              </div>

              <RevealText delay={0.25} className="pt-2">
                <MagneticButton
                  href={HOME_CONTENT.about.cta.href}
                  variant="secondary"
                  size="lg"
                >
                  {HOME_CONTENT.about.cta.label}
                </MagneticButton>
              </RevealText>
            </div>

            <div className="lg:col-span-6">
              <ScrollReveal className="relative rounded-3xl bg-charcoal border border-graphite/10 dark:border-white/12 shadow-[0_28px_70px_rgba(23,27,26,0.16)] overflow-hidden">
                <div className="absolute top-5 left-6 z-10 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-teal-light" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-warm-white/75">
                    SYSTEMS ARCHITECTURE // HYBRID CORE
                  </span>
                </div>
                <div className="h-[360px] sm:h-[430px]" data-cursor="explore">
                  <DynamicAboutStructure3D scrollProgressRef={aboutScrollProgress} />
                </div>
                <div className="px-6 py-4 border-t border-white/10 bg-black/25 flex flex-wrap items-center justify-between gap-2 text-xs text-warm-white/70">
                  <span>Web &amp; Commerce · Cloud &amp; APIs · Automation · Applied AI</span>
                  <span className="font-mono text-cyber-blue">SCROLL-LINKED</span>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION — 6 INTERACTIVE ANIMATED CARDS */}
      <section className="relative py-24 lg:py-32 bg-soft-grey dark:bg-charcoal text-graphite dark:text-warm-white overflow-hidden transition-colors duration-300">
        <div
          className={`absolute inset-0 pointer-events-none ${
            isDark ? 'bg-cyber-grid opacity-30' : 'bg-light-grid opacity-60'
          }`}
        />
        <BackgroundMotion tone={isDark ? 'dark' : 'light'} density={22} />

        <div className="relative z-10 max-w-site mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-4">
              <RevealText>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-teal-light font-semibold">
                  • {HOME_CONTENT.capabilities.eyebrow}
                </span>
              </RevealText>
              <SplitText
                as="h2"
                text={HOME_CONTENT.capabilities.heading}
                mode="words"
                className="text-h2 text-graphite dark:text-white"
              />
            </div>

            <RevealText delay={0.15}>
              <MagneticButton
                href="/services/"
                variant={isDark ? 'ghost-dark' : 'ghost-light'}
                size="md"
              >
                Explore all 16 services
              </MagneticButton>
            </RevealText>
          </div>

          <StaggerContainer
            stagger={0.08}
            y={32}
            rotate={4}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {CAPABILITIES_LIST.map((item) => (
              <ServiceCard3D key={item.num} item={item} />
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. 3D TECHNOLOGY SHOWCASE — "TECHNOLOGY WITHOUT BOUNDARIES." */}
      <section className="relative py-24 lg:py-32 bg-warm-white dark:bg-[#0D1213] text-graphite dark:text-warm-white overflow-hidden border-t border-graphite/10 dark:border-white/10 transition-colors duration-300">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 30% 50%, rgba(91,143,136,0.14) 0%, rgba(56,189,248,0.06) 35%, transparent 70%)'
              : 'radial-gradient(circle at 30% 50%, rgba(91,143,136,0.12) 0%, rgba(56,189,248,0.05) 35%, transparent 70%)',
          }}
        />

        <div className="relative z-10 max-w-site mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-4 mb-12">
            <RevealText>
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-cyber-blue font-semibold">
                • INTERACTIVE 3D ARCHITECTURE
              </span>
            </RevealText>
            <SplitText
              as="h2"
              text="Technology Without Boundaries."
              mode="words"
              className="text-h2 text-graphite dark:text-white"
            />
            <RevealText delay={0.1}>
              <p className="text-sm sm:text-base text-graphite/70 dark:text-warm-white/70">
                Select any engineering discipline below—or click the 3D scene directly—to inspect our interactive system models.
              </p>
            </RevealText>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
                {TECH_SHOWCASE_ITEMS.map((item) => {
                  const selected = item.id === activeTechId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTechId(item.id)}
                      className={`text-left px-4 py-3 rounded-xl border transition-all duration-250 ${
                        selected
                          ? isDark
                            ? 'bg-gradient-to-br from-teal/25 to-cyber-blue/15 border-cyber-blue/70 text-white shadow-[0_0_24px_rgba(56,189,248,0.2)]'
                            : 'bg-charcoal border-charcoal text-white shadow-[0_12px_28px_rgba(23,27,26,0.16)]'
                          : isDark
                            ? 'bg-[#131A1B] border-white/14 text-warm-white/80 hover:text-white hover:border-teal-light/40'
                            : 'bg-pure-white border-graphite/12 text-graphite/75 hover:text-graphite hover:border-teal/50'
                      }`}
                    >
                      <span
                        className={`block font-mono text-[10px] tracking-widest mb-0.5 ${
                          selected ? 'text-cyber-blue' : 'text-teal-dark dark:text-cyber-blue'
                        }`}
                      >
                        {item.code}
                      </span>
                      <span className="text-sm font-semibold">{item.title}</span>
                    </button>
                  );
                })}
              </div>

              <div
                className={`rounded-2xl p-6 space-y-4 ${
                  isDark
                    ? 'glass-dark'
                    : 'bg-pure-white border border-graphite/10 shadow-[0_16px_44px_rgba(23,27,26,0.06)]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-teal-dark dark:text-teal-light font-semibold">
                    {activeTech.code}
                  </span>
                  <span className="text-xs text-graphite/50 dark:text-warm-white/50">
                    Click 3D model to cycle
                  </span>
                </div>
                <h3 className="text-2xl font-heading font-bold text-graphite dark:text-white">
                  {activeTech.title}
                </h3>
                <p className="text-sm text-graphite/75 dark:text-warm-white/75 leading-relaxed">
                  {activeTech.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {activeTech.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-3 py-1 rounded-full bg-soft-grey dark:bg-white/5 border border-graphite/10 dark:border-white/10 text-xs text-teal-dark dark:text-teal-light font-medium"
                    >
                      {h}
                    </span>
                  ))}
                </div>
                <div className="pt-2">
                  <Link
                    href={activeTech.href}
                    className="inline-flex items-center gap-2 text-sm font-medium text-teal-dark dark:text-cyber-blue hover:text-graphite dark:hover:text-white transition-colors"
                  >
                    <span>Explore {activeTech.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                className={`relative rounded-3xl border overflow-hidden h-[400px] sm:h-[480px] lg:h-[520px] transition-colors duration-300 ${
                  isDark
                    ? 'border-teal-light/25 bg-[#090E10] shadow-[0_30px_80px_rgba(0,0,0,0.55)]'
                    : 'border-graphite/12 bg-[#E9F0EF] shadow-[0_24px_60px_rgba(23,27,26,0.10)]'
                }`}
              >
                {isDark && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 45%, rgba(56,189,248,0.14) 0%, rgba(91,143,136,0.08) 38%, transparent 72%)',
                    }}
                  />
                )}
                <div className="absolute top-4 left-5 z-10 pointer-events-none flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyber-blue animate-ping" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-graphite/70 dark:text-warm-white/70">
                    LIVE WEBGL MODEL // {activeTech.title.toUpperCase()}
                  </span>
                </div>
                <DynamicTechShowcase3D
                  activeId={activeTechId}
                  onCycle={handleCycleTech}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PORTFOLIO SECTION — CINEMATIC PROJECT REVEALS */}
      <section className="relative py-24 lg:py-32 bg-pure-white dark:bg-[#111617] text-graphite dark:text-[#F4F7F6] overflow-hidden transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-4">
              <RevealText>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-teal-light font-semibold">
                  • {HOME_CONTENT.work.eyebrow}
                </span>
              </RevealText>
              <SplitText
                as="h2"
                text={HOME_CONTENT.work.heading}
                mode="words"
                className="text-h2 text-graphite dark:text-white"
              />
              <RevealText delay={0.1}>
                <p className="text-base text-graphite/70 dark:text-warm-white/70">
                  {HOME_CONTENT.work.intro}
                </p>
              </RevealText>
            </div>

            <RevealText delay={0.15}>
              <MagneticButton href={HOME_CONTENT.work.cta.href} variant="secondary" size="md">
                {HOME_CONTENT.work.cta.label}
              </MagneticButton>
            </RevealText>
          </div>

          <StaggerContainer stagger={0.12} className="space-y-8">
            {featuredProjects.map((project, idx) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}/`}
                data-stagger-item
                data-cursor="case-study"
                className="group block rounded-3xl bg-warm-white dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 hover:border-teal/50 dark:hover:border-cyber-blue/45 p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:shadow-[0_24px_60px_rgba(23,27,26,0.09)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <span className="inline-block font-mono text-xs tracking-wider uppercase text-teal-dark dark:text-teal-light font-semibold">
                      {project.tag}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-heading font-bold text-graphite dark:text-white group-hover:text-teal-dark dark:group-hover:text-cyber-blue transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base text-graphite/72 dark:text-warm-white/72 leading-relaxed">
                      {project.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-pure-white dark:bg-white/5 border border-graphite/10 dark:border-white/10 text-xs font-medium text-graphite/75 dark:text-warm-white/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="pt-2 inline-flex items-center gap-2 text-sm font-semibold text-teal-dark dark:text-cyber-blue group-hover:text-graphite dark:group-hover:text-white transition-colors">
                      <span>View Case Study</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </div>
                  </div>

                  <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <ParallaxImage className="rounded-2xl" speed={14}>
                      <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                        <SystemBlueprintCard
                          code={project.blueprintCode}
                          title={project.shortTitle}
                          accent={project.accentColor}
                          nodes={project.technologies.slice(0, 4)}
                        />
                      </div>
                    </ParallaxImage>
                  </div>
                </div>
              </Link>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 6. AI SOLUTIONS SECTION — LIVING AI VISUALIZATION */}
      <section className="relative py-24 lg:py-32 bg-soft-grey dark:bg-charcoal text-graphite dark:text-warm-white overflow-hidden transition-colors duration-300">
        <div
          className={`absolute inset-0 pointer-events-none ${
            isDark ? 'bg-cyber-grid opacity-30' : 'bg-light-grid opacity-60'
          }`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 20% 50%, rgba(56,189,248,0.12) 0%, transparent 55%)'
              : 'radial-gradient(circle at 20% 50%, rgba(91,143,136,0.12) 0%, transparent 55%)',
          }}
        />

        <div className="relative z-10 max-w-site mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <RevealText>
                <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-cyber-blue font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  {HOME_CONTENT.ai.eyebrow}
                </span>
              </RevealText>

              <SplitText
                as="h2"
                text={HOME_CONTENT.ai.heading}
                mode="words"
                className="text-h2 text-graphite dark:text-white"
              />

              <RevealText delay={0.1}>
                <p className="text-base text-graphite/75 dark:text-warm-white/75 leading-relaxed">
                  {HOME_CONTENT.ai.copy}
                </p>
              </RevealText>

              <ul className="space-y-3 pt-1">
                {HOME_CONTENT.ai.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-sm text-graphite/85 dark:text-warm-white/85"
                  >
                    <CheckCircle2 className="w-4 h-4 text-teal-dark dark:text-cyber-blue shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="h-[220px] sm:h-[250px] rounded-2xl border border-graphite/10 dark:border-white/10 bg-[#E6EEEC] dark:bg-[#0D1213] overflow-hidden relative">
                <div className="absolute top-3 left-4 z-10 font-mono text-[10px] uppercase tracking-widest text-teal-dark dark:text-teal-light font-semibold">
                  NEURAL KNOWLEDGE CORE
                </div>
                <DynamicLivingAICore3D />
              </div>

              <div className="pt-1">
                <MagneticButton href={HOME_CONTENT.ai.cta.href} variant="primary" size="lg">
                  {HOME_CONTENT.ai.cta.label}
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

      {/* 7. DEVELOPMENT PROCESS — ANIMATED TIMELINE */}
      <section className="relative py-24 lg:py-32 bg-warm-white dark:bg-[#121718] text-graphite dark:text-[#F4F7F6] overflow-hidden transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-4 mb-14">
            <RevealText>
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-teal-light font-semibold">
                • {HOME_CONTENT.process.eyebrow}
              </span>
            </RevealText>
            <SplitText
              as="h2"
              text={HOME_CONTENT.process.heading}
              mode="words"
              className="text-h2 text-graphite dark:text-white"
            />
            <RevealText delay={0.1}>
              <p className="text-base text-graphite/75 dark:text-warm-white/75">
                {HOME_CONTENT.process.intro}
              </p>
            </RevealText>
          </div>

          <ProcessTimeline />
        </div>
      </section>

      {/* 8. WHY ACTORLY SYSTEMS — 4 PREMIUM VALUE PILLARS */}
      <section className="relative py-24 lg:py-32 bg-pure-white dark:bg-[#0E1213] text-graphite dark:text-[#F4F7F6] overflow-hidden transition-colors duration-300">
        <div className="max-w-site mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-4 mb-14">
            <RevealText>
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-teal-light font-semibold">
                • {HOME_CONTENT.why.eyebrow}
              </span>
            </RevealText>
            <SplitText
              as="h2"
              text={HOME_CONTENT.why.heading}
              mode="words"
              className="text-h2 text-graphite dark:text-white"
            />
          </div>

          <StaggerContainer
            stagger={0.09}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {WHY_PILLARS.map((pillar) => {
              const Icon = WHY_ICONS[pillar.iconName];
              return (
                <div
                  key={pillar.num}
                  data-stagger-item
                  className="group relative rounded-2xl bg-warm-white dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 hover:border-teal/60 dark:hover:border-cyber-blue/45 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_48px_rgba(23,27,26,0.08)] overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-dark via-cyber-blue to-cyber-violet scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-teal/10 border border-teal/20 flex items-center justify-center text-teal-dark dark:text-teal-light group-hover:bg-charcoal group-hover:text-cyber-blue transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-graphite/45 dark:text-warm-white/45">
                      {pillar.num}
                    </span>
                  </div>

                  <h3 className="text-lg font-heading font-bold text-graphite dark:text-white mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-graphite/70 dark:text-warm-white/70 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 9. CONTACT SECTION — CINEMATIC FINAL EXPERIENCE */}
      <section className="relative py-24 lg:py-32 bg-soft-grey dark:bg-[#0C1011] text-graphite dark:text-warm-white overflow-hidden transition-colors duration-300">
        <div
          className={`absolute inset-0 pointer-events-none ${
            isDark ? 'bg-cyber-grid opacity-30' : 'bg-light-grid opacity-60'
          }`}
        />
        <div className="absolute inset-0 opacity-45 pointer-events-none">
          <DynamicContactSphere3D />
        </div>
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none bg-gradient-to-b ${
            isDark
              ? 'from-[#0C1011]/85 via-[#0C1011]/70 to-[#0C1011]/95'
              : 'from-soft-grey/85 via-soft-grey/70 to-soft-grey/95'
          }`}
        />

        <div className="relative z-10 max-w-site mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <RevealText>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-cyber-blue font-semibold">
                  • {HOME_CONTENT.contactBanner.eyebrow}
                </span>
              </RevealText>

              <SplitText
                as="h2"
                text={HOME_CONTENT.contactBanner.heading}
                mode="words"
                className="text-h2 text-graphite dark:text-white"
              />

              <RevealText delay={0.1}>
                <p className="text-base text-graphite/75 dark:text-warm-white/75 leading-relaxed">
                  {HOME_CONTENT.contactBanner.copy}
                </p>
              </RevealText>

              <div className="space-y-3 pt-2 text-sm text-graphite/80 dark:text-warm-white/80">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-center gap-3 hover:text-teal-dark dark:hover:text-cyber-blue transition-colors"
                >
                  <Mail className="w-4 h-4 text-teal-dark dark:text-teal-light" />
                  <span>{SITE_INFO.email}</span>
                </a>
                <a
                  href={SITE_INFO.phoneHref}
                  className="flex items-center gap-3 hover:text-teal-dark dark:hover:text-cyber-blue transition-colors"
                >
                  <Phone className="w-4 h-4 text-teal-dark dark:text-teal-light" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-teal-dark dark:hover:text-cyber-blue transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-teal-dark dark:text-teal-light" />
                  <span>WhatsApp Direct</span>
                </a>
              </div>

              <div className="pt-2">
                <MagneticButton
                  href={HOME_CONTENT.contactBanner.secondaryCta.href}
                  variant={isDark ? 'ghost-dark' : 'ghost-light'}
                  size="md"
                >
                  {HOME_CONTENT.contactBanner.secondaryCta.label}
                </MagneticButton>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal>
                <ContactForm dark={isDark} />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
