import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS, WildarionProject } from '../data/wildarion';
import { isTouchDevice } from '../utils/scroll';

type FilterKey = 'all' | 'ai' | 'web' | 'brand' | 'cloud' | 'portfolio';

const FILTERS: Array<{ key: FilterKey; label: string; icon: string }> = [
  { key: 'all', label: 'All', icon: 'fa-solid fa-border-all' },
  { key: 'ai', label: 'AI & Vision', icon: 'fa-solid fa-brain' },
  { key: 'web', label: 'Web & Mobile', icon: 'fa-solid fa-globe' },
  { key: 'brand', label: 'Brand & 3D', icon: 'fa-solid fa-palette' },
  { key: 'cloud', label: 'Cloud & Apps', icon: 'fa-solid fa-server' },
  { key: 'portfolio', label: 'Portfolios', icon: 'fa-solid fa-id-badge' },
];

const DISCIPLINE_ICON: Record<WildarionProject['discipline'], string> = {
  ai: 'fa-solid fa-brain',
  web: 'fa-solid fa-globe',
  brand: 'fa-solid fa-palette',
  cloud: 'fa-solid fa-server',
  portfolio: 'fa-solid fa-id-badge',
};

function seededRandom(seed: number) {
  let s = seed || 1;
  return () => {
    s = (s * 16807) % 0x7fffffff;
    return (s - 1) / 0x7ffffffe;
  };
}

interface WorkGallery3DProps {
  onSelectProject: (
    project: WildarionProject,
    list: WildarionProject[],
    origin: { x: number; y: number }
  ) => void;
}

