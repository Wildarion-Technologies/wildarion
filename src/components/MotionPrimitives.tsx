import React, { useRef } from 'react';
import { motion } from 'framer-motion';

export const BITWIP_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const ArrowRightIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className,
  style,
}) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} style={style}>
    <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

export const ArrowUpRightIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className,
  style,
}) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} style={style}>
    <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: 'papaye' | 'ligne';
  size?: 'sm' | 'md';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
  verbe?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = 'papaye',
  size = 'md',
  href,
  onClick,
  type = 'button',
  className = '',
  verbe,
}) => {
  const ref = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const bx = `${((e.clientX - r.left) / r.width) * 100}%`;
    const by = `${((e.clientY - r.top) / r.height) * 100}%`;
    el.style.setProperty('--bx', bx);
    el.style.setProperty('--by', by);
  };

  const cls = `btn btn--${variant} ${size === 'sm' ? 'btn--sm' : ''} ${className}`.trim();

  const inner = (
    <>
      <span>{children}</span>
      <span className="btn__arrow" aria-hidden="true">
        <ArrowRightIcon />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseMove={handleMouseMove}
        className={cls}
        data-verbe={verbe}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      className={cls}
      data-verbe={verbe}
    >
      {inner}
    </button>
  );
};

export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, delay, ease: BITWIP_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);
