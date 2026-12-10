import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CONTACT_INFO,
  HERO_ROLES,
  HERO_TAPE_A,
  HERO_TAPE_B,
  SOCIAL_LINKS,
} from '../data/wildarion';
import { isTouchDevice } from '../utils/scroll';

export interface HeroHandle {
  playIntro: () => gsap.core.Timeline;
}

const HERO_TEAM_FRAMES = [
  { name: 'M Kaushal Maran', role: 'Founder & HR', src: './assets/images/hero-team/01-kaushal.png' },
  { name: 'M Sarvesh Maran', role: 'Co-Founder · AI & CV', src: './assets/images/hero-team/02-sarvesh.png' },
  { name: 'Sivakumar.V.', role: 'Co-Founder & CTO', src: './assets/images/hero-team/03-sivakumar.png' },
  { name: 'Vishal Rao M', role: 'Senior iOS Developer', src: './assets/images/hero-team/04-vishal.png' },
  { name: 'Suriya Priyan J.', role: 'Full-Stack Web Engineer', src: './assets/images/hero-team/05-suriya.png' },
  { name: 'Sanjay Ram. CK', role: 'Frontend Systems', src: './assets/images/hero-team/06-sanjay.png' },
  // Hidden from hero carousel until custom illustrated hoodie portraits are ready:
  // { name: 'Kavusik', role: 'UI/UX & Strategy', src: './assets/images/hero-team/07-kavusik.png' },
  // { name: 'Sivvasubramaniyan', role: 'Motion & Creative Tech', src: './assets/images/hero-team/08-sivva.png' },
  { name: 'Sivamoorthy', role: 'Backend & APIs', src: './assets/images/hero-team/09-sivamoorthy.png' },
  { name: 'Shyam Ganesh S', role: 'Senior Network Engineer', src: './assets/images/hero-team/10-shyam.png' },
];

