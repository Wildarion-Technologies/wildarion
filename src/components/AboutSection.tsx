import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CONTACT_INFO, getWhatsAppUrl } from '../data/wildarion';
import { scrollToTarget } from '../utils/scroll';

const STATS = [
  { count: 27, label: 'Shipped Projects & Apps' },
  { count: 10, label: 'Engineers & Designers' },
  { count: 7, label: 'AI & R&D Initiatives' },
];

export const AboutSection: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.stat__num').forEach((el) => {
        const target = Number(el.dataset.count || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.val));
          },
        });
      });

      gsap.from('.about__lead', {
        y: 44,
        opacity: 0,
        duration: 0.95,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.about__lead', start: 'top 86%', once: true },
      });

      gsap.from('.about__grid > *', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.about__grid', start: 'top 85%', once: true },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <section className="stats" aria-label="Wildarion key metrics">
        {STATS.map((item) => (
          <div className="stat" key={item.label}>
            <span className="stat__num" data-count={item.count}>
              0
            </span>
            <span className="stat__plus">+</span>
            <p>{item.label}</p>
          </div>
        ))}
      </section>

      <section className="about" id="about">
        <p className="label">
          <i className="fa-solid fa-building" aria-hidden="true" /> 01 · About Wildarion
        </p>

        <p className="about__lead">
          We are Wildarion — an engineering studio by {CONTACT_INFO.parentCompany} building{' '}
          <em>AI systems, mobile apps &amp; platforms</em> that ship.
        </p>

        <div className="about__grid">
          <p>
            Grounded in practical engineering and creative craft, we turn ambitious ideas into
            high-reliability digital products — from 250-camera GPU computer vision (CEPTRON) and
            proactive offline-ready operating systems (FONSI) to published Google Play apps
            (PlatzZonr) and bespoke 3D brand experiences.
          </p>
          <p>
            Headquartered in Velapadi, Vellore, Tamil Nadu, India and registered as a Government of
            India MSME Micro Enterprise ({CONTACT_INFO.udyamNumber}), our 10-member leadership and
            engineering crew collaborates seamlessly with startups and enterprises worldwide.
          </p>

          <div className="about__btns">
            <a
              className="btn btn--accent"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#contact');
              }}
            >
              Start a project <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>

            <a
              className="btn btn--ghost"
              href={getWhatsAppUrl('Hi Wildarion Technologies! I would like to discuss a project.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-whatsapp" aria-hidden="true" /> WhatsApp HQ
            </a>

            <a
              className="btn btn--ghost"
              href="https://wildarion-technologies.github.io/visting-card/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-solid fa-address-card" aria-hidden="true" /> Digital Card
            </a>

            <a
              className="btn btn--ghost"
              href="#verify"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#verify');
              }}
            >
              <i className="fa-solid fa-certificate" aria-hidden="true" /> Verify Certificate
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
