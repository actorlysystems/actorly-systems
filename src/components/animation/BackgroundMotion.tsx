'use client';

import React, { useEffect, useRef } from 'react';
import { useAnimation } from './AnimationProvider';

interface BackgroundMotionProps {
  tone?: 'dark' | 'light';
  density?: number;
  className?: string;
}

export function BackgroundMotion({
  tone = 'dark',
  density = 24,
  className = '',
}: BackgroundMotionProps) {
  const { reducedMotion, tier, isTabVisible } = useAnimation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !isTabVisible) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let inView = true;
    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const count = tier === 'low' ? Math.max(8, Math.floor(density / 2)) : density;
    let width = (canvas.width = container.offsetWidth);
    let height = (canvas.height = container.offsetHeight);

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.24,
      alpha: 0.18 + Math.random() * 0.38,
    }));

    const onResize = () => {
      if (!container || !canvas) return;
      width = canvas.width = container.offsetWidth;
      height = canvas.height = container.offsetHeight;
    };

    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    let lastTime = 0;
    const render = (now: number) => {
      if (inView && now - lastTime >= 32) {
        lastTime = now;
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle =
            tone === 'dark'
              ? `rgba(122, 169, 163, ${p.alpha})`
              : `rgba(91, 143, 136, ${p.alpha * 0.65})`;
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [reducedMotion, tier, isTabVisible, tone, density]);

  if (reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
