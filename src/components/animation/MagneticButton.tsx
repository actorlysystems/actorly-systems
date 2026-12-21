'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useAnimation } from './AnimationProvider';

interface MagneticButtonProps {
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost-dark' | 'ghost-light';
  size?: 'md' | 'lg';
  showArrow?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function MagneticButton({
  href,
  onClick,
  type = 'button',
  disabled = false,
  variant = 'primary',
  size = 'md',
  showArrow = true,
  className = '',
  children,
}: MagneticButtonProps) {
  const { isTouch, reducedMotion } = useAnimation();
  const elRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isTouch || reducedMotion || disabled) return;
    const node = elRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) * 0.24;
    const relY = (e.clientY - rect.top - rect.height / 2) * 0.28;
    node.style.transform = `translate3d(${relX}px, ${relY}px, 0) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    const node = elRef.current;
    if (!node) return;
    node.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
  };

  const triggerRipple = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || disabled) return;
    const node = elRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'btn-ripple-circle';
    const diameter = Math.max(rect.width, rect.height);
    ripple.style.width = `${diameter}px`;
    ripple.style.height = `${diameter}px`;
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;
    node.appendChild(ripple);
    setTimeout(() => ripple.remove(), 620);
  };

  const baseStyles =
    'magnetic-btn group relative inline-flex items-center justify-center gap-2.5 rounded-full font-medium transition-all duration-300 ease-out overflow-hidden select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-blue focus-visible:ring-offset-2';

  const sizeStyles = size === 'lg' ? 'px-7 py-3.5 text-[15px]' : 'px-5 py-2.5 text-sm';

  const variantStyles: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
    primary:
      'bg-gradient-to-r from-teal-dark via-teal to-sky-600 bg-[length:200%_100%] bg-left hover:bg-right text-white shadow-[0_10px_28px_rgba(63,107,101,0.32)] hover:shadow-[0_14px_34px_rgba(56,189,248,0.32)]',
    secondary:
      'bg-charcoal text-warm-white border border-white/15 hover:border-teal-light/60 hover:bg-dark-elevated shadow-sm dark:bg-[#1C2424] dark:hover:bg-[#242E2E]',
    'ghost-dark':
      'bg-white/5 text-warm-white border border-white/18 hover:border-cyber-blue/50 hover:bg-white/10 backdrop-blur-md',
    'ghost-light':
      'bg-transparent text-graphite border border-graphite/20 hover:border-teal-dark hover:bg-teal/10 dark:text-warm-white dark:border-white/20 dark:hover:border-cyber-blue/60 dark:hover:bg-white/10',
  };

  const combined = `${baseStyles} ${sizeStyles} ${variantStyles[variant]} ${
    disabled ? 'opacity-60 pointer-events-none' : ''
  } ${className}`;

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {showArrow && (
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={(e) => {
          triggerRipple(e);
          onClick?.(e);
        }}
        className={combined}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={(e) => {
        triggerRipple(e);
        onClick?.(e);
      }}
      className={combined}
    >
      {content}
    </button>
  );
}
