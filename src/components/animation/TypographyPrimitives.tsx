'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAnimation } from './AnimationProvider';

interface SplitTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  mode?: 'words' | 'chars';
  className?: string;
  gradient?: 'accent' | 'light';
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  waitForPreloader?: boolean;
}

export function SplitText({
  text,
  as: Tag = 'h2',
  mode = 'words',
  className = '',
  gradient,
  delay = 0,
  stagger = 0.045,
  immediate = false,
  waitForPreloader = false,
}: SplitTextProps) {
  const { reducedMotion, preloaderDone } = useAnimation();
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    if (waitForPreloader && !preloaderDone) return;
    const el = rootRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll('[data-split-token]');
      if (!targets.length) return;

      const animConfig: gsap.TweenVars = {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.72,
        stagger,
        delay,
        ease: 'power3.out',
        clearProps: 'filter,transform',
      };

      if (immediate) {
        gsap.fromTo(
          targets,
          { y: 26, opacity: 0, filter: 'blur(8px)' },
          animConfig
        );
      } else {
        gsap.fromTo(
          targets,
          { y: 24, opacity: 0, filter: 'blur(6px)' },
          {
            ...animConfig,
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion, preloaderDone, waitForPreloader, immediate, delay, stagger, text]);

  const tokens = mode === 'chars' ? Array.from(text) : text.split(' ');
  const tokenGradientClass =
    gradient === 'accent'
      ? 'gradient-text-accent'
      : gradient === 'light'
        ? 'gradient-text-light'
        : '';

  if (reducedMotion) {
    return <Tag className={`${className} ${tokenGradientClass}`.trim()}>{text}</Tag>;
  }

  return (
    <Tag
      ref={rootRef as React.RefObject<never>}
      aria-label={text}
      className={className}
    >
      {tokens.map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pt-[0.06em] -mt-[0.06em] pb-[0.18em] -mb-[0.18em]"
        >
          <span
            data-split-token
            className={`inline-block will-change-transform ${tokenGradientClass}`}
          >
            {token === ' ' ? '\u00A0' : token}
          </span>
          {mode === 'words' && idx < tokens.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
}

interface RevealTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
  waitForPreloader?: boolean;
}

export function RevealText({
  children,
  className = '',
  delay = 0,
  immediate = false,
  waitForPreloader = false,
}: RevealTextProps) {
  const { reducedMotion, preloaderDone } = useAnimation();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    if (waitForPreloader && !preloaderDone) return;
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const vars: gsap.TweenVars = {
        y: 0,
        opacity: 1,
        duration: 0.72,
        delay,
        ease: 'power3.out',
        clearProps: 'transform',
      };

      if (immediate) {
        gsap.fromTo(el, { y: 20, opacity: 0 }, vars);
      } else {
        gsap.fromTo(el, { y: 20, opacity: 0 }, {
          ...vars,
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      }
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion, preloaderDone, waitForPreloader, immediate, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  scale?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  y = 28,
  scale = 1,
}: ScrollRevealProps) {
  const { reducedMotion } = useAnimation();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y, opacity: 0, scale },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.78,
          delay,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion, delay, y, scale]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  rotate?: number;
}

export function StaggerContainer({
  children,
  className = '',
  stagger = 0.08,
  y = 30,
  rotate = 0,
}: StaggerContainerProps) {
  const { reducedMotion } = useAnimation();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('[data-stagger-item]');
      if (!items.length) return;

      gsap.fromTo(
        items,
        { y, opacity: 0, rotateX: rotate },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.72,
          stagger,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion, stagger, y, rotate]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function ParallaxImage({
  children,
  className = '',
  speed = 24,
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}) {
  const { reducedMotion, isMobile } = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || isMobile) return;
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { y: -speed, scale: 1.06 },
        {
          y: speed,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, isMobile, speed]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="w-full h-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

export function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  className = '',
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const { reducedMotion } = useAnimation();
  const [display, setDisplay] = useState(reducedMotion ? value : 0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(value);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: value,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => setDisplay(Math.round(obj.val)),
      });
    }, ref);

    return () => ctx.revert();
  }, [value, reducedMotion]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function SectionTransition({
  children,
  className = '',
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const { reducedMotion } = useAnimation();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.92 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={ref} id={id} className={className}>
      {children}
    </section>
  );
}

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let scheduled = false;

    const update = () => {
      scheduled = false;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const onScroll = () => {
      if (!scheduled) {
        scheduled = true;
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[9995] pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full origin-left scale-x-0 bg-gradient-to-r from-teal via-cyber-blue to-cyber-violet shadow-[0_0_8px_rgba(56,189,248,0.6)]"
      />
    </div>
  );
}
