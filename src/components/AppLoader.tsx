import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface AppLoaderProps {
  ready: boolean;
  onRevealStart?: () => void;
  onComplete: () => void;
}

export const AppLoader: React.FC<AppLoaderProps> = ({ ready, onRevealStart, onComplete }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const [fill, setFill] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const progressObj = useRef({ val: 0 });
  const leavingRef = useRef(false);
  const onRevealStartRef = useRef(onRevealStart);
  onRevealStartRef.current = onRevealStart;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.loader__text span', {
        yPercent: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'expo.out',
      });
      gsap.from('.loader__pct', {
        opacity: 0,
        y: 10,
        duration: 0.7,
        delay: 0.25,
        ease: 'power3.out',
      });

      gsap.to(progressObj.current, {
        val: 84,
        duration: 1.1,
        ease: 'power2.out',
        onUpdate: () => {
          const v = progressObj.current.val;
          setPct(Math.round(v));
          setFill(v / 100);
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!ready || leavingRef.current) return;

    const timer = window.setTimeout(() => {
      if (leavingRef.current) return;
      leavingRef.current = true;
      gsap.killTweensOf(progressObj.current);

      const tl = gsap.timeline({
        onComplete: () => {
          setDismissed(true);
          onCompleteRef.current();
        },
      });

      tl.to(progressObj.current, {
        val: 100,
        duration: 0.35,
        ease: 'power2.out',
        onUpdate: () => {
          const v = progressObj.current.val;
          setPct(Math.round(v));
          setFill(v / 100);
        },
      })
        .to(
          innerRef.current,
          {
            yPercent: -10,
            opacity: 0,
            duration: 0.45,
            ease: 'power3.in',
          },
          '+=0.08'
        )
        .set(rootRef.current, { backgroundColor: 'transparent' }, '-=0.12')
        .add(() => {
          onRevealStartRef.current?.();
        }, '<')
        .to(
          '.loader__col',
          {
            yPercent: -101,
            duration: 0.8,
            stagger: 0.07,
            ease: 'expo.inOut',
          },
          '<'
        );
    }, 320);

    return () => window.clearTimeout(timer);
  }, [ready]);

  if (dismissed) return null;

  const yOffset = `${-(1 - fill) * 100 - 6 * (1 - fill)}%`;

  return (
    <div
      ref={rootRef}
      className="loader"
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Loading Wildarion Technologies"
    >
      <div className="loader__cols" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="loader__col" />
        ))}
      </div>

      <div ref={innerRef} className="loader__inner">
        <div className="loader__name" aria-hidden="true">
          <div className="loader__text loader__text--outline">
            <span>WILDARION</span>
            <span>TECH</span>
          </div>
          <div
            className="loader__text loader__text--water"
            style={{ backgroundPositionY: `${yOffset}, ${yOffset}` }}
          >
            <span>WILDARION</span>
            <span>TECH</span>
          </div>
        </div>
        <p className="loader__pct">
          <span>{pct}</span>%
        </p>
      </div>
    </div>
  );
};
