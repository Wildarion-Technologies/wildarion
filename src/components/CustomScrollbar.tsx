import React, { useEffect, useRef, useState } from 'react';
import { isTouchDevice, scrollState, scrollToTarget, subscribeScroll } from '../utils/scroll';

export const CustomScrollbar: React.FC = () => {
  const [touch, setTouch] = useState<boolean>(() => isTouchDevice());
  const barRef = useRef<HTMLDivElement>(null);
  const barHeightRef = useRef(600);
  const [barHeight, setBarHeight] = useState(600);
  const [viewportH, setViewportH] = useState(() =>
    typeof window !== 'undefined' ? window.innerHeight : 800
  );
  const [progress, setProgress] = useState(0);
  const [hover, setHover] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragOffset = useRef(0);
  const draggingRef = useRef(false);

  useEffect(() => {
    const syncTouch = () => setTouch(isTouchDevice());
    syncTouch();
    const coarseQuery = window.matchMedia('(hover: none) and (pointer: coarse)');
    coarseQuery.addEventListener?.('change', syncTouch);
    return () => coarseQuery.removeEventListener?.('change', syncTouch);
  }, []);

  useEffect(() => {
    if (touch) return;

    const measure = () => {
      const nextH = barRef.current ? barRef.current.clientHeight : window.innerHeight;
      barHeightRef.current = nextH;
      setBarHeight(nextH);
      setViewportH(window.innerHeight);
    };
    measure();

    const ro =
      typeof ResizeObserver !== 'undefined' && barRef.current
        ? new ResizeObserver(() => measure())
        : null;
    if (barRef.current) ro?.observe(barRef.current);

    const unsub = subscribeScroll((s) => setProgress(s.progress));

    const getScrollYFromClientY = (clientY: number) => {
      const rect = barRef.current?.getBoundingClientRect();
      if (!rect) return 0;
      const curBarH = barHeightRef.current;
      const thumbH = Math.max(
        36,
        (window.innerHeight / (scrollState.max + window.innerHeight)) * curBarH
      );
      const track = Math.max(1, rect.height - thumbH);
      const ratio = Math.min(1, Math.max(0, (clientY - rect.top - dragOffset.current) / track));
      return ratio * scrollState.max;
    };

    const onMove = (e: MouseEvent) => {
      setHover(draggingRef.current || window.innerWidth - e.clientX < 40);
      if (draggingRef.current) {
        scrollToTarget(getScrollYFromClientY(e.clientY), { immediate: true });
      }
    };

    const onUp = () => {
      draggingRef.current = false;
      setDragging(false);
      document.documentElement.classList.remove('is-sbar-drag');
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('resize', measure);

    return () => {
      ro?.disconnect();
      unsub();
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('resize', measure);
    };
  }, [touch]);

  if (touch) return null;

  const docRatio = viewportH / (scrollState.max + viewportH || 1);
  const thumbHeight = Math.max(36, Math.min(barHeight * 0.4, docRatio * barHeight));
  const thumbTop = progress * Math.max(0, barHeight - thumbHeight);

  const onTrackMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = barRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragOffset.current = thumbHeight / 2;
    const track = Math.max(1, rect.height - thumbHeight);
    const ratio = Math.min(1, Math.max(0, (e.clientY - rect.top - dragOffset.current) / track));
    scrollToTarget(ratio * scrollState.max, { duration: 0.9 });
  };

  const onThumbMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.preventDefault();
    const rect = barRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragOffset.current = e.clientY - rect.top - thumbTop;
    draggingRef.current = true;
    setDragging(true);
    document.documentElement.classList.add('is-sbar-drag');
  };

  return (
    <div
      ref={barRef}
      className={`sbar ${hover || dragging ? 'is-active' : ''} ${dragging ? 'is-dragging' : ''}`}
      onMouseDown={onTrackMouseDown}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-hidden="true"
    >
      <div
        className="sbar__thumb"
        style={{ height: `${thumbHeight}px`, transform: `translateY(${thumbTop}px)` }}
        onMouseDown={onThumbMouseDown}
      >
        <span className="sbar__pct">{Math.round(progress * 100)}%</span>
      </div>
    </div>
  );
};
