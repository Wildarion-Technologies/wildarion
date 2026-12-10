import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SERVICE_CARDS, STACK_MARQUEE_ROWS } from '../data/wildarion';
import { animateSplitHeading } from '../utils/scroll';

export const SkillsSection: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);
  const splitRef = useRef<HTMLHeadingElement>(null);
  const trackRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      animateSplitHeading(splitRef.current);

      trackRefs.current.forEach((track, idx) => {
        if (!track) return;
        const reverse = idx % 2 === 1;
        gsap.fromTo(
          track,
          { xPercent: reverse ? -50 : 0 },
          { xPercent: reverse ? 0 : -50, duration: 36, ease: 'none', repeat: -1 }
        );
      });

      gsap.from('.scard', {
        y: 70,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.skills__cards',
          start: 'top 86%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="skills" id="skills" ref={rootRef}>
      <div className="section-head">
        <p className="label">
          <i className="fa-solid fa-code" aria-hidden="true" /> 02 · Capabilities &amp; Stack
        </p>
        <h2 className="h-big split" ref={splitRef}>
          Stack we ship with
        </h2>
      </div>

      {STACK_MARQUEE_ROWS.map((row, rowIdx) => (
        <div key={rowIdx} className={`marquee marquee--${rowIdx + 1}`}>
          <div
            className="marquee__track"
            ref={(el) => {
              trackRefs.current[rowIdx] = el;
            }}
          >
            {[...row, ...row].map((item, idx) => (
              <span className="marquee__item" key={`${item.id}-${idx}`}>
                {item.iconSrc ? (
                  <img
                    src={item.iconSrc}
                    alt=""
                    className={item.mono ? 'mono' : ''}
                    loading="lazy"
                  />
                ) : (
                  <i className={item.faIcon} aria-hidden="true" />
                )}
                {item.label}
              </span>
            ))}
          </div>
        </div>
      ))}

      <div className="skills__cards">
        {SERVICE_CARDS.map((card) => (
          <div className="scard" key={card.title}>
            <i className={card.icon} aria-hidden="true" />
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