export const HeroSection = React.forwardRef<HeroHandle>((_, ref) => {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trackARef = useRef<HTMLDivElement>(null);
  const trackBRef = useRef<HTMLDivElement>(null);
  const roleElsRef = useRef<(HTMLElement | null)[]>([]);
  const [activeMemberIdx, setActiveMemberIdx] = useState(0);

  useImperativeHandle(ref, () => ({
    playIntro: () => {
      const tl = gsap
        .timeline()
        .from('.hero__bigname .line', {
          yPercent: 110,
          opacity: 0,
          duration: 1.15,
          stagger: 0.1,
          ease: 'expo.out',
        })
        .from(
          '.hero__canvas',
          {
            y: 120,
            opacity: 0,
            duration: 1.25,
            ease: 'expo.out',
          },
          0.1
        )
        .from(
          '.hero .tape',
          {
            scaleX: 0,
            duration: 1.05,
            ease: 'expo.out',
            stagger: 0.1,
          },
          0.25
        );

      if (!window.matchMedia('(max-width: 860px)').matches) {
        tl.from(
          '.hero__meta--left > *, .hero__meta--right > *',
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.45
        ).from('.hero__scroll', { opacity: 0, duration: 0.6, clearProps: 'opacity' }, 0.9);
      }
      return tl;
    },
  }));

  useEffect(() => {
    const heroEl = heroRef.current;
    const canvas = canvasRef.current;
    if (!heroEl || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Preload all 9 transparent illustrated team member portraits
    const loadedImgs: HTMLImageElement[] = HERO_TEAM_FRAMES.map((frame) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = frame.src;
      return img;
    });

    const state = { progress: 0 };
    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    let lastShownIdx = -1;

    const metaLeftEl = heroEl.querySelector('.hero__meta--left') as HTMLElement | null;
    let cachedMetaLeftH = 150;

    const updateMetaLeftHeight = () => {
      if (metaLeftEl && metaLeftEl.offsetHeight > 0) {
        cachedMetaLeftH = metaLeftEl.offsetHeight;
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      updateMetaLeftHeight();
    };
    resize();

    let fontsCancelled = false;
    document.fonts?.ready.then(() => {
      if (!fontsCancelled) updateMetaLeftHeight();
    });

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => resize())
        : null;
    ro?.observe(heroEl);
    if (metaLeftEl) ro?.observe(metaLeftEl);

    const onPointerMove = (e: MouseEvent) => {
      if (isTouchDevice()) return;
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
    };

    const drawPortrait = (
      img: HTMLImageElement,
      w: number,
      baseTargetH: number,
      alpha: number,
      offsetX: number,
      scaleMul: number,
      tiltRad: number,
      bottomY: number
    ) => {
      if (!img.complete || !img.naturalWidth || alpha <= 0.01) return;
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const targetH = baseTargetH * scaleMul;
      const targetW = targetH * imgAspect;
      const cx = w / 2 + offsetX + pointer.sx * 24;
      const cy = bottomY - targetH / 2 + pointer.sy * 12;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(cx, cy);
      ctx.rotate(tiltRad);
      ctx.drawImage(img, -targetW / 2, -targetH / 2, targetW, targetH);
      ctx.restore();
    };

    let idleTime = 0;
    const renderFrame = (_time: number, delta: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      idleTime += Math.min(delta, 40) * 0.001;
      pointer.sx += (pointer.x - pointer.sx) * 0.08;
      pointer.sy += (pointer.y - pointer.sy) * 0.08;

      ctx.clearRect(0, 0, w, h);

      const count = HERO_TEAM_FRAMES.length;
      const scaled = Math.max(0, Math.min(count - 1, state.progress * (count - 1)));
      const idxA = Math.floor(scaled);
      const idxB = Math.min(count - 1, idxA + 1);
      const frac = scaled - idxA;

      const displayIdx = frac > 0.5 ? idxB : idxA;
      if (displayIdx !== lastShownIdx) {
        lastShownIdx = displayIdx;
        setActiveMemberIdx(displayIdx);
      }

      const isMobile = w <= 860;
      const baseTargetH = isMobile ? Math.min(h * 0.58, w * 1.12) : Math.min(h * 0.84, w * 0.72);
      let bottomY = h + 8;
      if (isMobile) {
        const cardTop = h - 14 - cachedMetaLeftH;
        const targetBottomForCard = Math.min(
          bottomY,
          Math.max(baseTargetH + 108, cardTop + 26)
        );
        const rawReveal = Math.max(0, Math.min(1, (state.progress - 0.8) / 0.16));
        const cardReveal = rawReveal * rawReveal * (3 - 2 * rawReveal);
        bottomY = bottomY - (bottomY - targetBottomForCard) * cardReveal;
      }

      const sway = Math.sin(idleTime * 1.4) * 0.014 + pointer.sx * 0.04;
      const breatheScale = 1 + Math.sin(idleTime * 1.1) * 0.012;

      if (frac < 0.02 || idxA === idxB) {
        drawPortrait(loadedImgs[idxA], w, baseTargetH, 1, 0, breatheScale, sway, bottomY);
      } else {
        // Smooth kinetic turn-and-slide transition between consecutive team members
        const easeFrac = frac * frac * (3 - 2 * frac);
        const shift = w * 0.14;
        drawPortrait(
          loadedImgs[idxA],
          w,
          baseTargetH,
          1 - easeFrac,
          -easeFrac * shift,
          breatheScale * (1 - easeFrac * 0.06),
          sway - easeFrac * 0.06,
          bottomY
        );
        drawPortrait(
          loadedImgs[idxB],
          w,
          baseTargetH,
          easeFrac,
          (1 - easeFrac) * shift,
          breatheScale * (0.94 + easeFrac * 0.06),
          sway + (1 - easeFrac) * 0.06,
          bottomY
        );
      }

      // Soft bottom feather fade matching reference canvas
      const fadeBottom = Math.min(h, bottomY);
      const fadeH = isMobile ? Math.max(36, baseTargetH * 0.14) : h * 0.06;
      const fadeTop = Math.max(0, fadeBottom - fadeH);
      const grad = ctx.createLinearGradient(0, fadeTop, 0, fadeBottom);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(1, 'rgba(0,0,0,1)');
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = grad;
      ctx.fillRect(0, fadeTop, w, h - fadeTop);
      ctx.globalCompositeOperation = 'source-over';
    };

    gsap.ticker.add(renderFrame);
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onPointerMove);

    // Role rotator
    const roleEls = roleElsRef.current.filter(Boolean) as HTMLElement[];
    let roleIdx = 0;
    let roleInterval: number | undefined;
    if (roleEls.length) {
      gsap.set(roleEls, { yPercent: 110 });
      gsap.set(roleEls[0], { yPercent: 0 });
      roleInterval = window.setInterval(() => {
        const cur = roleEls[roleIdx];
        roleIdx = (roleIdx + 1) % roleEls.length;
        gsap.to(cur, { yPercent: -110, duration: 0.6, ease: 'power3.inOut' });
        gsap.fromTo(
          roleEls[roleIdx],
          { yPercent: 110 },
          { yPercent: 0, duration: 0.6, ease: 'power3.inOut' }
        );
      }, 1900);
    }

    // GSAP ScrollTrigger choreography + tape velocity boost
    const tapeTweens: gsap.core.Tween[] = [];
    const gsCtx = gsap.context(() => {
      gsap.set('.hero__over .ow > span', { yPercent: 140 });

      [trackARef.current, trackBRef.current].forEach((track, idx) => {
        if (!track) return;
        const dir = idx === 1 ? 1 : -1;
        gsap.set(track, { xPercent: dir === 1 ? -50 : 0 });
        tapeTweens.push(
          gsap.to(track, {
            xPercent: dir === 1 ? 0 : -50,
            duration: 38,
            ease: 'none',
            repeat: -1,
          })
        );
      });

      ScrollTrigger.create({
        onUpdate: (self) => {
          const boost = Math.min(Math.abs(self.getVelocity()) / 300, 6);
          tapeTweens.forEach((tw) =>
            gsap.to(tw, { timeScale: 1 + boost, duration: 0.2, overwrite: true })
          );
          gsap.delayedCall(0.25, () =>
            tapeTweens.forEach((tw) => gsap.to(tw, { timeScale: 1, duration: 0.8 }))
          );
        },
      });
    }, heroEl);

    const mm = gsap.matchMedia();
    mm.add(
      {
        isMobile: '(max-width: 860px)',
        isDesktop: '(min-width: 861px)',
      },
      (context) => {
        const isMobile = !!context.conditions?.isMobile;
        state.progress = 0;

        const scrollTl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            end: '+=320%',
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        scrollTl
          .to(state, { progress: 1, duration: 1 }, 0)
          .to('.hero__bigname .l1', { xPercent: -18, duration: 1 }, 0)
          .to('.hero__bigname .l2', { xPercent: 18, duration: 1 }, 0)
          .to('.hero-tape-a', { yPercent: -240, rotate: -11, duration: 1 }, 0)
          .to('.hero-tape-b', { yPercent: 150, rotate: 9, duration: 1 }, 0);

        if (isMobile) {
          gsap.set('.hero__meta--left', { autoAlpha: 0, y: 60 });
          scrollTl.to(
            '.hero__meta--left',
            { autoAlpha: 1, y: 0, duration: 0.1, ease: 'power2.out' },
            0.86
          );
        } else {
          scrollTl.to('.hero__meta, .hero__scroll', { opacity: 0, y: -40, duration: 0.12 }, 0.02);
        }

        scrollTl
          .fromTo(
            '.hero__over .ow > span',
            { yPercent: 140 },
            { yPercent: 0, duration: 0.14, stagger: 0.07, ease: 'power2.out' },
            0.3
          )
          .to(
            '.hero__over .ow > span',
            { yPercent: -140, duration: 0.12, stagger: 0.05, ease: 'power2.in' },
            0.7
          )
          .to('.hero__bigname', { scale: 1.15, opacity: 0.08, duration: 0.2 }, 0.8);
      },
      heroEl
    );

    return () => {
      fontsCancelled = true;
      ro?.disconnect();
      gsap.ticker.remove(renderFrame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
      if (roleInterval) window.clearInterval(roleInterval);
      mm.revert();
      gsCtx.revert();
    };
  }, []);

  const repeatedA = [...HERO_TAPE_A, ...HERO_TAPE_A, ...HERO_TAPE_A, ...HERO_TAPE_A];
  const repeatedB = [...HERO_TAPE_B, ...HERO_TAPE_B, ...HERO_TAPE_B, ...HERO_TAPE_B];
  const activeMember = HERO_TEAM_FRAMES[activeMemberIdx];

  return (
    <section id="top" className="hero" ref={heroRef}>
      <div className="hero__stage">
        <div className="hero__bigname" aria-hidden="true">
          <span className="line l1">WILDARION</span>
          <span className="line l2">TECH</span>
        </div>

        <div className="tape tape--accent hero-tape-a" aria-hidden="true">
          <div className="tape__track" ref={trackARef}>
            {repeatedA.map((item, i) => (
              <span key={`a-${i}`}>
                {item} <i className="fa-solid fa-star" />
              </span>
            ))}
          </div>
        </div>

        <div className="tape tape--ink hero-tape-b" aria-hidden="true">
          <div className="tape__track" ref={trackBRef}>
            {repeatedB.map((item, i) => (
              <span key={`b-${i}`}>
                {item} <i className="fa-solid fa-asterisk" />
              </span>
            ))}
          </div>
        </div>

        <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />

        <div className="hero__over" aria-hidden="true">
          <span className="ow w1">
            <span>BUILD.</span>
          </span>
          <span className="ow w2">
            <span>INTELLIGENCE.</span>
          </span>
          <span className="ow w3">
            <span>SCALE.</span>
          </span>
        </div>

        <div className="hero__crew-pill" aria-live="polite">
          <span className="hero__crew-num">
            {String(activeMemberIdx + 1).padStart(2, '0')} / {String(HERO_TEAM_FRAMES.length).padStart(2, '0')}
          </span>
          <strong>{activeMember.name}</strong>
          <span>· {activeMember.role}</span>
        </div>

        <div className="hero__meta hero__meta--left">
          <p className="eyebrow">
            <i className="fa-solid fa-circle pulse" aria-hidden="true" />
            {CONTACT_INFO.parentCompany} · {CONTACT_INFO.udyamNumber}
          </p>
          <h1 className="hero__title">
            AI, Software &amp;
            <br />
            Digital Studio
          </h1>
          <p className="hero__roles">
            We engineer{' '}
            <span className="roles">
              {HERO_ROLES.map((role, idx) => (
                <b
                  key={role}
                  ref={(el) => {
                    roleElsRef.current[idx] = el;
                  }}
                >
                  {role}
                </b>
              ))}
            </span>
          </p>
        </div>

        <div className="hero__meta hero__meta--right">
          <p>
            <i className="fa-solid fa-location-dot" aria-hidden="true" /> Vellore, Tamil Nadu, India
          </p>
          <div className="socials">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target={s.url.startsWith('mailto:') ? undefined : '_blank'}
                rel={s.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={s.label}
              >
                <i className={s.icon} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="hero__scroll" aria-hidden="true">
          <span>Scroll</span>
          <i className="fa-solid fa-arrow-down-long" />
        </div>
      </div>
    </section>
  );
});
