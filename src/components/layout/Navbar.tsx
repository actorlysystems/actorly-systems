'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ArrowRight, Sparkles, Sun, Moon } from 'lucide-react';
import { SERVICE_NAV_LINKS, SOLUTION_NAV_LINKS } from '@/data/navigation';
import { BackgroundMotion, MagneticButton, useTheme } from '@/components/animation';

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<'solutions' | 'services' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isDark = theme === 'dark';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleMouseEnterMenu = (menu: 'solutions' | 'services') => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setOpenMenu(menu);
  };

  const handleMouseLeaveMenu = () => {
    closeTimeout.current = setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  };

  const useLightText = isDark || mobileOpen;

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out will-change-transform ${
          scrolled
            ? isDark
              ? 'h-16 bg-charcoal/90 backdrop-blur-md border-b border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.28)]'
              : 'h-16 bg-warm-white/92 backdrop-blur-md border-b border-graphite/10 shadow-[0_10px_30px_rgba(23,27,26,0.06)]'
            : isDark
              ? 'h-[76px] bg-transparent border-b border-transparent'
              : 'h-[76px] bg-warm-white/75 backdrop-blur-sm border-b border-graphite/5'
        }`}
      >
        <div className="max-w-site mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Left Logo */}
          <Link
            href="/"
            aria-label="Actorly Systems Home"
            className="relative flex items-center gap-2.5 group shrink-0"
          >
            <img
              src={
                useLightText
                  ? '/assets/logos/actorly-logo-dark-background.png?v=2'
                  : '/assets/logos/actorly-logo-transparent.png'
              }
              alt="Actorly Systems"
              className={`w-auto object-contain transition-all duration-500 ${
                scrolled ? 'h-8 scale-95' : 'h-9 scale-100'
              }`}
            />
          </Link>

          {/* Center Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            <Link
              href="/about/"
              className={`link-underline text-sm font-medium transition-colors duration-200 ${
                useLightText
                  ? 'text-warm-white/85 hover:text-white'
                  : 'text-graphite/80 hover:text-graphite'
              }`}
            >
              About
            </Link>

            {/* Solutions Dropdown Trigger */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnterMenu('solutions')}
              onMouseLeave={handleMouseLeaveMenu}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'solutions'}
                onClick={() =>
                  setOpenMenu(openMenu === 'solutions' ? null : 'solutions')
                }
                className={`inline-flex items-center gap-1 text-sm font-medium transition-colors duration-200 py-2 ${
                  useLightText
                    ? 'text-warm-white/85 hover:text-white'
                    : 'text-graphite/80 hover:text-graphite'
                }`}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'solutions' ? 'rotate-180 text-cyber-blue' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openMenu === 'solutions' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[640px]"
                  >
                    <div
                      className={`rounded-2xl backdrop-blur-2xl p-5 border ${
                        isDark
                          ? 'bg-charcoal/95 border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.45)] text-warm-white'
                          : 'bg-pure-white/95 border-graphite/12 shadow-[0_24px_60px_rgba(23,27,26,0.12)] text-graphite'
                      }`}
                    >
                      <div className="grid grid-cols-2 gap-2.5">
                        {SOLUTION_NAV_LINKS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`group p-3 rounded-xl border border-transparent transition-all duration-200 ${
                              isDark
                                ? 'hover:border-teal-light/30 hover:bg-white/5'
                                : 'hover:border-teal/30 hover:bg-warm-white'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span
                                className={`font-mono text-[11px] ${
                                  isDark ? 'text-cyber-blue' : 'text-teal-dark'
                                }`}
                              >
                                {item.num}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-teal opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </div>
                            <p
                              className={`text-sm font-semibold transition-colors ${
                                isDark
                                  ? 'text-white group-hover:text-teal-light'
                                  : 'text-graphite group-hover:text-teal-dark'
                              }`}
                            >
                              {item.label}
                            </p>
                            <p
                              className={`text-xs mt-0.5 line-clamp-1 ${
                                isDark ? 'text-warm-white/60' : 'text-graphite/60'
                              }`}
                            >
                              {item.description}
                            </p>
                          </Link>
                        ))}
                      </div>
                      <div
                        className={`mt-4 pt-3.5 border-t flex items-center justify-between text-xs ${
                          isDark ? 'border-white/10' : 'border-graphite/10'
                        }`}
                      >
                        <Link
                          href="/solutions/"
                          className={`font-medium inline-flex items-center gap-1.5 transition-colors ${
                            isDark
                              ? 'text-teal-light hover:text-white'
                              : 'text-teal-dark hover:text-graphite'
                          }`}
                        >
                          All 6 Solution Divisions <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href="/ai-solutions/"
                          className={`font-medium inline-flex items-center gap-1.5 transition-colors ${
                            isDark
                              ? 'text-cyber-blue hover:text-white'
                              : 'text-sky-600 hover:text-graphite'
                          }`}
                        >
                          <Sparkles className="w-3.5 h-3.5" /> AI Experience
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Services Dropdown Trigger */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnterMenu('services')}
              onMouseLeave={handleMouseLeaveMenu}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'services'}
                onClick={() =>
                  setOpenMenu(openMenu === 'services' ? null : 'services')
                }
                className={`inline-flex items-center gap-1 text-sm font-medium transition-colors duration-200 py-2 ${
                  useLightText
                    ? 'text-warm-white/85 hover:text-white'
                    : 'text-graphite/80 hover:text-graphite'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'services' ? 'rotate-180 text-cyber-blue' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openMenu === 'services' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[740px]"
                  >
                    <div
                      className={`rounded-2xl backdrop-blur-2xl p-5 border ${
                        isDark
                          ? 'bg-charcoal/95 border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.45)] text-warm-white'
                          : 'bg-pure-white/95 border-graphite/12 shadow-[0_24px_60px_rgba(23,27,26,0.12)] text-graphite'
                      }`}
                    >
                      <div className="grid grid-cols-4 gap-1.5">
                        {SERVICE_NAV_LINKS.map((srv) => (
                          <Link
                            key={srv.href}
                            href={srv.href}
                            className={`group px-3 py-2 rounded-lg border border-transparent transition-all ${
                              isDark
                                ? 'hover:bg-white/6 hover:border-teal-light/25'
                                : 'hover:bg-warm-white hover:border-teal/30'
                            }`}
                          >
                            <p
                              className={`text-[13px] font-medium transition-colors ${
                                isDark
                                  ? 'text-warm-white group-hover:text-cyber-blue'
                                  : 'text-graphite group-hover:text-teal-dark'
                              }`}
                            >
                              {srv.label}
                            </p>
                            <p
                              className={`text-[10px] truncate ${
                                isDark ? 'text-warm-white/45' : 'text-graphite/50'
                              }`}
                            >
                              {srv.division}
                            </p>
                          </Link>
                        ))}
                      </div>
                      <div
                        className={`mt-4 pt-3.5 border-t flex items-center justify-between text-xs ${
                          isDark ? 'border-white/10' : 'border-graphite/10'
                        }`}
                      >
                        <Link
                          href="/services/"
                          className={`font-medium inline-flex items-center gap-1.5 transition-colors ${
                            isDark
                              ? 'text-teal-light hover:text-white'
                              : 'text-teal-dark hover:text-graphite'
                          }`}
                        >
                          View all 16 Services <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href="/contact/"
                          className={`font-medium inline-flex items-center gap-1.5 transition-colors ${
                            isDark
                              ? 'text-cyber-blue hover:text-white'
                              : 'text-sky-600 hover:text-graphite'
                          }`}
                        >
                          Discuss Your Requirements <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/work/"
              className={`link-underline text-sm font-medium transition-colors duration-200 ${
                useLightText
                  ? 'text-warm-white/85 hover:text-white'
                  : 'text-graphite/80 hover:text-graphite'
              }`}
            >
              Our Work
            </Link>

            <Link
              href="/contact/"
              className={`link-underline text-sm font-medium transition-colors duration-200 ${
                useLightText
                  ? 'text-warm-white/85 hover:text-white'
                  : 'text-graphite/80 hover:text-graphite'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Theme Toggle, CTA & Mobile Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Dark / Light Theme Switch */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              className={`relative inline-flex items-center gap-2 px-3 py-2 rounded-full border text-xs font-medium transition-all duration-300 ${
                useLightText
                  ? 'border-white/18 bg-white/5 text-warm-white hover:bg-white/12 hover:border-cyber-blue/50'
                  : 'border-graphite/15 bg-pure-white/80 text-graphite hover:bg-pure-white hover:border-teal-dark/50 shadow-sm'
              }`}
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-300" />
                  <span className="hidden xl:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-teal-dark" />
                  <span className="hidden xl:inline">Dark</span>
                </>
              )}
            </button>

            <div className="hidden sm:block">
              <MagneticButton
                href="/contact/"
                variant={useLightText ? 'primary' : 'secondary'}
                size="md"
              >
                Let&apos;s Talk
              </MagneticButton>
            </div>

            {/* Animated Hamburger-to-X button */}
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`lg:hidden relative w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${
                useLightText
                  ? 'border-white/20 text-white bg-white/5 hover:bg-white/10'
                  : 'border-graphite/15 text-graphite bg-white/80 hover:bg-white'
              }`}
            >
              <span className="sr-only">Toggle navigation</span>
              <div className="w-5 h-4 relative flex flex-col justify-between">
                <span
                  className={`block h-[2px] w-full rounded-full bg-current transition-all duration-300 origin-center ${
                    mobileOpen ? 'translate-y-[7px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-[2px] w-full rounded-full bg-current transition-all duration-200 ${
                    mobileOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block h-[2px] w-full rounded-full bg-current transition-all duration-300 origin-center ${
                    mobileOpen ? '-translate-y-[7px] -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Cinematic Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-charcoal text-warm-white overflow-y-auto pt-24 pb-12 px-6 lg:hidden"
          >
            <BackgroundMotion tone="dark" density={16} />
            <div className="relative z-10 max-w-lg mx-auto space-y-8">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="font-mono text-xs uppercase tracking-widest text-teal-light">
                  Appearance
                </span>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white"
                >
                  {isDark ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-amber-300" />
                      <span>Switch to Light</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-cyber-blue" />
                      <span>Switch to Dark</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-3">
                {[
                  { label: 'Home', href: '/' },
                  { label: 'About', href: '/about/' },
                  { label: 'AI Solutions', href: '/ai-solutions/' },
                  { label: 'Our Work', href: '/work/' },
                  { label: 'Contact', href: '/contact/' },
                ].map((link, idx) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between py-2.5 text-2xl font-heading font-semibold text-white hover:text-cyber-blue transition-colors border-b border-white/10"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-5 h-5 text-teal-light" />
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-teal-light mb-3">
                  6 Solution Divisions
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SOLUTION_NAV_LINKS.map((sol) => (
                    <Link
                      key={sol.href}
                      href={sol.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-warm-white/90 hover:border-cyber-blue/50"
                    >
                      <span className="font-mono text-xs text-cyber-blue mr-2">
                        {sol.num}
                      </span>
                      {sol.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="font-mono text-xs uppercase tracking-widest text-teal-light">
                    16 Specialized Services
                  </p>
                  <Link
                    href="/services/"
                    onClick={() => setMobileOpen(false)}
                    className="text-xs text-cyber-blue underline"
                  >
                    View all
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_NAV_LINKS.map((srv) => (
                    <Link
                      key={srv.href}
                      href={srv.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-warm-white/80 hover:text-white hover:border-teal-light/50"
                    >
                      {srv.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <MagneticButton
                  href="/contact/"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  Let&apos;s Talk
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
