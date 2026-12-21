'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useAnimation } from './AnimationProvider';

type CursorMode = 'default' | 'button' | 'link' | 'project' | 'case-study' | 'explore' | 'service';

export function CursorFollower() {
  const { isTouch, reducedMotion } = useAnimation();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const follower = useRef({ x: -100, y: -100 });
  const modeRef = useRef<CursorMode>('default');
  const visibleRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const shouldEnable = finePointer && !isTouch && !reducedMotion;
    setEnabled(shouldEnable);

    if (shouldEnable) {
      document.body.classList.add('has-custom-cursor');
    } else {
      document.body.classList.remove('has-custom-cursor');
    }

    return () => {
      document.body.classList.remove('has-custom-cursor');
    };
  }, [isTouch, reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;

    const resolveTargetMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return 'default';
      const customEl = target.closest('[data-cursor]');
      if (customEl) {
        const val = customEl.getAttribute('data-cursor') as CursorMode | null;
        if (val) return val;
      }
      if (target.closest('button, [role="button"], .magnetic-btn')) return 'button';
      if (target.closest('a')) return 'link';
      return 'default';
    };

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
      const nextMode = resolveTargetMode(e.target);
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const onDown = () => {
      setClicking(true);
      setTimeout(() => setClicking(false), 260);
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    const animate = () => {
      follower.current.x += (mouse.current.x - follower.current.x) * 0.16;
      follower.current.y += (mouse.current.y - follower.current.y) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.current.x}px, ${mouse.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${follower.current.x}px, ${follower.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const badgeText =
    mode === 'project'
      ? 'VIEW PROJECT'
      : mode === 'case-study'
        ? 'VIEW CASE STUDY'
        : mode === 'explore'
          ? 'EXPLORE'
          : null;

  const ringSizeClass = badgeText
    ? 'w-28 h-10 rounded-full bg-charcoal/90 border border-cyber-blue/70 shadow-[0_0_24px_rgba(56,189,248,0.35)]'
    : mode === 'button'
      ? 'w-14 h-14 rounded-full bg-cyber-blue/10 border border-cyber-blue/70 shadow-[0_0_22px_rgba(56,189,248,0.28)]'
      : mode === 'service'
        ? 'w-16 h-16 rounded-full bg-teal/12 border border-teal-light/60 shadow-[0_0_28px_rgba(91,143,136,0.3)]'
        : mode === 'link'
          ? 'w-9 h-9 rounded-full bg-teal/15 border border-teal-light/80'
          : 'w-9 h-9 rounded-full border border-teal-light/45 shadow-[0_0_16px_rgba(56,189,248,0.16)]';

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none z-[9998] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Trailing ring / contextual pill */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center transition-[width,height,background-color,border-color,transform] duration-200 ease-out backdrop-blur-[2px] ${ringSizeClass} ${
          clicking ? 'scale-75' : 'scale-100'
        }`}
      >
        {badgeText && (
          <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-white whitespace-nowrap px-2">
            {badgeText}
          </span>
        )}
      </div>

      {/* Central dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 rounded-full transition-all duration-150 ${
          badgeText ? 'w-0 h-0 opacity-0' : 'w-2 h-2 bg-cyber-blue shadow-[0_0_10px_rgba(56,189,248,0.85)]'
        } ${clicking ? 'scale-150' : 'scale-100'}`}
      />
    </div>
  );
}
