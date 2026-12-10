import React, { useEffect, useImperativeHandle, useRef } from 'react';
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

export const HeroSection = React.forwardRef<HeroHandle>((_, ref) => {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trackARef = useRef<HTMLDivElement>(null);
  const trackBRef = useRef<HTMLDivElement>(null);
  const roleElsRef = useRef<(HTMLElement | null)[]>([]);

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
            y: 100,
            opacity: 0,
            duration: 1.2,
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
          },
          0.45
        ).from('.hero__scroll', { opacity: 0, duration: 0.6 }, 0.9);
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

    const logoImg = new Image();
    let logoLoaded = false;
    logoImg.onload = () => {
      logoLoaded = true;
    };
    logoImg.src = './assets/images/logo.png';

    const state = { progress: 0 };
    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };

    // Precompute icosahedron / geodesic vertices & edges for 3D architectural sculpture
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts: [number, number, number][] = [
      [-1, phi, 0],
      [1, phi, 0],
      [-1, -phi, 0],
      [1, -phi, 0],
      [0, -1, phi],
      [0, 1, phi],
      [0, -1, -phi],
      [0, 1, -phi],
      [phi, 0, -1],
      [phi, 0, 1],
      [-phi, 0, -1],
      [-phi, 0, 1],
    ];
    const verts = rawVerts.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len] as [number, number, number];
    });
    const edges: [number, number][] = [];
    for (let i = 0; i < verts.length; i++) {
      for (let j = i + 1; j < verts.length; j++) {
        const d = Math.hypot(
          verts[i][0] - verts[j][0],
          verts[i][1] - verts[j][1],
          verts[i][2] - verts[j][2]
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onPointerMove = (e: MouseEvent) => {
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
    };

    let animTime = 0;
    const renderCanvas = (_time: number, delta: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      animTime += Math.min(delta, 40) * 0.001;
      pointer.sx += (pointer.x - pointer.sx) * 0.07;
      pointer.sy += (pointer.y - pointer.sy) * 0.07;

      const styles = getComputedStyle(document.documentElement);
      const fg = styles.getPropertyValue('--fg').trim() || '#0d0d0d';
      const accent = styles.getPropertyValue('--accent').trim() || '#ff2d20';
      const bg = styles.getPropertyValue('--bg').trim() || '#f4f2ee';

      ctx.clearRect(0, 0, w, h);

      const cx = w / 2 + pointer.sx * 28;
      const cy = h * 0.53 + pointer.sy * 18;
      const baseR = Math.min(w, h) * (w < 860 ? 0.29 : 0.25);
      const scrollSpin = state.progress * Math.PI * 2;
      const scaleBoost = 1 + Math.sin(state.progress * Math.PI) * 0.14;
      const R = baseR * scaleBoost;

      const rotY = animTime * 0.38 + scrollSpin + pointer.sx * 0.6;
      const rotX = 0.42 + Math.sin(animTime * 0.3) * 0.12 + state.progress * 0.9 + pointer.sy * 0.4;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Outer precision orbital rings
      ctx.save();
      ctx.translate(cx, cy);

      ctx.strokeStyle = fg;
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(0, 0, R * 1.32, 0, Math.PI * 2);
      ctx.stroke();

      ctx.save();
      ctx.rotate(scrollSpin * 0.65 + animTime * 0.2);
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.85;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([28, 16, 8, 16]);
      ctx.beginPath();
      ctx.arc(0, 0, R * 1.18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Cardinal ticks
      for (let t = 0; t < 24; t++) {
        const a = (t / 24) * Math.PI * 2 - scrollSpin * 0.25;
        const rIn = t % 6 === 0 ? R * 1.26 : R * 1.3;
        const rOut = R * 1.36;
        ctx.strokeStyle = t % 6 === 0 ? accent : fg;
        ctx.globalAlpha = t % 6 === 0 ? 0.9 : 0.3;
        ctx.lineWidth = t % 6 === 0 ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * rIn, Math.sin(a) * rIn);
        ctx.lineTo(Math.cos(a) * rOut, Math.sin(a) * rOut);
        ctx.stroke();
      }
      ctx.restore();

      // Project 3D wireframe polyhedron
      const projected = verts.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;
        const depth = 3.2 / (3.2 - z2);
        return {
          x: cx + x1 * R * depth,
          y: cy + y2 * R * depth,
          z: z2,
          depth,
        };
      });

      // Draw wireframe edges
      edges.forEach(([a, b], idx) => {
        const pa = projected[a];
        const pb = projected[b];
        const avgZ = (pa.z + pb.z) / 2;
        const front = avgZ > 0;
        ctx.strokeStyle = idx % 5 === 0 ? accent : fg;
        ctx.globalAlpha = front ? 0.88 : 0.2;
        ctx.lineWidth = front ? 2.2 : 1;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      });

      // Draw vertex nodes
      projected.forEach((p, idx) => {
        ctx.fillStyle = idx % 3 === 0 ? accent : fg;
        ctx.globalAlpha = p.z > 0 ? 0.95 : 0.25;
        ctx.beginPath();
        ctx.arc(p.x, p.y, (p.z > 0 ? 4.5 : 2.5) * p.depth, 0, Math.PI * 2);
        ctx.fill();
      });

      // Center core disc + Wildarion emblem
      const coreR = R * 0.44;
      ctx.globalAlpha = 1;
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.stroke();

      if (logoLoaded) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, coreR - 6, 0, Math.PI * 2);
        ctx.clip();
        const imgSize = (coreR - 6) * 1.72;
        ctx.drawImage(logoImg, cx - imgSize / 2, cy - imgSize / 2, imgSize, imgSize);
        ctx.restore();
      }

      // Soft bottom feather fade matching reference
      const fadeH = h * 0.08;
      const grad = ctx.createLinearGradient(0, h - fadeH, 0, h);
      grad.addColorStop(0, 'rgba(0,0,0,1)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = grad;
      ctx.fillRect(0, h - fadeH - 2, w, fadeH + 2);
      ctx.globalCompositeOperation = 'source-over';
    };

    gsap.ticker.add(renderCanvas);
    window.addEventListener('resize', resize);
    if (!isTouchDevice()) {
      window.addEventListener('mousemove', onPointerMove);
    }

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
          tapeTweens.forEach((tw) => gsap.to(tw, { timeScale: 1 + boost, duration: 0.2, overwrite: true }));
          gsap.delayedCall(0.25, () =>
            tapeTweens.forEach((tw) => gsap.to(tw, { timeScale: 1, duration: 0.8 }))
          );
        },
      });

      const isMobile = window.matchMedia('(max-width: 860px)').matches;
      const scrollTl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: '+=320%',
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
        },
      });

      scrollTl
        .to(state, { progress: 1, duration: 1 }, 0)
        .to('.hero__bigname .l1', { xPercent: -18, duration: 1 }, 0)
        .to('.hero__bigname .l2', { xPercent: 18, duration: 1 }, 0)
        .to('.hero-tape-a', { yPercent: -260, rotate: -11, duration: 1 }, 0)
        .to('.hero-tape-b', { yPercent: 160, rotate: 9, duration: 1 }, 0);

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
    }, heroEl);

    return () => {
      gsap.ticker.remove(renderCanvas);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
      if (roleInterval) window.clearInterval(roleInterval);
      gsCtx.revert();
    };
  }, []);

  const repeatedA = [...HERO_TAPE_A, ...HERO_TAPE_A, ...HERO_TAPE_A, ...HERO_TAPE_A];
  const repeatedB = [...HERO_TAPE_B, ...HERO_TAPE_B, ...HERO_TAPE_B, ...HERO_TAPE_B];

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
