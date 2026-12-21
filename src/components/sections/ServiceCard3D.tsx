'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Globe,
  Cpu,
  Workflow,
  Smartphone,
  Cloud,
  TrendingUp,
} from 'lucide-react';
import { CapabilityItem } from '@/data/home';
import { useAnimation, useTheme } from '@/components/animation';

const ICON_MAP = {
  globe: Globe,
  cpu: Cpu,
  workflow: Workflow,
  smartphone: Smartphone,
  cloud: Cloud,
  'trending-up': TrendingUp,
};

export function ServiceCard3D({ item }: { item: CapabilityItem }) {
  const { isTouch, reducedMotion } = useAnimation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const Icon = ICON_MAP[item.iconName];

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isTouch || reducedMotion) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    const ry = ((xPct - 50) / 50) * 4.5;
    const rx = -((yPct - 50) / 50) * 4.5;
    setTilt({ rx, ry });
    setGlowPos({ x: xPct, y: yPct });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <Link
      ref={cardRef}
      href={item.href}
      data-stagger-item
      data-cursor="service"
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform:
          !isTouch && !reducedMotion
            ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${
                hovered ? -5 : 0
              }px)`
            : undefined,
      }}
      className={`group relative rounded-2xl p-6 sm:p-7 transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out overflow-hidden flex flex-col justify-between ${
        isDark
          ? 'glass-dark hover:border-cyber-blue/45 hover:shadow-[0_24px_48px_rgba(0,0,0,0.42),0_0_28px_rgba(56,189,248,0.12)]'
          : 'bg-pure-white border border-graphite/10 shadow-[0_12px_32px_rgba(23,27,26,0.05)] hover:border-teal/55 hover:shadow-[0_22px_48px_rgba(23,27,26,0.10)]'
      }`}
    >
      {/* Pointer-following radial gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: isDark
            ? `radial-gradient(380px circle at ${glowPos.x}% ${glowPos.y}%, rgba(56, 189, 248, 0.14), rgba(129, 140, 248, 0.08) 40%, transparent 72%)`
            : `radial-gradient(380px circle at ${glowPos.x}% ${glowPos.y}%, rgba(91, 143, 136, 0.14), rgba(56, 189, 248, 0.06) 45%, transparent 72%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-inner transition-transform duration-300 border ${
              isDark
                ? 'bg-gradient-to-br from-teal/25 via-cyber-blue/15 to-cyber-violet/20 border-teal-light/30'
                : 'bg-gradient-to-br from-teal/15 via-sky-500/10 to-indigo-500/10 border-teal/25'
            }`}
            style={{
              transform:
                hovered && !isTouch && !reducedMotion
                  ? `translateZ(18px) rotateY(${tilt.ry * 2.2}deg) rotateX(${tilt.rx * 2.2}deg)`
                  : 'none',
            }}
          >
            <Icon
              className={`w-5 h-5 transition-colors ${
                isDark
                  ? 'text-cyber-blue group-hover:text-white'
                  : 'text-teal-dark group-hover:text-sky-700'
              }`}
            />
          </div>
          <span
            className={`font-mono text-xs tracking-widest ${
              isDark ? 'text-teal-light/80' : 'text-teal-dark/80 font-semibold'
            }`}
          >
            {item.num}
          </span>
        </div>

        <h3
          className={`text-xl font-heading font-semibold mb-2.5 transition-colors ${
            isDark
              ? 'text-white group-hover:text-teal-light'
              : 'text-graphite group-hover:text-teal-dark'
          }`}
        >
          {item.title}
        </h3>

        <p
          className={`text-sm leading-relaxed mb-6 ${
            isDark ? 'text-warm-white/70' : 'text-graphite/70'
          }`}
        >
          {item.description}
        </p>
      </div>

      <div
        className={`relative z-10 pt-3 border-t flex items-center justify-between text-xs font-medium transition-colors ${
          isDark
            ? 'border-white/10 text-teal-light group-hover:text-cyber-blue'
            : 'border-graphite/10 text-teal-dark group-hover:text-graphite'
        }`}
      >
        <span>Explore division</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
      </div>
    </Link>
  );
}
