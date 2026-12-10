import React, { useEffect, useState } from 'react';
import { applyTheme, getInitialTheme, scrollToTarget, subscribeScroll, ThemeMode } from '../utils/scroll';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Stack' },
  { href: '#team', label: 'Team' },
  { href: '#work', label: 'Work' },
  { href: '#verify', label: 'Verify' },
  { href: '#contact', label: 'Contact' },
];

export const SiteNav: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [istClock, setIstClock] = useState('');

  useEffect(() => {
    applyTheme(theme, false);
  }, [theme]);

  useEffect(() => {
    const unsub = subscribeScroll((s) => setScrolled(s.y > 40));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.querySelector(item.href);
      if (el) observer.observe(el);
    });

    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstClock(formatted);
      } catch {
        setIstClock('IST');
      }
    };
    updateClock();
    const clockTimer = window.setInterval(updateClock, 30000);

    return () => {
      unsub();
      observer.disconnect();
      window.clearInterval(clockTimer);
    };
  }, []);

  const toggleTheme = () => {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    applyTheme(next, true);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToTarget(href === '#top' ? 0 : href);
  };

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#top" className="nav__logo" onClick={(e) => handleNavClick(e, '#top')}>
        <img src="./assets/images/logo.png" alt="Wildarion Technologies" width={28} height={28} />
        <span className="nav__wordmark">
          WILDARION<span>.</span>
        </span>
      </a>

      <nav className="nav__links" aria-label="Primary Navigation">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={active === item.href ? 'is-active' : ''}
            onClick={(e) => handleNavClick(e, item.href)}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="nav__right">
        <span className="nav__clock" title="Vellore Headquarters Local Time">
          <span className="nav__clock-dot" aria-hidden="true" />
          VLR {istClock}
        </span>

        <button
          type="button"
          className="theme-toggle"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={toggleTheme}
        >
          <i className="fa-solid fa-sun" aria-hidden="true" />
          <i className="fa-solid fa-moon" aria-hidden="true" />
          <span className="theme-toggle__knob" />
        </button>

        <a
          href="#contact"
          className="btn btn--accent nav__cta"
          onClick={(e) => handleNavClick(e, '#contact')}
        >
          Start project <i className="fa-solid fa-arrow-right" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
};
