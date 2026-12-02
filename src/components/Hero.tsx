import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { HERO_CLOCKS, PROJECTS } from '../data/wildarion';
import { BITWIP_EASE } from './MotionPrimitives';
import { useLiveClock } from './Navbar';

const REEL_IMAGES = PROJECTS.filter((p) => p.image).map((p) => ({
  id: p.id,
  name: p.name,
  image: p.image!,
}));

const STACK_PLATES = [
  { k: 5, shape: 'forme--trefle forme--vert' },
  { k: 4, shape: 'forme--etoile-huit forme--citron' },
  { k: 3, shape: 'forme--fleur forme--papaye' },
  { k: 2, shape: 'forme--sceau forme--lavande' },
  { k: 1, shape: '' },
];

const HeroClock: React.FC<{ city: string; tz: string }> = ({ city, tz }) => {
  const time = useLiveClock(tz);
  return (
    <a className="clock" href="#process" data-verbe="Vellore HQ">
      <span className="clock__city">{city}</span>
      <span className="clock__time">{time}</span>
    </a>
  );
};

export const Hero: React.FC = () => {
  const runwayRef = useRef<HTMLDivElement>(null);
  const [curtainDone, setCurtainDone] = useState(false);
  const [reelIdx, setReelIdx] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setCurtainDone(true), 1750);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setReelIdx((prev) => (prev + 1) % REEL_IMAGES.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end start'],
  });

  const titleOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.35], [1, 0.92]);
  const cardScale = useTransform(scrollYProgress, [0, 0.45], [1, 3.2]);
  const cardOpacity = useTransform(scrollYProgress, [0.15, 0.55], [1, 0.18]);
  const clocksOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const manifOpacity = useTransform(scrollYProgress, [0.28, 0.45, 0.85, 1], [0, 1, 1, 0]);
  const manifY = useTransform(scrollYProgress, [0.28, 0.5], [32, 0]);

  const word = 'intelligence';

  return (
    <section className="hh" id="hh" aria-labelledby="hh-t">
      {/* Stage 1: Paper Curtain Intro */}
      <AnimatePresence>
        {!curtainDone && (
          <motion.div
            className="hh__rideau"
            initial={{ y: 0 }}
            animate={{ y: 0 }}
            exit={{ y: '110%' }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.div
              className="mj__bloc"
              style={{ color: 'var(--encre)', transform: 'scale(0.65)' }}
              exit={{ y: '-65%' }}
              transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="mj__l1" style={{ color: 'var(--encre)' }}>
                <span>tech</span>
                <span>meets</span>
              </div>
              <div className="mj__l2" style={{ color: 'var(--encre)', overflow: 'hidden' }}>
                {word.split('').map((ch, i) => (
                  <motion.span
                    key={i}
                    style={{ display: 'inline-block' }}
                    initial={{ y: '120%' }}
                    animate={{ y: '0%' }}
                    transition={{
                      duration: 0.55,
                      delay: i * 0.04,
                      ease: [0.34, 1.45, 0.64, 1],
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
                <motion.span
                  className="etoile"
                  initial={{ scale: 0, rotate: -200 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.65, delay: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Sticky Scroll Runway */}
      <div className="hh__runway" ref={runwayRef}>
        <div className="hh__scene">
          <div className="mj__cadre">
            <motion.div
              className="mj__bloc"
              style={{ opacity: titleOpacity, scale: titleScale }}
            >
              <motion.p
                className="mj__lead"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1.85, ease: BITWIP_EASE }}
              >
                Engineering Intelligence · Building What’s Next
              </motion.p>

              <h1 id="hh-t" className="mj__bloc">
                <span className="sr-only">
                  Wildarion Technologies — AI, Software & Digital Experiences
                </span>

                <span className="mj__l1" aria-hidden="true">
                  <motion.span
                    initial={{ x: 28, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.85, delay: 1.45, ease: BITWIP_EASE }}
                  >
                    tech
                  </motion.span>

                  {/* Central Falling Shape Stack + Live Project Reel Card */}
                  <span className="mj__trou">
                    <motion.span
                      className="mj__pile"
                      style={{
                        display: 'block',
                        scale: cardScale,
                        opacity: cardOpacity,
                      }}
                    >
                      {STACK_PLATES.map((plate) => (
                        <motion.span
                          key={plate.k}
                          className="mj__chute"
                          style={{ '--k': plate.k } as React.CSSProperties}
                          initial={{ y: '-115vh', rotate: -14, opacity: 0 }}
                          animate={{ y: '0vh', rotate: 0, opacity: 1 }}
                          transition={{
                            duration: 1.05,
                            delay: 1.7 + plate.k * 0.055,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <span className={`mj__plaque ${plate.shape}`} />
                        </motion.span>
                      ))}

                      <motion.span
                        className="mj__chute"
                        style={{ '--k': 0 } as React.CSSProperties}
                        initial={{ y: '-120vh', rotate: -12, opacity: 0 }}
                        animate={{ y: '0vh', rotate: 0, opacity: 1 }}
                        transition={{
                          duration: 1.1,
                          delay: 1.7,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <motion.a
                          href="#realisations"
                          className="hh__carte"
                          drag
                          dragConstraints={{ left: -40, right: 40, top: -40, bottom: 40 }}
                          dragElastic={0.25}
                          whileHover={{ scale: 1.04, rotate: 2 }}
                          data-verbe="Explore work"
                          aria-label="Wildarion live projects showcase"
                        >
                          <AnimatePresence mode="wait">
                            <motion.img
                              key={REEL_IMAGES[reelIdx].id}
                              src={REEL_IMAGES[reelIdx].image}
                              alt={REEL_IMAGES[reelIdx].name}
                              initial={{ opacity: 0, scale: 1.08 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.55 }}
                            />
                          </AnimatePresence>
                        </motion.a>
                      </motion.span>
                    </motion.span>
                  </span>

                  <motion.span
                    initial={{ x: -28, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.85, delay: 1.45, ease: BITWIP_EASE }}
                  >
                    meets
                  </motion.span>
                </span>

                <motion.span
                  className="mj__l2"
                  aria-hidden="true"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1.55, ease: BITWIP_EASE }}
                >
                  <span>{word}</span>
                  <span className="etoile" />
                </motion.span>
              </h1>
            </motion.div>
          </div>

          {/* Scroll-Scrubbed Manifesto */}
          <motion.div
            className="hh__manif"
            style={{ opacity: manifOpacity, y: manifY }}
            aria-hidden="true"
          >
            <p className="hh__phr">
              Wildarion Technologies builds <span className="baila">intelligent software</span>, AI
              applications, and <span className="baila">creative digital</span> products from{' '}
              <span className="baila">Vellore</span> for the world.
            </p>
          </motion.div>

          {/* Bottom Live Timezone Clocks */}
          <motion.div
            className="hh__fuseaux"
            style={{ opacity: clocksOpacity }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.35, ease: BITWIP_EASE }}
          >
            <div className="clocks" role="group" aria-label="Local time across our hubs">
              {HERO_CLOCKS.map((c) => (
                <HeroClock key={c.code} city={c.city} tz={c.tz} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
