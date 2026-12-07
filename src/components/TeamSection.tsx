import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TEAM_MEMBERS } from '../data/wildarion';
import { ArrowRightIcon, BITWIP_EASE, Reveal } from './MotionPrimitives';

export const TeamSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const member = TEAM_MEMBERS[activeIdx];

  const go = (dir: number) => {
    setActiveIdx((prev) => (prev + dir + TEAM_MEMBERS.length) % TEAM_MEMBERS.length);
  };

  return (
    <section className="sec papier feuille-top" id="equipe" aria-labelledby="t-team">
      <div className="wrap">
        <header className="head">
          <p className="head__k label">
            <span className="head__n">04</span> Leadership &amp; Team
          </p>
          <Reveal>
            <h2 className="head__t" id="t-team">
              The people behind <span className="baila">what’s next</span>
              <span className="etoile" aria-hidden="true" />
            </h2>
          </Reveal>
        </header>

        <div className="nouvelles">
          {/* Numbered Index */}
          <div>
            <ol className="nouvelles__index">
              {TEAM_MEMBERS.map((m, idx) => (
                <li key={m.id}>
                  <button
                    type="button"
                    className="nouvelles__nom"
                    aria-current={idx === activeIdx ? 'true' : 'false'}
                    onClick={() => setActiveIdx(idx)}
                    data-verbe="Meet"
                  >
                    <span className="nouvelles__vis">
                      <img
                        src={m.image}
                        alt={m.name}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </span>
                    <span className="label tnum" style={{ color: 'var(--papaye-ink)' }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <span className="nouvelles__client">{m.name}</span>
                      <span className="nouvelles__sub label">{m.role}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginTop: '20px',
                paddingLeft: '14px',
              }}
            >
              <button
                type="button"
                className="btn btn--ligne btn--sm"
                style={{ padding: '0 16px', height: '40px' }}
                onClick={() => go(-1)}
                aria-label="Previous team member"
              >
                ←
              </button>
              <button
                type="button"
                className="btn btn--ligne btn--sm"
                style={{ padding: '0 16px', height: '40px' }}
                onClick={() => go(1)}
                aria-label="Next team member"
              >
                →
              </button>
              <span className="label tnum" style={{ color: 'var(--txt-3)', marginLeft: '6px' }}>
                {String(activeIdx + 1).padStart(2, '0')} /{' '}
                {String(TEAM_MEMBERS.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Spotlight Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={member.id}
              className="carte__item"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: BITWIP_EASE }}
            >
              <div className="vignette">
                <img
                  src={member.image}
                  alt={member.name}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <span className="vignette__l">Vellore, India</span>
              </div>

              <div>
                <p className="label" style={{ color: 'var(--papaye-ink)', marginBottom: '12px' }}>
                  {member.focus}
                </p>
                <h3
                  style={{
                    fontSize: 'var(--t-h3)',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    marginBottom: '6px',
                  }}
                >
                  {member.name}
                </h3>
                <p style={{ color: 'var(--txt-3)', fontWeight: 600, marginBottom: '20px' }}>
                  {member.role}
                </p>
                <blockquote
                  style={{
                    fontSize: 'var(--t-lead)',
                    lineHeight: 1.4,
                    marginBottom: '28px',
                  }}
                >
                  <span style={{ color: 'var(--papaye-titre)', fontWeight: 900 }}>“</span>
                  {member.bio}
                  <span style={{ color: 'var(--papaye-titre)', fontWeight: 900 }}>”</span>
                </blockquote>
                <a className="lnk" href="#contact" data-verbe="Collaborate">
                  Work with our team
                  <ArrowRightIcon />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
