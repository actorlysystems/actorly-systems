'use client';

import React, { useEffect, useState } from 'react';
import { useAnimation } from '@/components/animation';

interface SystemBlueprintCardProps {
  code: string;
  title: string;
  accent?: string;
  nodes?: string[];
  className?: string;
}

export function SystemBlueprintCard({
  code,
  title,
  accent = '#5B8F88',
  nodes = ['Client Interface', 'Core Logic', 'API & Data', 'Observability'],
  className = '',
}: SystemBlueprintCardProps) {
  const { reducedMotion } = useAnimation();
  const [activeNode, setActiveNode] = useState(0);
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  const safeNodes = [
    nodes[0] ?? 'Interface',
    nodes[1] ?? 'Automation',
    nodes[2] ?? 'Cloud & API',
    nodes[3] ?? 'Applied AI',
  ];

  useEffect(() => {
    if (reducedMotion || hoveredNode !== null) return;
    const id = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % 4);
    }, 1800);
    return () => clearInterval(id);
  }, [reducedMotion, hoveredNode]);

  const currentNode = hoveredNode ?? activeNode;

  const renderNodeCard = (label: string, idx: number) => {
    const isActive = !reducedMotion && currentNode === idx;
    return (
      <div
        key={idx}
        onMouseEnter={() => setHoveredNode(idx)}
        onMouseLeave={() => setHoveredNode(null)}
        className={`relative rounded-xl px-3 py-2.5 border backdrop-blur-md transition-all duration-500 flex items-center justify-center text-center min-h-[52px] overflow-hidden ${
          isActive
            ? 'bg-[#17282B]/95 border-cyber-blue/80 shadow-[0_0_26px_rgba(56,189,248,0.28)] -translate-y-0.5'
            : 'bg-[#131C1E]/95 border-teal-light/25 hover:border-teal-light/60'
        }`}
      >
        {/* Subtle animated sweep highlight on active node */}
        {isActive && (
          <span
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-35"
            style={{
              background: `radial-gradient(circle at 50% 0%, ${accent}, transparent 75%)`,
            }}
          />
        )}
        <span className="relative z-10 text-[11px] sm:text-xs font-medium text-warm-white leading-snug break-words">
          {label}
        </span>
      </div>
    );
  };

  return (
    <div
      className={`relative rounded-3xl bg-[#0B1012] text-warm-white border border-teal-light/25 p-5 sm:p-7 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.34)] ${className}`}
    >
      <div className="absolute inset-0 bg-cyber-grid opacity-40 pointer-events-none" />
      <div
        className="absolute -top-24 -right-24 w-64 h-64 rounded-full pointer-events-none blur-3xl opacity-25"
        style={{ background: accent }}
      />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between gap-3 mb-5">
        <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-teal-light truncate">
          SYSTEM ARCHITECTURE // {code}
        </span>
        <span className="shrink-0 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] text-cyber-blue inline-flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-pulse" />
          BLUEPRINT
        </span>
      </div>

      {/* Responsive Architecture Diagram — zero text clipping */}
      <div
        className="relative z-10 py-3"
        role="img"
        aria-label={`System architecture diagram for ${title}`}
      >
        {/* Animated Connecting Signal Lines & Moving Data Pulses */}
        <svg
          viewBox="0 0 400 220"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none"
        >
          <defs>
            <path id={`bp-p0-${code}`} d="M 75 46 L 200 110" />
            <path id={`bp-p1-${code}`} d="M 325 46 L 200 110" />
            <path id={`bp-p2-${code}`} d="M 75 174 L 200 110" />
            <path id={`bp-p3-${code}`} d="M 325 174 L 200 110" />
          </defs>

          {[
            { d: 'M 75 46 L 200 110', stroke: accent, pathId: `bp-p0-${code}`, delay: '0s' },
            { d: 'M 325 46 L 200 110', stroke: '#38BDF8', pathId: `bp-p1-${code}`, delay: '0.6s' },
            { d: 'M 75 174 L 200 110', stroke: '#38BDF8', pathId: `bp-p2-${code}`, delay: '1.2s' },
            { d: 'M 325 174 L 200 110', stroke: accent, pathId: `bp-p3-${code}`, delay: '1.8s' },
          ].map((line, i) => (
            <g key={i}>
              <path
                d={line.d}
                fill="none"
                stroke={line.stroke}
                strokeWidth={currentNode === i ? '2.2' : '1.5'}
                strokeDasharray="6 6"
                opacity={currentNode === i ? '1' : '0.62'}
                style={
                  reducedMotion
                    ? undefined
                    : { animation: 'flowDash 1.4s linear infinite' }
                }
              />
              {!reducedMotion && (
                <circle r="3" fill="#38BDF8" opacity="0.9">
                  <animateMotion
                    dur="2.4s"
                    repeatCount="indefinite"
                    begin={line.delay}
                  >
                    <mpath href={`#${line.pathId}`} />
                  </animateMotion>
                </circle>
              )}
            </g>
          ))}
        </svg>

        {/* Grid: 4 Guaranteed-Fit Node Boxes + Rotating Central Core */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-5">
          {/* Top-Left Node */}
          <div className="sm:col-start-1 sm:row-start-1">
            {renderNodeCard(safeNodes[0], 0)}
          </div>

          {/* Bottom-Left Node */}
          <div className="sm:col-start-1 sm:row-start-2">
            {renderNodeCard(safeNodes[2], 2)}
          </div>

          {/* Central Rotating Orbital Core */}
          <div className="sm:col-start-2 sm:row-start-1 sm:row-span-2 flex items-center justify-center py-2 sm:px-2">
            <div className="relative w-24 h-24 flex items-center justify-center">
              {/* Soft radial pulse */}
              <div
                aria-hidden="true"
                className={`absolute inset-1 rounded-full blur-md opacity-35 ${
                  reducedMotion ? '' : 'animate-pulse'
                }`}
                style={{ background: accent }}
              />
              {/* Outer dashed orbit ring */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 rounded-full border border-dashed border-teal-light/45 ${
                  reducedMotion ? '' : 'animate-[spin_14s_linear_infinite]'
                }`}
              />
              {/* Inner glowing sweep ring */}
              <div
                aria-hidden="true"
                className={`absolute inset-2 rounded-full border-2 border-transparent border-t-cyber-blue border-b-teal-light ${
                  reducedMotion ? '' : 'animate-[spin_7s_linear_infinite_reverse]'
                }`}
              />
              {/* Core Body */}
              <div className="relative w-[66px] h-[66px] rounded-full bg-[#192020] border border-cyber-blue/70 shadow-[0_0_24px_rgba(56,189,248,0.28)] flex flex-col items-center justify-center">
                <span className="font-mono text-[10px] font-bold tracking-wider text-white">
                  CORE
                </span>
                <span className="font-mono text-[8px] tracking-widest text-teal-light">
                  SYSTEM
                </span>
              </div>
            </div>
          </div>

          {/* Top-Right Node */}
          <div className="sm:col-start-3 sm:row-start-1">
            {renderNodeCard(safeNodes[1], 1)}
          </div>

          {/* Bottom-Right Node */}
          <div className="sm:col-start-3 sm:row-start-2">
            {renderNodeCard(safeNodes[3], 3)}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="relative z-10 mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between gap-2 text-xs text-warm-white/65">
        <span className="truncate">{title}</span>
        <span className="shrink-0 font-mono text-teal-light">MODULAR SPEC</span>
      </div>
    </div>
  );
}
