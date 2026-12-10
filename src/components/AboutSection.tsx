import React, { useEffect, useRef, useState } from 'react';
import { PROJECTS, TEAM_MEMBERS } from '../data/wildarion';
import { ArrowRightIcon, Reveal } from './MotionPrimitives';

const CountUp: React.FC<{ target: number; suffix?: string }> = ({ target, suffix = '' }) => {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          const start = performance.now();
          const dur = 1100;
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
};

const MARQUEE_IMAGES = [
  ...PROJECTS.filter((p) => p.image).map((p) => ({ src: p.image!, alt: p.name })),
  ...TEAM_MEMBERS.slice(0, 4).map((m) => ({ src: m.image, alt: m.name })),
];

export const AboutSection: React.FC = () => {
  return (
    <section className="sec papier feuille-top" id="agence" aria-labelledby="t-agence">
      <div className="wrap">
        <header className="head">
          <p className="head__k label">
            <span className="head__n">01</span> About Wildarion
          </p>
          <Reveal>
            <h2 className="head__t" id="t-agence">
              Born in Vellore, <span className="baila">built</span> for the world
              <span className="etoile" aria-hidden="true" />
            </h2>
          </Reveal>
        </header>

        <div className="sensee">
          <Reveal>
            <ul className="ag-tags" aria-label="Core principles">
              <li className="ag-tag">
                <span className="ag-tag__r">01</span>
                <span className="ag-tag__n">Strategy First</span>
              </li>
              <li className="ag-tag">
                <span className="ag-tag__r">02</span>
                <span className="ag-tag__n">Design Precision</span>
              </li>
              <li className="ag-tag">
                <span className="ag-tag__r">03</span>
                <span className="ag-tag__n">Reliable Engineering</span>
              </li>
              <li className="ag-tag">
                <span className="ag-tag__r">HQ</span>
                <span className="ag-tag__n">Vellore, Tamil Nadu</span>
              </li>
              <li className="ag-tag">
                <span className="ag-tag__r">Owned by</span>
                <span className="ag-tag__n">QYNTEX TECHNOLOGIES</span>
              </li>
              <li className="ag-tag">
                <span className="ag-tag__r">MSME · Udyam</span>
                <span className="ag-tag__n">UDYAM-TN-30-0118079</span>
              </li>
            </ul>

            <p className="sensee__lead">
              Wildarion Technologies builds intelligent software, AI applications, web and mobile
              experiences, and creative digital products.
            </p>
            <p className="sensee__p">
              Grounded in real engineering and creative craft, we turn ambitious ideas into useful,
              reliable digital solutions — combining AI, computer vision, full-stack systems, and
              brand design under one roof.
            </p>

            <a className="lnk" href="#contact" data-verbe="Let’s talk">
              Discuss your next project
              <ArrowRightIcon />
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="sensee__chiffres">
              <div className="sc">
                <dt className="sr-only">Projects delivered</dt>
                <dd>
                  <span className="sc__n">
                    <span className="sc__plus" aria-hidden="true">
                      +
                    </span>
                    <CountUp target={27} />
                  </span>
                  <span className="sc__l label">Projects &amp; apps shipped</span>
                </dd>
              </div>
              <div className="sc">
                <dt className="sr-only">Portfolio websites</dt>
                <dd>
                  <a href="#expertises" style={{ display: 'block' }} data-verbe="View Portfolios">
                    <span className="sc__n">
                      <span className="sc__plus" aria-hidden="true">
                        +
                      </span>
                      <CountUp target={5} />
                    </span>
                    <span className="sc__l label">Portfolio websites</span>
                  </a>
                </dd>
              </div>
              <div className="sc">
                <dt className="sr-only">Core capabilities</dt>
                <dd>
                  <span className="sc__n">
                    <CountUp target={13} />
                  </span>
                  <span className="sc__l label">Core capabilities</span>
                </dd>
              </div>
              <div className="sc">
                <dt className="sr-only">Team members</dt>
                <dd>
                  <span className="sc__n">
                    <CountUp target={10} />
                  </span>
                  <span className="sc__l label">Builders &amp; creatives</span>
                </dd>
              </div>
              <div className="sc">
                <dt className="sr-only">R&amp;D products</dt>
                <dd>
                  <span className="sc__n">
                    <CountUp target={7} />
                  </span>
                  <span className="sc__l label">AI &amp; lab products</span>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>

      {/* Infinite Marquee Strip */}
      <div className="ag-vie" role="region" aria-label="Wildarion work and team gallery">
        <div className="ag-vie__piste">
          {[...MARQUEE_IMAGES, ...MARQUEE_IMAGES].map((item, idx) => (
            <div className="ag-vie__ph" key={`${item.alt}-${idx}`}>
              <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
