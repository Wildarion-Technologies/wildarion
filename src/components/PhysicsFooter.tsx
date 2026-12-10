import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Matter from 'matter-js';
import { CONTACT_INFO, SOCIAL_LINKS } from '../data/wildarion';
import { isTouchDevice, scrollToTarget } from '../utils/scroll';

interface PhysicsToken {
  text: string;
  icon?: string;
  cls: string;
  isDot?: boolean;
}

const makeLetters = (word: string, baseClass: string): PhysicsToken[] =>
  word.split('').map((ch, idx) => ({
    text: ch,
    cls: `phys__letter ${idx === 0 ? 'is-accent' : baseClass}`,
  }));

const TOKENS: PhysicsToken[] = [
  ...makeLetters('WILDARION', 'is-ink'),
  { text: 'QYNTEX', icon: 'fa-solid fa-building', cls: 'phys__pill is-accent-pill' },
  { text: 'CEPTRON', icon: 'fa-solid fa-eye', cls: 'phys__pill' },
  { text: 'FONSI OS', icon: 'fa-solid fa-brain', cls: 'phys__pill' },
  { text: 'PLATZZONR', icon: 'fa-brands fa-google-play', cls: 'phys__pill is-ink-pill' },
  { text: 'FAMSAFE', icon: 'fa-solid fa-shield-halved', cls: 'phys__pill' },
  { text: 'REACT', icon: 'fa-brands fa-react', cls: 'phys__pill' },
  { text: '', icon: 'fa-solid fa-star', cls: 'phys__dot', isDot: true },
  { text: '', icon: 'fa-solid fa-bolt', cls: 'phys__dot is-accent-dot', isDot: true },
];

