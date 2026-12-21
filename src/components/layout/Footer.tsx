'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MessageCircle, Instagram } from 'lucide-react';
import { SITE_INFO, SOLUTION_NAV_LINKS } from '@/data/navigation';
import { MagneticButton, useTheme } from '@/components/animation';

export function Footer() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <footer
      className={`border-t relative overflow-hidden transition-colors duration-300 ${
        isDark
          ? 'bg-charcoal text-warm-white border-white/10'
          : 'bg-soft-grey text-graphite border-graphite/10'
      }`}
    >
      <div className="max-w-site mx-auto px-5 sm:px-8 py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <img
                src={
                  isDark
                    ? '/assets/logos/actorly-logo-dark-background.png?v=2'
                    : '/assets/logos/actorly-logo-transparent.png'
                }
                alt="Actorly Systems"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p
              className={`text-sm leading-relaxed max-w-sm ${
                isDark ? 'text-warm-white/75' : 'text-graphite/75'
              }`}
            >
              <strong className={`font-semibold ${isDark ? 'text-white' : 'text-graphite'}`}>
                {SITE_INFO.tagline}
              </strong>{' '}
              We build smart software, AI agents, and scalable web apps. Ready to upgrade? Let’s talk.
            </p>
            <div className="pt-1">
              <MagneticButton
                href="/contact/"
                variant={isDark ? 'primary' : 'secondary'}
                size="md"
              >
                Let&apos;s Talk
              </MagneticButton>
            </div>
          </div>

          {/* Company */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3
              className={`font-mono text-xs uppercase tracking-[0.18em] ${
                isDark ? 'text-teal-light' : 'text-teal-dark font-semibold'
              }`}
            >
              Company
            </h3>
            <ul
              className={`space-y-2.5 text-sm ${
                isDark ? 'text-warm-white/75' : 'text-graphite/75'
              }`}
            >
              <li>
                <Link href="/" className="hover:text-teal-dark dark:hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-teal-dark dark:hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/ai-solutions/" className="hover:text-teal-dark dark:hover:text-white transition-colors">
                  AI Solutions
                </Link>
              </li>
              <li>
                <Link href="/work/" className="hover:text-teal-dark dark:hover:text-white transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-teal-dark dark:hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3
              className={`font-mono text-xs uppercase tracking-[0.18em] ${
                isDark ? 'text-teal-light' : 'text-teal-dark font-semibold'
              }`}
            >
              Solutions
            </h3>
            <ul
              className={`space-y-2.5 text-sm ${
                isDark ? 'text-warm-white/75' : 'text-graphite/75'
              }`}
            >
              {SOLUTION_NAV_LINKS.map((sol) => (
                <li key={sol.href}>
                  <Link href={sol.href} className="hover:text-teal-dark dark:hover:text-white transition-colors">
                    {sol.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3
              className={`font-mono text-xs uppercase tracking-[0.18em] ${
                isDark ? 'text-teal-light' : 'text-teal-dark font-semibold'
              }`}
            >
              Core Services
            </h3>
            <ul
              className={`space-y-2.5 text-sm ${
                isDark ? 'text-warm-white/75' : 'text-graphite/75'
              }`}
            >
              <li>
                <Link href="/services/web-development/" className="hover:text-teal-dark dark:hover:text-white transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/services/ecommerce-development/" className="hover:text-teal-dark dark:hover:text-white transition-colors">
                  E-commerce Development
                </Link>
              </li>
              <li>
                <Link href="/services/ai-solutions/" className="hover:text-teal-dark dark:hover:text-white transition-colors">
                  AI Solutions
                </Link>
              </li>
              <li>
                <Link href="/services/business-automation/" className="hover:text-teal-dark dark:hover:text-white transition-colors">
                  Business Automation
                </Link>
              </li>
              <li>
                <Link href="/services/custom-software/" className="hover:text-teal-dark dark:hover:text-white transition-colors">
                  Custom Software
                </Link>
              </li>
              <li>
                <Link
                  href="/services/"
                  className={`font-medium transition-colors ${
                    isDark
                      ? 'text-cyber-blue hover:text-white'
                      : 'text-teal-dark hover:text-graphite'
                  }`}
                >
                  All 16 Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3
              className={`font-mono text-xs uppercase tracking-[0.18em] ${
                isDark ? 'text-teal-light' : 'text-teal-dark font-semibold'
              }`}
            >
              Connect
            </h3>
            <ul
              className={`space-y-3 text-sm ${
                isDark ? 'text-warm-white/75' : 'text-graphite/75'
              }`}
            >
              <li>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center gap-2 hover:text-teal-dark dark:hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-teal shrink-0" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-teal-dark dark:hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-teal shrink-0" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-teal-dark dark:hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-teal shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-teal-dark dark:hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 text-teal shrink-0" />
                  <span>Instagram</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div
          className={`mt-14 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${
            isDark
              ? 'border-white/10 text-warm-white/55'
              : 'border-graphite/10 text-graphite/60'
          }`}
        >
          <p>{SITE_INFO.copyright}</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy/" className="hover:text-teal-dark dark:hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions/" className="hover:text-teal-dark dark:hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