export const WorkGallery3D: React.FC<WorkGallery3DProps> = ({ onSelectProject }) => {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const [filter, setFilter] = useState<FilterKey>('all');
  const [hoveredTitle, setHoveredTitle] = useState('');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(
    () => PROJECTS.filter((p) => filter === 'all' || p.discipline === filter),
    [filter]
  );

  const slots = useMemo(() => {
    const list: WildarionProject[] = [];
    let i = 0;
    while (list.length < Math.max(16, filteredProjects.length)) {
      list.push(filteredProjects[i % filteredProjects.length]);
      i++;
    }
    const rng = seededRandom(filteredProjects.length * 97 + filter.length * 13 + 7);
    return list.map((project, idx) => {
      const side = idx % 2 ? 1 : -1;
      return {
        key: `${filter}-${idx}`,
        project,
        idx,
        side,
        ax: 0.2 + rng() * 0.28,
        ay: (rng() - 0.5) * 0.72,
        ry: -side * (6 + rng() * 14),
        ph: rng() * Math.PI * 2,
        sp: 0.6 + rng() * 0.6,
      };
    });
  }, [filteredProjects, filter]);

  const flowRef = useRef(0);
  const slotsLengthRef = useRef(slots.length);
  slotsLengthRef.current = slots.length;

  const getInitialFlow = (count: number) => {
    const stage = stageRef.current;
    const small = stage ? stage.clientWidth < 760 : false;
    const spacing = small ? 300 : 420;
    const front = small ? 220 : 320;
    const back = small ? 2000 : 2800;
    return count * spacing + back + front - front - (small ? 500 : 650);
  };

  // Keep the ScrollTrigger pin stable across filter changes so #work never overlaps #verify
  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    let prevProgress = 0;
    const gsCtx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * 2.4)}`,
        pin: stage,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onEnter: () => {
          flowRef.current = getInitialFlow(slotsLengthRef.current);
        },
        onUpdate: (self) => {
          const dp = self.progress - prevProgress;
          prevProgress = self.progress;
          flowRef.current += dp * 8600;
        },
      });

      gsap.from('.work__ui', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: root,
          start: 'top 65%',
          once: true,
        },
      });
    }, root);

    return () => {
      gsCtx.revert();
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const world = worldRef.current;
    if (!root || !stage || !world) return;

    flowRef.current = getInitialFlow(slots.length);
    let isVisible = false;
    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };

    const onMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
    };

    const tick = (time: number, delta: number) => {
      if (!isVisible || !stageRef.current || !worldRef.current) return;
      const w = stageRef.current.clientWidth;
      const h = stageRef.current.clientHeight;
      const small = w < 760;
      const count = slots.length;
      const spacing = small ? 300 : 420;
      const front = small ? 220 : 320;
      const back = small ? 2000 : 2800;
      const span = count * spacing + back + front;

      flowRef.current += (delta / 16.67) * 1.5;
      pointer.sx += (pointer.x - pointer.sx) * 0.06;
      pointer.sy += (pointer.y - pointer.sy) * 0.06;

      worldRef.current.style.transform = `translate3d(${(-pointer.sx * 60).toFixed(1)}px, ${(
        -pointer.sy * 40
      ).toFixed(1)}px, 0) rotateX(${(pointer.sy * -8).toFixed(2)}deg) rotateY(${(
        pointer.sx * 12
      ).toFixed(2)}deg)`;

      slots.forEach((slot, idx) => {
        const el = itemRefs.current[idx];
        if (!el) return;
        let z = ((-slot.idx * spacing + flowRef.current) % span + span) % span;
        z = z - span + front;

        const fadeIn = Math.min(1, Math.max(0, (z + back) / 900));
        const fadeOut = Math.min(1, Math.max(0, (front - z) / (front * 0.9)));
        const opacity = Math.min(fadeIn, fadeOut);

        const x =
          slot.side * slot.ax * w * (small ? 1.15 : 1) +
          Math.sin(time * 0.6 * slot.sp + slot.ph) * 22;
        const y = slot.ay * h + Math.cos(time * 0.5 * slot.sp + slot.ph) * 26;
        const rz = Math.sin(time * 0.4 + slot.ph) * 3;

        el.style.opacity = opacity.toFixed(3);
        el.style.pointerEvents = opacity > 0.2 ? 'auto' : 'none';
        el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1
        )}px, ${z.toFixed(1)}px) rotateY(${slot.ry.toFixed(1)}deg) rotateZ(${rz.toFixed(2)}deg)`;
        el.style.zIndex = String(Math.round(z + span));
      });
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { rootMargin: '200px' }
    );
    io.observe(root);

    gsap.ticker.add(tick);
    if (!isTouchDevice()) {
      window.addEventListener('mousemove', onMouseMove);
    }

    return () => {
      io.disconnect();
      gsap.ticker.remove(tick);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [slots]);

  const handleFilterChange = async (next: FilterKey) => {
    if (next === filter) return;
    const activeEls = itemRefs.current.filter(Boolean);
    if (activeEls.length) {
      await gsap.to(activeEls, {
        scale: 0.6,
        opacity: 0,
        duration: 0.22,
        stagger: 0.01,
      });
    }
    itemRefs.current = [];
    setFilter(next);
    requestAnimationFrame(() => {
      if (worldRef.current) {
        gsap.fromTo(worldRef.current, { scale: 0.85 }, { scale: 1, duration: 0.75, ease: 'expo.out' });
      }
    });
  };

  return (
    <section className="work" id="work" ref={rootRef}>
      <div className="work__stage" ref={stageRef}>
        <div className="work__title" aria-hidden="true">
          <p className="label">
            <i className="fa-solid fa-layer-group" /> 04 · Selected Work · {filteredProjects.length}{' '}
            projects
          </p>
          <h2 key={hoveredTitle || 'default'} className={`work__h ${hoveredTitle ? 'is-project' : ''}`}>
            {hoveredTitle ? (
              hoveredTitle
            ) : (
              <>
                Work that <span className="accent">ships.</span>
              </>
            )}
          </h2>
        </div>

        <div className="g3d" ref={worldRef}>
          {slots.map((slot, idx) => {
            const p = slot.project;
            const imgBroken = !p.image || brokenImages[p.image];
            return (
              <a
                key={slot.key}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className="g3d__item"
                href={p.url || p.playStoreUrl || '#work'}
                data-cursor="Open"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectProject(p, filteredProjects, { x: e.clientX, y: e.clientY });
                }}
                onMouseEnter={() => setHoveredTitle(p.name)}
                onMouseLeave={() => setHoveredTitle('')}
              >
                <div className="g3d__card">
                  <div className="g3d__img">
                    {imgBroken ? (
                      <div className="g3d__type">{p.name}</div>
                    ) : (
                      <img
                        src={p.image}
                        alt={p.name}
                        loading="lazy"
                        draggable={false}
                        onError={() =>
                          p.image && setBrokenImages((prev) => ({ ...prev, [p.image!]: true }))
                        }
                      />
                    )}
                    {p.isFeatured && (
                      <span className="g3d__badge">
                        <i className="fa-solid fa-star" aria-hidden="true" /> Featured
                      </span>
                    )}
                  </div>
                  <div className="g3d__meta">
                    <span>{p.name}</span>
                    <i className={DISCIPLINE_ICON[p.discipline]} aria-hidden="true" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <div className="work__ui">
          <div className="work__filters" role="group" aria-label="Filter projects by discipline">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`chip ${filter === f.key ? 'is-active' : ''}`}
                onClick={() => handleFilterChange(f.key)}
              >
                <i className={f.icon} aria-hidden="true" /> {f.label}
              </button>
            ))}
          </div>
          <p className="work__hint">
            <i className="fa-solid fa-computer-mouse" aria-hidden="true" />
            Scroll to fly through · move the mouse · click any project
          </p>
        </div>
      </div>
    </section>
  );
};