export const PhysicsFooter: React.FC = () => {
  const boxRef = useRef<HTMLDivElement>(null);
  const elRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [grabbing, setGrabbing] = useState(false);
  const [touch, setTouch] = useState<boolean>(() => isTouchDevice());

  useEffect(() => {
    const syncTouch = () => setTouch(isTouchDevice());
    syncTouch();
    const coarseQuery = window.matchMedia('(hover: none) and (pointer: coarse)');
    coarseQuery.addEventListener?.('change', syncTouch);
    return () => coarseQuery.removeEventListener?.('change', syncTouch);
  }, []);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const { Engine, Bodies, Body, Composite, Mouse, MouseConstraint, Events } = Matter;
    const engine = Engine.create({
      gravity: { y: 1.1 },
      positionIterations: 10,
      velocityIterations: 8,
    });

    let walls: Matter.Body[] = [];
    const bodies: Array<{ body: Matter.Body; el: HTMLSpanElement; w: number; h: number }> = [];
    const timers: number[] = [];
    let dropped = false;

    let lastBoxH = box.clientHeight;
    const buildWalls = () => {
      const w = box.clientWidth;
      const h = box.clientHeight;
      if (walls.length) Composite.remove(engine.world, walls);
      walls = [
        Bodies.rectangle(w / 2, h + 200, w * 3, 400, { isStatic: true }),
        Bodies.rectangle(-200, h / 2 - 600, 400, h * 4, { isStatic: true }),
        Bodies.rectangle(w + 200, h / 2 - 600, 400, h * 4, { isStatic: true }),
        Bodies.rectangle(w / 2, -1800, w * 3, 400, { isStatic: true }),
      ];
      Composite.add(engine.world, walls);

      bodies.forEach((item) => {
        item.w = item.el.offsetWidth || item.w;
        item.h = item.el.offsetHeight || item.h;
        const padX = Math.min(item.w / 2 + 8, w / 2);
        const padY = Math.min(item.h / 2 + 8, h / 2);
        const clampedX = Math.max(padX, Math.min(w - padX, item.body.position.x));
        const clampedY = Math.min(h - padY, item.body.position.y);
        if (clampedX !== item.body.position.x || clampedY !== item.body.position.y) {
          Body.setPosition(item.body, { x: clampedX, y: clampedY });
          Body.setVelocity(item.body, { x: 0, y: 0 });
        }
      });

      if (h !== lastBoxH) {
        lastBoxH = h;
        ScrollTrigger.refresh();
      }
    };

    const spawnPoint = (w: number, h: number) => {
      const boxW = box.clientWidth;
      const margin = Math.min(w / 2 + 12, boxW / 2);
      return {
        x: margin + Math.random() * Math.max(0, boxW - margin * 2),
        y: -h / 2 - 30 - Math.random() * 60,
      };
    };

    buildWalls();

    const shakeAll = () => {
      bodies.forEach(({ body }) => {
        Body.applyForce(body, body.position, {
          x: (Math.random() - 0.5) * 0.08 * body.mass,
          y: -0.12 * body.mass,
        });
      });
    };

    if (touch) {
      box.addEventListener('click', shakeAll);
    } else {
      const mouse = Mouse.create(box);
      // Allow vertical wheel scrolling over the physics playground
      const mAny = mouse as unknown as {
        element: HTMLElement;
        mousewheel: EventListener;
      };
      mAny.element.removeEventListener('wheel', mAny.mousewheel);
      mAny.element.removeEventListener('mousewheel', mAny.mousewheel);
      mAny.element.removeEventListener('DOMMouseScroll', mAny.mousewheel);

      const mc = MouseConstraint.create(engine, {
        mouse,
        constraint: { stiffness: 0.2, render: { visible: false } },
      });
      Composite.add(engine.world, mc);
      Events.on(mc, 'startdrag', () => setGrabbing(true));
      Events.on(mc, 'enddrag', () => setGrabbing(false));
    }

    const startDrop = () => {
      if (dropped) return;
      dropped = true;

      const order = TOKENS.map((_, i) => i).sort(() => Math.random() - 0.5);
      order.forEach((tokenIdx, step) => {
        const timer = window.setTimeout(() => {
          const el = elRefs.current[tokenIdx];
          if (!el || !boxRef.current) return;
          const w = el.offsetWidth;
          const h = el.offsetHeight;
          const isCircle = el.classList.contains('phys__dot');
          const pos = spawnPoint(w, h);

          const body = isCircle
            ? Bodies.circle(pos.x, pos.y, w / 2, {
                restitution: 0.6,
                friction: 0.2,
                density: 0.002,
              })
            : Bodies.rectangle(pos.x, pos.y, w, h, {
                chamfer: { radius: Math.min(w, h) * 0.18 },
                restitution: 0.25,
                friction: 0.35,
                density: 0.0018,
              });

          Body.setAngle(body, (Math.random() - 0.5) * 0.8);
          Composite.add(engine.world, body);
          bodies.push({ body, el, w, h });
          el.style.transform = `translate(${pos.x - w / 2}px, ${pos.y - h / 2}px)`;
          gsap.to(el, { opacity: 1, duration: 0.2 });
        }, step * 80);
        timers.push(timer);
      });
    };

    const trigger = ScrollTrigger.create({
      trigger: box,
      start: 'top 78%',
      once: true,
      onEnter: startDrop,
    });

    const tick = (_time: number, delta: number) => {
      if (!dropped || !boxRef.current) return;
      Engine.update(engine, Math.min(delta, 32));
      const bw = boxRef.current.clientWidth;
      const bh = boxRef.current.clientHeight;

      bodies.forEach(({ body, el, w, h }) => {
        if (
          body.position.y > bh + 300 ||
          body.position.x < -300 ||
          body.position.x > bw + 300 ||
          body.position.y < -1500
        ) {
          const pos = spawnPoint(w, h);
          Body.setPosition(body, pos);
          Body.setVelocity(body, { x: 0, y: 0 });
          Body.setAngularVelocity(body, 0);
        }
        el.style.transform = `translate(${(body.position.x - w / 2).toFixed(1)}px, ${(
          body.position.y -
          h / 2
        ).toFixed(1)}px) rotate(${body.angle.toFixed(3)}rad)`;
      });
    };

    gsap.ticker.add(tick);
    window.addEventListener('resize', buildWalls);
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => buildWalls())
        : null;
    ro?.observe(box);

    return () => {
      ro?.disconnect();
      gsap.ticker.remove(tick);
      timers.forEach((t) => window.clearTimeout(t));
      trigger.kill();
      window.removeEventListener('resize', buildWalls);
      if (touch) box.removeEventListener('click', shakeAll);
      elRefs.current.forEach((el) => {
        if (!el) return;
        el.style.opacity = '';
        el.style.transform = '';
      });
      Composite.clear(engine.world, false);
      Engine.clear(engine);
    };
  }, [touch]);

  return (
    <footer className="footer">
      <div className={`phys ${grabbing ? 'is-grab' : ''}`} ref={boxRef}>
        <p className="phys__hint">
          <i className="fa-solid fa-hand-pointer" aria-hidden="true" />{' '}
          {touch ? 'Tap to shake' : 'Grab & throw the letters'}
        </p>

        {TOKENS.map((token, idx) => (
          <span
            key={idx}
            ref={(el) => {
              elRefs.current[idx] = el;
            }}
            className={`phys__el ${token.cls}`}
          >
            {token.icon && <i className={token.icon} aria-hidden="true" />}
            {token.text}
          </span>
        ))}
      </div>

      <div className="footer__row">
        <span>
          © {new Date().getFullYear()} Wildarion Technologies · Owned by{' '}
          <strong>{CONTACT_INFO.parentCompany}</strong> ({CONTACT_INFO.udyamNumber})
        </span>

        <div className="footer__msme">
          <img
            src={CONTACT_INFO.msmeImage}
            alt="MSME Registered — Government of India"
            loading="lazy"
          />
          <span>MSME Registered · Govt. of India</span>
        </div>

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

        <a
          href="#top"
          className="totop"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget(0);
          }}
        >
          Back to top <i className="fa-solid fa-arrow-up" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
};
