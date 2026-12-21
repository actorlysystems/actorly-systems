'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export type PerformanceTier = 'high' | 'medium' | 'low';

interface AnimationContextValue {
  reducedMotion: boolean;
  isTouch: boolean;
  isMobile: boolean;
  isTablet: boolean;
  tier: PerformanceTier;
  webglSupported: boolean;
  isTabVisible: boolean;
  preloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;
}

const AnimationContext = createContext<AnimationContextValue>({
  reducedMotion: false,
  isTouch: false,
  isMobile: false,
  isTablet: false,
  tier: 'high',
  webglSupported: true,
  isTabVisible: true,
  preloaderDone: false,
  setPreloaderDone: () => {},
});

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function AnimationProvider({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: coarse)');

    const evaluateViewport = () => {
      const w = window.innerWidth;
      const touch = pointerQuery.matches || 'ontouchstart' in window && navigator.maxTouchPoints > 0 && w < 1024;
      setIsTouch(touch);
      setIsMobile(w < 768);
      setIsTablet(w >= 768 && w < 1100);
    };

    const handleMotion = () => {
      setReducedMotion(motionQuery.matches);
      if (motionQuery.matches) {
        setPreloaderDone(true);
      }
    };

    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };

    handleMotion();
    evaluateViewport();
    setWebglSupported(detectWebGL());

    motionQuery.addEventListener('change', handleMotion);
    pointerQuery.addEventListener('change', evaluateViewport);
    window.addEventListener('resize', evaluateViewport, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      motionQuery.removeEventListener('change', handleMotion);
      pointerQuery.removeEventListener('change', evaluateViewport);
      window.removeEventListener('resize', evaluateViewport);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const tier: PerformanceTier = reducedMotion || isMobile ? 'low' : isTablet ? 'medium' : 'high';

  return (
    <AnimationContext.Provider
      value={{
        reducedMotion,
        isTouch,
        isMobile,
        isTablet,
        tier,
        webglSupported,
        isTabVisible,
        preloaderDone,
        setPreloaderDone,
      }}
    >
      {children}
    </AnimationContext.Provider>
  );
}

export function useAnimation() {
  return useContext(AnimationContext);
}
