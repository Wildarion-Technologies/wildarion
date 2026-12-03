import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CAREER_OPENINGS, getWhatsAppUrl } from '../data/wildarion';
import { BITWIP_EASE, MagneticButton, Reveal } from './MotionPrimitives';

export const CareersSection: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Full-Time' | 'Internship'>('All');

  const filtered =
    filter === 'All'
      ? CAREER_OPENINGS
      : CAREER_OPENINGS.filter((role) => role.type === filter);

  return (
    <section className="sec papier feuille-top" id="careers" aria-labelledby="t-careers">
      <div className="wrap">
        <header className="head">
          <p className="head__k label">
            <span className="head__n">06</span> Careers &amp; Internships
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
              <h2 className="head__t" id="t-careers">
                Build what’s next <span className="baila">with us</span>
                <span className="etoile" aria-hidden="true" />
              </h2>
            </Reveal>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="tablist">
              {(['All', 'Full-Time', 'Internship'] as const).map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab)}
                    style={{
                      padding: '10px 18px',
                      borderRadius: 'var(--pill)',
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      background: active ? 'var(--encre)' : 'transparent',
                      color: active ? '#ffffff' : 'var(--encre)',
                      border: '1px solid var(--line-2)',
                      transition: 'all 0.25s var(--ease)',
                    }}
                  >
                    {tab === 'All' ? 'All Openings' : `${tab}s`}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '20px',
          }}
        >
          {filtered.map((role, idx) => (
            <motion.article
              key={role.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: BITWIP_EASE }}
              style={{
                padding: 'clamp(22px, 3vw, 32px)',
                borderRadius: 'var(--r)',
                background: 'var(--blanc)',
                color: 'var(--encre)',
                border: '1px solid var(--line)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '20px',
                boxShadow: '0 14px 36px rgba(18, 18, 18, 0.04)',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '16px',
                  }}
                >
                  <span
                    className="label"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      color: 'var(--papaye-ink)',
                    }}
                  >
                    <span className={`forme ${role.shapeClass}`} />
                    {role.type} · {role.team}
                  </span>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      padding: '4px 10px',
                      borderRadius: 'var(--pill)',
                      background: 'var(--papier-2)',
                    }}
                  >
                    {role.location}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: 'var(--t-h4)',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    marginBottom: '10px',
                  }}
                >
                  {role.title}
                </h3>
                <p style={{ color: 'var(--txt-2)', fontSize: '0.95rem', marginBottom: '18px' }}>
                  {role.summary}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {role.stack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        padding: '4px 10px',
                        borderRadius: 'var(--pill)',
                        border: '1px solid var(--line)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: 'var(--txt-2)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <a
                  href={getWhatsAppUrl(
                    `Hi Wildarion / QYNTEX Team! I would like to apply for the *${role.title}* (${role.type}) position.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MagneticButton variant="papaye" size="sm" verbe="Apply">
                    Apply via WhatsApp
                  </MagneticButton>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
