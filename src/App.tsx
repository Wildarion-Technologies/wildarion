import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS, WildarionProject } from './data/wildarion';
import { initSmoothScroll, isTouchDevice } from './utils/scroll';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AppLoader } from './components/AppLoader';
import { CustomCursor } from './components/CustomCursor';
import { CustomScrollbar } from './components/CustomScrollbar';
import { SiteNav } from './components/SiteNav';
import { HeroHandle, HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { TeamAndCareersSection } from './components/TeamAndCareersSection';
import { WorkGallery3D } from './components/WorkGallery3D';
import { VerifyAndFaqSection } from './components/VerifyAndFaqSection';
import { ContactSection } from './components/ContactSection';
import { PhysicsFooter } from './components/PhysicsFooter';
import { ProjectModal } from './components/ProjectModal';

export const App: React.FC = () => {
  const heroRef = useRef<HeroHandle>(null);
  const [fontsReady, setFontsReady] = useState(false);
  const [modalProject, setModalProject] = useState<WildarionProject | null>(null);
  const [modalList, setModalList] = useState<WildarionProject[]>(PROJECTS);
  const [modalOrigin, setModalOrigin] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const lenis = initSmoothScroll();
    lenis?.stop();
    window.scrollTo(0, 0);

    let active = true;
    const waitReady = async () => {
      try {
        await document.fonts.ready;
      } catch {
        /* ignore */
      }
      if (active) setFontsReady(true);
    };
    waitReady();

    const onWinLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onWinLoad);
    window.addEventListener('orientationchange', onWinLoad);

    return () => {
      active = false;
      window.removeEventListener('load', onWinLoad);
      window.removeEventListener('orientationchange', onWinLoad);
    };
  }, []);

  const handleRevealStart = useCallback(() => {
    const intro = heroRef.current?.playIntro();
    const tl = gsap.timeline();
    if (intro) tl.add(intro);
    tl.from(
      '.nav > *',
      {
        y: -26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
      '<0.1'
    );
  }, []);

  const handleLoaderComplete = useCallback(() => {
    const lenis = initSmoothScroll();
    ScrollTrigger.refresh();

    document.querySelectorAll<HTMLElement>('.socials a, .theme-toggle').forEach((el) => {
      if (el.dataset.magBound === '1') return;
      el.dataset.magBound = '1';
      el.addEventListener('mousemove', (e) => {
        if (isTouchDevice()) return;
        const rect = el.getBoundingClientRect();
        gsap.to(el, {
          x: (e.clientX - rect.left - rect.width / 2) * 0.2,
          y: (e.clientY - rect.top - rect.height / 2) * 0.2,
          duration: 0.3,
          ease: 'power3.out',
        });
      });
      el.addEventListener('mouseleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.4)' });
      });
    });

    lenis?.start();
  }, []);

  const handleSelectProject = useCallback(
    (project: WildarionProject, list: WildarionProject[], origin: { x: number; y: number }) => {
      setModalList(list);
      setModalOrigin(origin);
      setModalProject(project);
    },
    []
  );

  return (
    <ErrorBoundary>
      <AppLoader
        ready={fontsReady}
        onRevealStart={handleRevealStart}
        onComplete={handleLoaderComplete}
      />
      <CustomCursor />
      <CustomScrollbar />
      <SiteNav />
      <main>
        <HeroSection ref={heroRef} />
        <AboutSection />
        <SkillsSection />
        <TeamAndCareersSection />
        <WorkGallery3D onSelectProject={handleSelectProject} />
        <VerifyAndFaqSection />
        <ContactSection />
      </main>
      <PhysicsFooter />
      <ProjectModal
        project={modalProject}
        list={modalList}
        origin={modalOrigin}
        onClose={() => setModalProject(null)}
        onNavigate={(next) => setModalProject(next)}
      />
    </ErrorBoundary>
  );
};

export default App;
