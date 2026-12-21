'use client';

import React from 'react';
import Link from 'next/link';
import { Globe, Mail, MessageCircle, Phone, Instagram } from 'lucide-react';
import { SITE_INFO } from '@/data/navigation';
import { RevealText, ScrollReveal, SplitText, useTheme } from '@/components/animation';
import { ContactForm } from '@/components/sections/ContactForm';
import { DynamicContactSphere3D } from '@/components/three/DynamicScenes';

export function ContactView() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="pt-20">
      <section className="py-16 lg:py-24 bg-soft-grey dark:bg-[#0C1011] text-graphite dark:text-warm-white relative overflow-hidden transition-colors duration-300">
        <div
          className={`absolute inset-0 pointer-events-none ${
            isDark ? 'bg-cyber-grid opacity-30' : 'bg-light-grid opacity-60'
          }`}
        />
        <div className="absolute inset-0 opacity-40 pointer-events-none">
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
          <nav aria-label="Breadcrumb" className="text-xs font-mono text-graphite/55 dark:text-warm-white/55 mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-teal-dark dark:hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-teal-dark dark:text-cyber-blue font-semibold">Contact</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <RevealText>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-teal-dark dark:text-cyber-blue font-semibold">
                  • START A CONVERSATION
                </span>
              </RevealText>
              <SplitText
                as="h1"
                text="Start a project conversation."
                mode="words"
                className="text-h1 text-graphite dark:text-white"
              />
              <RevealText delay={0.1}>
                <p className="text-lead text-graphite/75 dark:text-warm-white/75">
                  Share your requirements for a custom website, AI integration, software system, or ongoing technical partnership.
                </p>
              </RevealText>

              <div
                className={`rounded-2xl p-6 space-y-4 ${
                  isDark
                    ? 'glass-dark'
                    : 'bg-pure-white border border-graphite/10 shadow-sm'
                }`}
              >
                <h2 className="font-mono text-xs uppercase tracking-widest text-teal-dark dark:text-teal-light font-semibold">
                  Direct Channels
                </h2>
                <div className="space-y-3 text-sm">
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="flex items-center gap-3 text-graphite/85 dark:text-warm-white/85 hover:text-teal-dark dark:hover:text-cyber-blue transition-colors"
                  >
                    <Mail className="w-4 h-4 text-teal-dark dark:text-teal-light shrink-0" />
                    <span>{SITE_INFO.email}</span>
                  </a>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="flex items-center gap-3 text-graphite/85 dark:text-warm-white/85 hover:text-teal-dark dark:hover:text-cyber-blue transition-colors"
                  >
                    <Phone className="w-4 h-4 text-teal-dark dark:text-teal-light shrink-0" />
                    <span>{SITE_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-graphite/85 dark:text-warm-white/85 hover:text-teal-dark dark:hover:text-cyber-blue transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-teal-dark dark:text-teal-light shrink-0" />
                    <span>WhatsApp Chat</span>
                  </a>
                  <a
                    href={SITE_INFO.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-graphite/85 dark:text-warm-white/85 hover:text-teal-dark dark:hover:text-cyber-blue transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-teal-dark dark:text-teal-light shrink-0" />
                    <span>@actorlysystems</span>
                  </a>
                </div>
                <div className="pt-3 border-t border-graphite/10 dark:border-white/10 flex items-center gap-2 text-xs text-graphite/60 dark:text-warm-white/60">
                  <Globe className="w-4 h-4 text-teal-dark dark:text-teal-light shrink-0" />
                  <span>Serving clients across India and international time zones.</span>
                </div>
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
