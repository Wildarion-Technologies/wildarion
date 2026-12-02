import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const starRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [verbe, setVerbe] = useState<string | null>(null);
  const [pressed, setPressed] = useState(false);
  const [textHover, setTextHover] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    if (!mq.matches) return;
    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;
    let px = tx;
    let py = ty;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const verbeEl = target?.closest?.('[data-verbe]') as HTMLElement | null;
      setVerbe(verbeEl ? verbeEl.getAttribute('data-verbe') : null);

      const isText = Boolean(
        target?.closest?.('p, h1, h2, h3, h4, blockquote, li, input, textarea')
      );
      setTextHover(isText);
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    const tick = () => {
      cx += (tx - cx) * 0.28;
      cy += (ty - cy) * 0.28;
      px += (tx - px) * 0.16;
      py += (ty - py) * 0.16;

      if (starRef.current) {
        starRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${px + 16}px, ${py + 16}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      className={`curseur ${pressed ? 'is-appui' : ''}`}
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      <div className="curseur__etoile" ref={starRef}>
        <i style={{ transform: textHover ? 'rotate(36deg)' : 'rotate(0deg)' }} />
      </div>
      <div
        className="curseur__verbe"
        ref={pillRef}
        style={{
          opacity: verbe ? 1 : 0,
          scale: verbe ? 1 : 0.8,
        }}
      >
        {verbe}
      </div>
    </div>
  );
};
