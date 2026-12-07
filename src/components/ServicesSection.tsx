import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DISCIPLINES, PROJECTS, WildarionProject } from '../data/wildarion';
import { ArrowRightIcon, ArrowUpRightIcon, BITWIP_EASE, Reveal } from './MotionPrimitives';

interface ServicesSectionProps {
  onSelectProject: (p: WildarionProject) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectProject }) => {
  const [openId, setOpenId] = useState<string>(DISCIPLINES[0].id);
  const [activeProjMap, setActiveProjMap] = useState<Record<string, string>>({
    ai: 'ceptron',
    brand: 'qyntex-water',
    web: 'maxspeed-lift',
    cloud: 'zonr',
    portfolio: 'kaushal-portfolio',
  });

  return (
    <section className="sec" id="expertises" aria-labelledby="t-services">
      <div className="wrap">
        <header className="head">
          <p className="head__k label">
            <span className="head__n">02</span> Services
          </p>
          <Reveal>
            <h2 className="head__t" id="t-services">
              Intelligent ideas, <span className="baila">thoughtfully</span> engineered
              <span className="etoile" aria-hidden="true" />
            </h2>
          </Reveal>
        </header>

        <div className="xep">
          {DISCIPLINES.map((disc) => {
            const isOpen = openId === disc.id;
            const discProjects = disc.projectIds
              .map((pid) => PROJECTS.find((p) => p.id === pid))
              .filter((p): p is WildarionProject => Boolean(p && p.image));
            const activeProjId = activeProjMap[disc.id] || discProjects[0]?.id;
            const activeProj =
              discProjects.find((p) => p.id === activeProjId) || discProjects[0];

            return (
              <div
                key={disc.id}
                className={`xep__item ${isOpen ? 'is-open' : ''}`}
                style={{ '--metier': disc.colorVar } as React.CSSProperties}
              >
                <button
                  type="button"
                  className="xep__tete"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : disc.id)}
                  data-verbe={disc.verb}
                >
                  <span className="label">
                    <span
                      className={`forme ${disc.shapeClass}`}
                      style={{ width: '24px', height: '24px' }}
                      aria-hidden="true"
                    />
                  </span>
                  <h3 className="xep__t">{disc.title}</h3>
                  <span className="xep__plus" aria-hidden="true">
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: BITWIP_EASE }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="xep__corps">
                        <div>
                          <p className="xep__d">{disc.summary}</p>
                          <ul className="xep__p" aria-label="Deliverables">
                            {disc.deliverables.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                          <a className="lnk" href="#contact" data-verbe="Start project">
                            {disc.ctaLabel}
                            <ArrowRightIcon />
                          </a>
                        </div>

                        {activeProj && (
                          <div>
                            <div className="xvit__scene">
                              <button
                                type="button"
                                className="xvit__projet"
                                onClick={() => onSelectProject(activeProj)}
                                data-verbe="View project"
                              >
                                <AnimatePresence mode="wait">
                                  <motion.img
                                    key={activeProj.id}
                                    src={activeProj.image}
                                    alt={activeProj.name}
                                    initial={{ opacity: 0.4, scale: 1.03 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0.4 }}
                                    transition={{ duration: 0.35 }}
                                  />
                                </AnimatePresence>
                                <span className="xvit__cap">
                                  <span>
                                    <span
                                      className="label"
                                      style={{ display: 'block', color: 'var(--txt-3)' }}
                                    >
                                      {activeProj.location}
                                    </span>
                                    <strong>{activeProj.name}</strong>
                                  </span>
                                  <ArrowUpRightIcon style={{ width: '18px', height: '18px' }} />
                                </span>
                              </button>
                            </div>

                            <ul className="xvit__ronds" aria-label="Projects in this discipline">
                              {discProjects.map((proj) => (
                                <li key={proj.id}>
                                  <button
                                    type="button"
                                    className="xvit__rond"
                                    aria-pressed={proj.id === activeProj.id}
                                    aria-label={proj.name}
                                    onClick={() =>
                                      setActiveProjMap((prev) => ({
                                        ...prev,
                                        [disc.id]: proj.id,
                                      }))
                                    }
                                  >
                                    <img src={proj.image} alt={proj.name} />
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
