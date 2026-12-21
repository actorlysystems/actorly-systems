'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useAnimation } from './AnimationProvider';

const SESSION_KEY = 'actorly_preloader_shown_v1';

export function Preloader() {
  const { reducedMotion, setPreloaderDone } = useAnimation();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const centerGroupRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const alreadySeen = sessionStorage.getItem(SESSION_KEY) === '1';
    if (reducedMotion || alreadySeen) {
      setVisible(false);
      setPreloaderDone(true);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();
    const minDuration = 1250; // brief, crisp cinematic intro without delaying visitor

    const ctx = gsap.context(() => {
      gsap.fromTo(
        logoRef.current,
        { opacity: 0, filter: 'blur(14px)', scale: 0.9 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          scale: 1,
          duration: 0.7,
          ease: 'power3.out',
        }
      );

      gsap.to(ringRef.current, {
        rotation: 360,
        duration: 3.2,
        repeat: -1,
        ease: 'none',
      });
    }, containerRef);

    const updateProgress = () => {
      const elapsed = performance.now() - startTime;
      const docBonus = document.readyState === 'complete' ? 1 : 0.85;
      const raw = Math.min(100, Math.round(((elapsed / minDuration) * 100) * docBonus));
      setProgress(raw);

      if (elapsed < minDuration || document.readyState === 'loading') {
        rafId = requestAnimationFrame(updateProgress);
      } else {
        setProgress(100);
        sessionStorage.setItem(SESSION_KEY, '1');

        if (containerRef.current) {
          containerRef.current.style.pointerEvents = 'none';
        }
        const exitTl = gsap.timeline({
          onComplete: () => {
            setVisible(false);
            setPreloaderDone(true);
          },
        });

        exitTl
          .to(centerGroupRef.current, {
            scale: 1.06,
            opacity: 0,
            filter: 'blur(8px)',
            duration: 0.42,
            ease: 'power2.inOut',
          })
          .to(
            topCurtainRef.current,
            {
              yPercent: -100,
              duration: 0.68,
              ease: 'expo.inOut',
            },
            '-=0.18'
          )
          .to(
            bottomCurtainRef.current,
            {
              yPercent: 100,
              duration: 0.68,
              ease: 'expo.inOut',
            },
            '<'
          );
      }
    };

    rafId = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [reducedMotion, setPreloaderDone]);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9990] pointer-events-auto flex items-center justify-center overflow-hidden select-none"
    >
      {/* Split reveal curtains */}
      <div
        ref={topCurtainRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#0D1111] border-b border-teal/15"
      >
        <div className="absolute inset-0 bg-cyber-grid opacity-45" />
      </div>
      <div
        ref={bottomCurtainRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#0D1111] border-t border-teal/15"
      >
        <div className="absolute inset-0 bg-cyber-grid opacity-45" />
      </div>

      {/* Ambient radial glow */}
      <div
        className="absolute w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.16) 0%, rgba(91,143,136,0.10) 45%, transparent 72%)',
        }}
      />

      {/* Floating decorative particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[
          { left: '22%', top: '34%', delay: '0s' },
          { left: '76%', top: '28%', delay: '0.4s' },
          { left: '68%', top: '70%', delay: '0.2s' },
          { left: '28%', top: '68%', delay: '0.6s' },
          { left: '50%', top: '20%', delay: '0.3s' },
        ].map((p, idx) => (
          <span
            key={idx}
            className="absolute w-1.5 h-1.5 rounded-full bg-cyber-blue/70 animate-pulse"
            style={{ left: p.left, top: p.top, animationDelay: p.delay }}
          />
        ))}
      </div>

      {/* Center ring & logo */}
      <div ref={centerGroupRef} className="relative z-10 flex flex-col items-center gap-7">
        <div className="relative w-44 h-44 flex items-center justify-center">
          {/* Glowing rotating ring */}
          <div
            ref={ringRef}
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0%, rgba(56,189,248,0.85) 28%, rgba(91,143,136,0.9) 55%, transparent 82%)',
              maskImage: 'radial-gradient(circle, transparent 64%, black 66%)',
              WebkitMaskImage: 'radial-gradient(circle, transparent 64%, black 66%)',
              filter: 'drop-shadow(0 0 14px rgba(56, 189, 248, 0.35))',
            }}
          />
          <div className="absolute inset-3 rounded-full border border-teal-light/20" />

          {/* Logo */}
          <div ref={logoRef} className="relative flex flex-col items-center justify-center px-4">
            <img
              src="/assets/logos/actorly-logo-dark-background.png?v=2"
              alt="Actorly Systems"
              className="w-24 h-auto object-contain brightness-110"
            />
          </div>
        </div>

        {/* Status & progress */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.22em] uppercase text-teal-light/90">
            <span>Initializing Systems</span>
            <span className="text-cyber-blue font-semibold tabular-nums">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
          <div className="w-44 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-teal via-cyber-blue to-cyber-violet transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
