import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CAREER_OPENINGS, getWhatsAppUrl, TEAM_MEMBERS } from '../data/wildarion';
import { animateSplitHeading } from '../utils/scroll';

type TabMode = 'team' | 'careers';

export const TeamAndCareersSection: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);
  const splitRef = useRef<HTMLHeadingElement>(null);
  const [tab, setTab] = useState<TabMode>('team');

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      animateSplitHeading(splitRef.current);
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.xp__row').forEach((row) => {
        gsap.from(row.children, {
          y: 36,
          opacity: 0,
          duration: 0.75,
          stagger: 0.06,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, root);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [tab]);

  return (
    <section className="experience" id="team" ref={rootRef}>
      <div className="section-head xp__head-row">
        <div>
          <p className="label">
            <i className="fa-solid fa-users" aria-hidden="true" /> 03 · Crew &amp; Careers
          </p>
          <h2 className="h-big split" ref={splitRef}>
            {tab === 'team' ? 'People behind it' : 'Open roles'}
          </h2>
        </div>

        <div className="xp__tabs" role="tablist" aria-label="Team or Careers">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'team'}
            className={`chip ${tab === 'team' ? 'is-active' : ''}`}
            onClick={() => setTab('team')}
          >
            <i className="fa-solid fa-user-astronaut" aria-hidden="true" />
            Leadership &amp; Crew ({TEAM_MEMBERS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'careers'}
            className={`chip ${tab === 'careers' ? 'is-active' : ''}`}
            onClick={() => setTab('careers')}
          >
            <i className="fa-solid fa-briefcase" aria-hidden="true" />
            Careers &amp; Internships ({CAREER_OPENINGS.length})
          </button>
        </div>
      </div>

      {tab === 'team' ? (
        <ol className="xp">
          {TEAM_MEMBERS.map((member) => (
            <li className="xp__row" key={member.id}>
              <div className="xp__date">
                <img
                  className="xp__avatar"
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                />
                <span>{member.focus}</span>
              </div>

              <div className="xp__main">
                <h3>{member.name}</h3>
                <p className="xp__co">
                  <i className="fa-solid fa-bolt" aria-hidden="true" />
                  {member.role}
                </p>
              </div>

              <div>
                <p className="xp__desc">{member.bio}</p>
                <div className="xp__tags">
                  {member.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <ol className="xp">
          {CAREER_OPENINGS.map((job) => (
            <li className="xp__row" key={job.id}>
              <div className="xp__date">
                <i className="fa-regular fa-calendar" aria-hidden="true" />
                <span>
                  {job.type} · {job.team}
                </span>
              </div>

              <div className="xp__main">
                <h3>{job.title}</h3>
                <p className="xp__co">
                  <i className="fa-solid fa-location-dot" aria-hidden="true" />
                  Wildarion Technologies <span>· {job.location}</span>
                </p>
              </div>

              <div>
                <p className="xp__desc">{job.summary}</p>
                <div className="xp__tags">
                  {job.stack.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                  <a
                    className="xp__apply"
                    href={getWhatsAppUrl(
                      `Hi Wildarion HR! I would like to apply for the ${job.title} (${job.type}) role.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Apply <i className="fa-solid fa-arrow-up-right-from-square" />
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
};
