import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DISCIPLINES, HERO_CLOCKS } from '../data/wildarion';
import { ArrowRightIcon, BITWIP_EASE, MagneticButton } from './MotionPrimitives';

export const useLiveClock = (tz: string) => {
  const [time, setTime] = useState('--:--');
  useEffect(() => {
    const update = () => {
      try {
        const fmt = new Intl.DateTimeFormat('en-GB', {
          timeZone: tz,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        });
        setTime(fmt.format(new Date()));
      } catch {
        setTime('--:--');
      }
    };
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, [tz]);
  return time;
};

const ClockBadge: React.FC<{ code: string; city: string; tz: string; compact?: boolean }> = ({
  code,
  city,
  tz,
  compact,
}) => {
  const time = useLiveClock(tz);
  return (
    <a className="clock" href="#process">
      <span className="clock__city">{compact ? code : city}</span>
      <span className="clock__time">{time}</span>
    </a>
  );
};

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav__bar">
          <a className="nav__logo" href="#hh" aria-label="Wildarion Technologies, back to top">
            <img src="./assets/images/logo.png" alt="Wildarion Technologies" width={32} height={32} />
            <span>
              WILDARION<span className="etoile" style={{ width: '0.55em', height: '0.55em' }} />
            </span>
          </a>

          <div className="nav__right">
            <nav className="nav__links" aria-label="Main navigation">
              <div
                className="nav__item"
                onMouseEnter={() => setOpenSub('services')}
                onMouseLeave={() => setOpenSub(null)}
              >
                <a href="#expertises">Services</a>
                <AnimatePresence>
                  {openSub === 'services' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.28, ease: BITWIP_EASE }}
                      className="nav__sub"
                    >
                      <div>
                        <p className="sub__lead">
                          Four disciplines, one <span className="nw">studio<span className="etoile" /></span>
                        </p>
                        <a className="lnk" href="#expertises" onClick={() => setOpenSub(null)}>
                          All 13 capabilities <ArrowRightIcon />
                        </a>
                      </div>
                      <ul className="sub__list">
                        {DISCIPLINES.map((d) => (
                          <li key={d.id}>
                            <a href="#expertises" onClick={() => setOpenSub(null)}>
                              <span>
                                <span className="sub__t">
                                  <span className={`forme ${d.shapeClass}`} aria-hidden="true" />
                                  {d.title}
                                </span>
                                <span className="sub__s">{d.deliverables.slice(0, 2).join(' · ')}</span>
                              </span>
                              <ArrowRightIcon className="w-4 h-4" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a href="#realisations">Work</a>
              <a href="#agence">About</a>
              <a href="#equipe">Team</a>
              <a href="#careers">Careers</a>
              <a href="#verify">Verify</a>
              <a href="#process">Process</a>
            </nav>

            <div className="nav__cta">
              <MagneticButton href="#contact" variant="papaye" size="sm" verbe="Start project">
                Start a Project
              </MagneticButton>
            </div>

            <button
              type="button"
              className="nav__burger"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span>{mobileOpen ? 'Close' : 'Menu'}</span>
              <span className="etoile" style={{ width: '12px', height: '12px' }} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: BITWIP_EASE }}
            className="menu"
          >
            <ul className="menu__links">
              {[
                { label: 'About', href: '#agence' },
                { label: 'Services', href: '#expertises' },
                { label: 'Selected Work', href: '#realisations' },
                { label: 'Leadership & Team', href: '#equipe' },
                { label: 'Careers & Internships', href: '#careers' },
                { label: 'Verify Certificate', href: '#verify' },
                { label: 'Process & HQ', href: '#process' },
                { label: 'Contact', href: '#contact' },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setMobileOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div style={{ display: 'grid', gap: '20px' }}>
              <MagneticButton
                href="#contact"
                variant="papaye"
                size="sm"
                onClick={() => setMobileOpen(false)}
              >
                Start a Project
              </MagneticButton>
              <div className="clocks" style={{ flexWrap: 'wrap' }}>
                {HERO_CLOCKS.map((c) => (
                  <ClockBadge key={c.code} {...c} compact />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
