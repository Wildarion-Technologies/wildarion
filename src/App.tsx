import React, { useEffect, useState } from 'react';
import { WildarionProject } from './data/wildarion';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WorkSection } from './components/WorkSection';
import { TeamSection } from './components/TeamSection';
import { CareersSection } from './components/CareersSection';
import { CertificateVerification } from './components/CertificateVerification';
import { ProcessAndContact } from './components/ProcessAndContact';
import { ProjectModal } from './components/ProjectModal';

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<WildarionProject | null>(null);

  useEffect(() => {
    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const isF12 = e.key === 'F12' || e.keyCode === 123;
      const isCtrlShiftDev = (e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c', 'k'].includes(key);
      const isMacDev = e.metaKey && e.altKey && ['i', 'j', 'c', 'u'].includes(key);
      const isViewSource = (e.ctrlKey || e.metaKey) && key === 'u';

      if (isF12 || isCtrlShiftDev || isMacDev || isViewSource) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    document.addEventListener('contextmenu', onContextMenu);
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, []);

  return (
    <ErrorBoundary>
      <CustomCursor />
      <Navbar />
      <main id="contenu">
        <Hero />
        <AboutSection />
        <ServicesSection onSelectProject={setSelectedProject} />
        <WorkSection onSelectProject={setSelectedProject} />
        <TeamSection />
        <CareersSection />
        <CertificateVerification />
        <ProcessAndContact />
      </main>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </ErrorBoundary>
  );
};

export default App;
