import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { WildarionProject } from '../data/wildarion';
import { getLenis } from '../utils/scroll';

interface ProjectModalProps {
  project: WildarionProject | null;
  list: WildarionProject[];
  origin: { x: number; y: number };
  onClose: () => void;
  onNavigate: (project: WildarionProject) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  list,
  origin,
  onClose,
  onNavigate,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const floodRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);
  const [imgBroken, setImgBroken] = useState(false);

  const isOpen = !!project;
  const activeIdx = project ? Math.max(0, list.findIndex((p) => p.id === project.id)) : 0;

  useEffect(() => {
    setImgBroken(false);
  }, [project?.id]);

  const pulseRipple = (target: HTMLElement | null, scale = 120, duration = 1.2) => {
    if (!target || !dispRef.current) return;
    const obj = { s: scale };
    gsap.set(target, { filter: 'url(#pm-water)' });
    gsap.to(obj, {
      s: 0,
      duration,
      ease: 'expo.out',
      onUpdate: () => {
        dispRef.current?.setAttribute('scale', obj.s.toFixed(1));
      },
      onComplete: () => {
        gsap.set(target, { clearProps: 'filter' });
      },
    });
  };

  useEffect(() => {
    if (!isOpen) return;

    document.documentElement.classList.add('pm-open');
    getLenis()?.stop();

    const ox = origin.x || window.innerWidth / 2;
    const oy = origin.y || window.innerHeight / 2;
    const maxRadius = Math.hypot(
      Math.max(ox, window.innerWidth - ox),
      Math.max(oy, window.innerHeight - oy)
    );

    ringRefs.current.forEach((ring, i) => {
      if (!ring) return;
      gsap.set(ring, { left: ox, top: oy, scale: 0.2, opacity: 0.9 });
      gsap.to(ring, {
        scale: (maxRadius / 60) * 1.15,
        opacity: 0,
        duration: 0.95,
        delay: i * 0.08,
        ease: 'expo.out',
      });
    });

    if (floodRef.current) {
      gsap.fromTo(
        floodRef.current,
        { clipPath: `circle(0px at ${ox}px ${oy}px)` },
        {
          clipPath: `circle(${Math.ceil(maxRadius)}px at ${ox}px ${oy}px)`,
          duration: 0.7,
          ease: 'expo.inOut',
        }
      );
    }

    if (panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, scale: 0.92, y: 24 },
        { opacity: 1, scale: 1, y: 0, duration: 0.6, delay: 0.14, ease: 'expo.out' }
      );
    }

    pulseRipple(stageRef.current, 110, 1.1);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && list.length > 1) {
        onNavigate(list[(activeIdx + 1) % list.length]);
      }
      if (e.key === 'ArrowLeft' && list.length > 1) {
        onNavigate(list[(activeIdx - 1 + list.length) % list.length]);
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('pm-open');
      getLenis()?.start();
    };
  }, [isOpen, activeIdx, list, onClose, onNavigate, origin.x, origin.y]);

  if (!project) return null;

  const stepProject = (delta: number) => {
    if (list.length <= 1) return;
    const next = list[(activeIdx + delta + list.length) % list.length];
    onNavigate(next);
    pulseRipple(stageRef.current, 80, 0.75);
  };

  return createPortal(
    <div
      ref={rootRef}
      className="pm"
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
      onClick={(e) => {
        if (e.target === rootRef.current) onClose();
      }}
    >
      <svg className="pm__defs" aria-hidden="true">
        <filter id="pm-water" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.01 0.04"
            numOctaves={2}
            seed={7}
            result="noise"
          />
          <feDisplacementMap
            ref={dispRef}
            in="SourceGraphic"
            in2="noise"
            scale={0}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <div className="pm__rings" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="pm__ring"
            ref={(el) => {
              ringRefs.current[i] = el;
            }}
          />
        ))}
      </div>

      <div ref={floodRef} className="pm__flood" onClick={onClose} />

      <div ref={panelRef} className="pm__panel">
        <button type="button" className="pm__close" aria-label="Close modal" onClick={onClose}>
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>

        <div>
          <div className="pm__stage" ref={stageRef}>
            {!project.image || imgBroken ? (
              <div className="pm__fallback">{project.name}</div>
            ) : (
              <img
                src={project.image}
                alt={project.name}
                onError={() => setImgBroken(true)}
              />
            )}
          </div>
        </div>

        <div className="pm__info">
          <p className="pm__type">
            {project.isFeatured && <span className="pm__new">Featured</span>}
            <i className="fa-solid fa-layer-group" aria-hidden="true" />
            {project.category} · {project.status}
          </p>

          <h3 className="pm__title">{project.name}</h3>
          <p className="pm__desc">{project.overview}</p>

          <div>
            <p className="pm__k">Stack &amp; Domain</p>
            <div className="pm__chips">
              <span>{project.location}</span>
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>

          <div className="pm__actions">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--accent"
              >
                <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" /> Visit
                live site
              </a>
            )}
            {project.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
              >
                <i className="fa-brands fa-google-play" aria-hidden="true" /> Google Play
              </a>
            )}
          </div>

          <div className="pm__nav">
            <button
              type="button"
              className="pm__arrow"
              aria-label="Previous project"
              onClick={() => stepProject(-1)}
            >
              <i className="fa-solid fa-arrow-left" aria-hidden="true" />
            </button>
            <span className="pm__count">
              {String(activeIdx + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="pm__arrow"
              aria-label="Next project"
              onClick={() => stepProject(1)}
            >
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
