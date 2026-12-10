import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { isTouchDevice } from '../utils/scroll';

const TRAIL_LIFETIME = 420;

const shouldDisableCustomCursor = () =>
  isTouchDevice() ||
  (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches);

export const CustomCursor: React.FC = () => {
  const [disabled, setDisabled] = useState<boolean>(() => shouldDisableCustomCursor());
  const trailRef = useRef<HTMLCanvasElement>(null);
  const curRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [isHover, setIsHover] = useState(false);
  const [isDown, setIsDown] = useState(false);
  const [label, setLabel] = useState('');

  useEffect(() => {
    const syncMode = () => setDisabled(shouldDisableCustomCursor());
    syncMode();

    const fineQuery = window.matchMedia('(pointer: fine)');
    const coarseQuery = window.matchMedia('(hover: none) and (pointer: coarse)');
    fineQuery.addEventListener?.('change', syncMode);
    coarseQuery.addEventListener?.('change', syncMode);
    return () => {
      fineQuery.removeEventListener?.('change', syncMode);
      coarseQuery.removeEventListener?.('change', syncMode);
    };
  }, []);

  useEffect(() => {
    if (disabled) return;

    const canvas = trailRef.current;
    const cursorEl = curRef.current;
    if (!canvas || !cursorEl) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const points: Array<{ x: number; y: number; t: number }> = [];
    let hasMoved = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const quickX = gsap.quickTo(cursorEl, 'x', { duration: 0.08, ease: 'power3.out' });
    const quickY = gsap.quickTo(cursorEl, 'y', { duration: 0.08, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      if (!hasMoved) {
        hasMoved = true;
        gsap.set(cursorEl, { x: e.clientX, y: e.clientY });
      } else {
        quickX(e.clientX);
        quickY(e.clientY);
      }
      setVisible(true);
      points.push({ x: e.clientX, y: e.clientY, t: performance.now() });
    };

    const onLeaveDoc = () => setVisible(false);
    const onDown = () => setIsDown(true);
    const onUp = () => setIsDown(false);

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        'a, button, input, textarea, select, [role="button"], [role="tab"], [data-cursor], .sbar'
      );
      setIsHover(!!interactive);
      const cursorElWithLabel = target.closest('[data-cursor]') as HTMLElement | null;
      setLabel(cursorElWithLabel?.dataset.cursor || '');
    };

    const drawTrail = () => {
      const now = performance.now();
      while (points.length && now - points[0].t > TRAIL_LIFETIME) {
        points.shift();
      }
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (points.length < 2) return;

      ctx.lineCap = 'round';
      ctx.strokeStyle =
        getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#FC622A';

      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1];
        const p1 = points[i];
        const life = 1 - (now - p1.t) / TRAIL_LIFETIME;
        ctx.globalAlpha = Math.max(0, life);
        ctx.lineWidth = 1 + life * 5;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.quadraticCurveTo(p0.x, p0.y, (p0.x + p1.x) / 2, (p0.y + p1.y) / 2);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeaveDoc);
    window.addEventListener('blur', onLeaveDoc);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseover', onOver);
    gsap.ticker.add(drawTrail);

    return () => {
      gsap.ticker.remove(drawTrail);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeaveDoc);
      window.removeEventListener('blur', onLeaveDoc);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseover', onOver);
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <>
      <canvas ref={trailRef} className="cursor-trail" aria-hidden="true" />
      <div
        ref={curRef}
        className={`cursor ${visible ? 'is-visible' : ''} ${isHover ? 'is-hover' : ''} ${
          label ? 'is-label' : ''
        } ${isDown ? 'is-down' : ''}`}
        aria-hidden="true"
      >
        <span className="cursor__ring" />
        <svg className="cursor__arrow" viewBox="0 0 32 32" width="32" height="32">
          <path
            d="M4 3 L27 15 L16.5 17.5 L12 28 Z"
            fill="var(--accent)"
            stroke="var(--fg)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
        <span className="cursor__label">{label || (isHover ? 'Click' : '')}</span>
      </div>
    </>
  );
};
