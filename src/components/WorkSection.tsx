import React from 'react';
import { PROJECTS, WildarionProject } from '../data/wildarion';
import { ArrowRightIcon, Reveal } from './MotionPrimitives';

interface WorkSectionProps {
  onSelectProject: (p: WildarionProject) => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({ onSelectProject }) => {
  const showcaseProjects = PROJECTS.filter((p) => p.image && !p.isPortfolio);
  const additionalAndLab = PROJECTS.filter(
    (p) =>
      !p.isPortfolio &&
      (p.id === 'mituverse-birthday' || p.id === 'platzzonr-play' || p.group === 'products' || p.id === 'ooda')
  );

  return (
    <section
      className="sec"
      id="realisations"
      aria-labelledby="t-cases"
      style={{ paddingTop: 0 }}
    >
      <div className="wrap" style={{ marginBottom: 'clamp(36px, 4vw, 56px)' }}>
        <header className="head" style={{ marginBottom: 0 }}>
          <p className="head__k label">
            <span className="head__n">03</span> Selected Work &amp; Apps
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '24px',
            }}
          >
            <Reveal>
              <h2 className="head__t" id="t-cases">
                Live websites, <span className="baila">AI platforms</span> &amp; apps
                <span className="etoile" aria-hidden="true" />
              </h2>
            </Reveal>
            <p style={{ maxWidth: '42ch', color: 'var(--txt-2)' }}>
              Explore our published web platforms, Google Play Android app (PlatzZonr), and AI
              systems engineered in Vellore. Scroll horizontally.
            </p>
          </div>
        </header>
      </div>

      {/* Horizontal Showcase Rail */}
      <div className="piste__rail">
        <div className="piste__cartes">
          {showcaseProjects.slice(0, 3).map((proj) => (
            <article className="qr" key={proj.id}>
              <div>
                <p className="qr__client">
                  <span className="label" style={{ color: 'var(--txt-3)' }}>
                    {proj.category}
                  </span>
                  <span className="tag">{proj.status}</span>
                </p>
              </div>
              <div className="qr__media">
                <img src={proj.image} alt={proj.name} loading="lazy" />
              </div>
              <div>
                <h3 className="qr__q">{proj.name}</h3>
                <p className="qr__rt" style={{ marginBottom: '18px' }}>
                  {proj.overview}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', alignItems: 'center' }}>
                  <button
                    type="button"
                    className="lnk"
                    onClick={() => onSelectProject(proj)}
                    data-verbe="View project"
                  >
                    Inspect project
                    <ArrowRightIcon />
                  </button>
                  {proj.playStoreUrl && (
                    <a
                      className="lnk"
                      href={proj.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--vert)' }}
                      data-verbe="Google Play"
                    >
                      Google Play
                      <ArrowRightIcon />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}

          {/* Bitwip-style Metric Highlight Card */}
          <article className="qr-chiffre">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
              <span className="label" style={{ color: 'var(--txt-3)' }}>
                Wildarion Engineering
              </span>
              <span className="tag">
                <span className="forme forme--etoile-huit forme--citron" /> AI + Mobile + Web
              </span>
            </div>
            <div>
              <p className="qr-chiffre__n">27+</p>
              <p style={{ fontSize: 'var(--t-lead)', fontWeight: 700, marginTop: '8px' }}>
                live websites, AI platforms &amp; apps
              </p>
            </div>
            <div>
              <p style={{ color: 'var(--txt-2)', marginBottom: '18px', fontSize: '0.95rem' }}>
                From CEPTRON, FONSI, and ZONR / PlatzZonr to MaxSpeed Lift, QYNTEX Waters, FuelRush,
                and RideDrag — engineered for speed.
              </p>
              <a className="lnk" href="#contact" data-verbe="WhatsApp">
                Start your build
                <ArrowRightIcon />
              </a>
            </div>
          </article>

          {showcaseProjects.slice(3).map((proj) => (
            <article className="qr" key={proj.id}>
              <div>
                <p className="qr__client">
                  <span className="label" style={{ color: 'var(--txt-3)' }}>
                    {proj.category}
                  </span>
                  <span className="tag">{proj.status}</span>
                </p>
              </div>
              <div className="qr__media">
                <img src={proj.image} alt={proj.name} loading="lazy" />
              </div>
              <div>
                <h3 className="qr__q">{proj.name}</h3>
                <p className="qr__rt" style={{ marginBottom: '18px' }}>
                  {proj.overview}
                </p>
                <button
                  type="button"
                  className="lnk"
                  onClick={() => onSelectProject(proj)}
                  data-verbe="View project"
                >
                  Inspect project
                  <ArrowRightIcon />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Additional Live Sites, Google Play & R&D Lab Pills */}
      <div className="wrap">
        <p className="label" style={{ color: 'var(--txt-3)', marginTop: '48px' }}>
          Google Play App, Interactive Experiences &amp; R&amp;D Lab — Click for details
        </p>
        <ul className="realfin__ronds">
          {additionalAndLab.map((prod) => (
            <li key={prod.id}>
              <button
                type="button"
                className="realfin__rond"
                onClick={() => onSelectProject(prod)}
                data-verbe="Open brief"
              >
                <span
                  className={`forme ${
                    prod.playStoreUrl
                      ? 'forme--trefle forme--vert'
                      : prod.url
                      ? 'forme--fleur forme--papaye'
                      : 'forme--sceau forme--lavande'
                  }`}
                />
                <span>{prod.name}</span>
                <span style={{ opacity: 0.6, fontSize: '0.75rem' }}>· {prod.status}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
