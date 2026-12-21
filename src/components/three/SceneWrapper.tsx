'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useAnimation } from '@/components/animation/AnimationProvider';

interface SceneWrapperProps {
  children: React.ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  fallback?: React.ReactNode;
  ariaLabel?: string;
}

export function SceneWrapper({
  children,
  className = '',
  cameraPosition = [0, 0, 6],
  fov = 45,
  fallback,
  ariaLabel = 'Interactive 3D visualization',
}: SceneWrapperProps) {
  const { webglSupported, tier, isTabVisible, reducedMotion } = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? false);
      },
      { rootMargin: '260px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const dpr: [number, number] =
    tier === 'low' ? [1, 1.15] : tier === 'medium' ? [1, 1.35] : [1, 1.5];

  const shouldAnimate = inView && isTabVisible && !reducedMotion && !contextLost;

  if (!webglSupported || contextLost) {
    return (
      <div
        ref={containerRef}
        className={`relative overflow-hidden ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        {fallback ?? (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0E1314] via-[#131B1C] to-[#171B1A]">
            <div className="w-44 h-44 rounded-full border border-teal-light/30 bg-radial flex items-center justify-center shadow-[0_0_60px_rgba(56,189,248,0.2)]">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-teal via-cyber-blue to-cyber-violet opacity-80 blur-[1px]" />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      aria-label={ariaLabel}
    >
      <Canvas
        dpr={dpr}
        frameloop={shouldAnimate ? 'always' : 'demand'}
        camera={{ position: cameraPosition, fov, near: 0.1, far: 100 }}
        gl={{
          antialias: tier !== 'low',
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          const handleLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
          };
          dom.addEventListener('webglcontextlost', handleLost, false);
        }}
      >
        {children}
      </Canvas>
    </div>
  );
}
