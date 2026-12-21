'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Search,
  Compass,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  HeartHandshake,
} from 'lucide-react';
import { PROCESS_STAGES } from '@/data/home';
import { useAnimation } from '@/components/animation';

const ICON_MAP = {
  search: Search,
  compass: Compass,
  'pen-tool': PenTool,
  'code-2': Code2,
  'shield-check': ShieldCheck,
  rocket: Rocket,
  'heart-handshake': HeartHandshake,
};

export function ProcessTimeline() {
  const { reducedMotion } = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIdxRef = useRef(0);

  useEffect(() => {
    if (reducedMotion) {
      activeIdxRef.current = PROCESS_STAGES.length - 1;
      setActiveIndex(PROCESS_STAGES.length - 1);
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 72%',
        end: 'bottom 55%',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (progressLineRef.current) {
            progressLineRef.current.style.transform = `scaleX(${p})`;
          }
          const idx = Math.min(
            PROCESS_STAGES.length - 1,
            Math.floor(p * PROCESS_STAGES.length)
          );
          if (idx !== activeIdxRef.current) {
            activeIdxRef.current = idx;
            setActiveIndex(idx);
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className="relative">
      {/* Desktop Horizontal Timeline */}
      <div className="hidden lg:block">
        <div className="relative pt-6 pb-4">
          {/* Background Rail */}
          <div className="absolute top-[46px] left-8 right-8 h-[2px] bg-graphite/12 dark:bg-white/12 rounded-full" />
          {/* Animated Progress Line */}
          <div
            ref={progressLineRef}
            className="absolute top-[46px] left-8 right-8 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-teal-dark via-teal to-cyber-blue rounded-full shadow-[0_0_10px_rgba(56,189,248,0.45)]"
          />

          <div className="grid grid-cols-7 gap-4 relative z-10">
            {PROCESS_STAGES.map((stage, idx) => {
              const Icon = ICON_MAP[stage.iconName];
              const isReached = idx <= activeIndex;
              const isCurrent = idx === activeIndex;

              return (
                <button
                  key={stage.num}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="text-left group focus:outline-none"
                >
                  <div className="flex flex-col items-start">
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-300 ${
                        isCurrent
                          ? 'bg-charcoal text-cyber-blue border-cyber-blue scale-110 shadow-[0_0_24px_rgba(56,189,248,0.35)]'
                          : isReached
                            ? 'bg-teal-dark text-white border-teal-dark'
                            : 'bg-pure-white dark:bg-[#1A2122] text-graphite/55 dark:text-warm-white/55 border-graphite/15 dark:border-white/15 group-hover:border-teal'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span
                      className={`mt-4 font-mono text-[11px] tracking-widest transition-colors ${
                        isReached
                          ? 'text-teal-dark dark:text-cyber-blue font-semibold'
                          : 'text-graphite/45 dark:text-warm-white/40'
                      }`}
                    >
                      {stage.num}
                    </span>
                    <h3
                      className={`mt-1 text-base font-heading font-bold transition-colors ${
                        isCurrent
                          ? 'text-graphite dark:text-white'
                          : isReached
                            ? 'text-graphite/90 dark:text-warm-white/90'
                            : 'text-graphite/60 dark:text-warm-white/55'
                      }`}
                    >
                      {stage.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed transition-opacity duration-300 ${
                        isReached
                          ? 'text-graphite/75 dark:text-warm-white/75 opacity-100'
                          : 'text-graphite/50 dark:text-warm-white/45 opacity-75'
                      }`}
                    >
                      {stage.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Vertical Timeline */}
      <div className="lg:hidden relative pl-8 space-y-6 before:content-[''] before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-teal-dark before:via-teal before:to-cyber-blue/40">
        {PROCESS_STAGES.map((stage) => {
          const Icon = ICON_MAP[stage.iconName];
          return (
            <div
              key={stage.num}
              className="relative p-5 rounded-2xl bg-pure-white dark:bg-[#161C1D] border border-graphite/10 dark:border-white/10 shadow-sm"
            >
              <div className="absolute -left-[30px] top-5 w-7 h-7 rounded-full bg-charcoal text-cyber-blue border border-teal-light/50 flex items-center justify-center shadow-sm">
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="font-mono text-xs text-teal-dark dark:text-cyber-blue font-semibold">
                  {stage.num}
                </span>
                <h3 className="text-base font-heading font-bold text-graphite dark:text-white">
                  {stage.title}
                </h3>
              </div>
              <p className="text-sm text-graphite/70 dark:text-warm-white/70 leading-relaxed">
                {stage.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
