import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export type ThemeMode = 'light' | 'dark';

const THEME_COLORS: Record<ThemeMode, string> = {
  light: '#f4f2ee',
  dark: '#0c0c0c',
};

export interface ScrollState {
  y: number;
  max: number;
  progress: number;
  velocity: number;
}

export const scrollState: ScrollState = {
  y: 0,
  max: 1,
  progress: 0,
  velocity: 0,
};

const listeners = new Set<(state: ScrollState) => void>();

export function subscribeScroll(cb: (state: ScrollState) => void): () => void {
  listeners.add(cb);
  cb({ ...scrollState });
  return () => listeners.delete(cb);
}

function emitScroll() {
  for (const cb of listeners) cb({ ...scrollState });
}

let lenisInstance: Lenis | null = null;

export const isTouchDevice = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: none) and (pointer: coarse)').matches;

export function initSmoothScroll(): Lenis | null {
  if (lenisInstance) return lenisInstance;

  const updateFallback = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollState.y = window.scrollY;
    scrollState.max = max;
    scrollState.progress = Math.min(1, Math.max(0, window.scrollY / max));
    emitScroll();
  };

  if (isTouchDevice() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', updateFallback, { passive: true });
    window.addEventListener('resize', updateFallback);
    updateFallback();
    return null;
  }

  lenisInstance = new Lenis({
    lerp: 0.09,
    smoothWheel: true,
  });

  lenisInstance.on('scroll', (e: { scroll: number; limit: number; progress: number; velocity: number }) => {
    scrollState.y = e.scroll;
    scrollState.max = e.limit || 1;
    scrollState.progress = e.progress || 0;
    scrollState.velocity = e.velocity || 0;
    ScrollTrigger.update();
    emitScroll();
  });

  gsap.ticker.add((time) => {
    lenisInstance?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  const syncMax = () => {
    scrollState.max = Math.max(1, ScrollTrigger.maxScroll(window));
    scrollState.progress = Math.min(1, Math.max(0, window.scrollY / scrollState.max));
    emitScroll();
  };

  ScrollTrigger.addEventListener('refresh', syncMax);
  window.addEventListener('resize', syncMax);
  syncMax();

  return lenisInstance;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function scrollToTarget(
  target: number | string | HTMLElement,
  opts: { duration?: number; immediate?: boolean } = {}
) {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { duration: 1.35, ...opts });
    return;
  }
  let top = 0;
  if (typeof target === 'number') {
    top = target;
  } else if (typeof target === 'string') {
    const el = document.querySelector(target);
    top = el ? (el as HTMLElement).offsetTop : 0;
  } else if (target) {
    top = target.offsetTop;
  }
  window.scrollTo({ top, behavior: opts.immediate ? 'auto' : 'smooth' });
}

export function applyTheme(theme: ThemeMode, persist = true) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.backgroundColor = THEME_COLORS[theme];
  const tags = document.querySelectorAll('meta[name="theme-color"]');
  tags.forEach((t) => t.setAttribute('content', THEME_COLORS[theme]));
  const cs = document.querySelector('meta[name="color-scheme"]');
  if (cs) cs.setAttribute('content', theme);
  if (persist) {
    try {
      localStorage.setItem('wildarion_theme', theme);
    } catch {
      /* ignore storage failure */
    }
  }
}

export function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('wildarion_theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* ignore */
  }
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

/**
 * Splits text inside an element into character spans for GSAP reveal animations
 * without needing external paid SplitText plugins.
 */
export function animateSplitHeading(el: HTMLElement | null) {
  if (!el || el.dataset.splitDone === '1') return;
  el.dataset.splitDone = '1';

  const original = el.textContent ?? '';
  const words = original.trim().split(/\s+/);
  el.innerHTML = '';

  const chars: HTMLElement[] = [];
  words.forEach((word, wIdx) => {
    const wordSpan = document.createElement('span');
    wordSpan.style.display = 'inline-block';
    wordSpan.style.overflow = 'hidden';
    wordSpan.style.verticalAlign = 'top';

    for (const ch of word) {
      const chSpan = document.createElement('span');
      chSpan.textContent = ch;
      chSpan.style.display = 'inline-block';
      wordSpan.appendChild(chSpan);
      chars.push(chSpan);
    }

    el.appendChild(wordSpan);
    if (wIdx < words.length - 1) {
      el.appendChild(document.createTextNode(' '));
    }
  });

  gsap.from(chars, {
    yPercent: 110,
    rotate: 6,
    duration: 0.95,
    stagger: 0.02,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 86%',
      once: true,
    },
  });
}
