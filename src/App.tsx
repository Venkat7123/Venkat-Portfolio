import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';

import { PortfolioDataProvider, usePortfolioData } from '@/contexts/PortfolioDataContext';

import { ErrorBoundary } from '@/components/layout/ErrorBoundary';
import { VideoBackground } from '@/components/layout/VideoBackground';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { Loader } from '@/components/portfolio/Loader';
import { Scene1Welcome } from '@/components/portfolio/Scene1Welcome';
import { Scene2Intro } from '@/components/portfolio/Scene2Intro';
import { Scene3About } from '@/components/portfolio/Scene3About';
import { Scene4Skills } from '@/components/portfolio/Scene4Skills';
import { Scene5Projects } from '@/components/portfolio/Scene5Projects';
import { Scene6Achievements } from '@/components/portfolio/Scene6Achievements';
import { Scene7Contact } from '@/components/portfolio/Scene7Contact';
import { Scene8Closing } from '@/components/portfolio/Scene8Closing';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { Navbar } from '@/components/layout/Navbar';
import { SkillDetailPage } from '@/components/portfolio/SkillDetailPage';
import { ProjectDetailPage } from '@/components/portfolio/ProjectDetailPage';
import type { Skill } from '@/types/portfolio';
import type { Project } from '@/types/portfolio';

// ─── Portfolio Scenes Container ─────────────────────────────────────────────
function Portfolio() {
  const { progress, activeScene, registerSection } = useScrollProgress();

  useEffect(() => {
    const pathToScene: Record<string, string> = {
      '/home': 'scene-2',
      '/about': 'scene-3',
      '/skills': 'scene-4',
      '/projects': 'scene-5',
      '/highlights': 'scene-6',
      '/contact': 'scene-7',
    };
    const sceneId = pathToScene[window.location.pathname];
    if (sceneId) {
      setTimeout(() => {
        const element = document.getElementById(sceneId);
        if (element) {
          element.scrollIntoView({ behavior: 'instant' });
        }
      }, 100);
    }
  }, []);

  return (
    <>
      <Navbar activeScene={activeScene} />
      <ScrollProgress progress={progress} activeScene={activeScene} />

      <main id="main-content">
        <ErrorBoundary><div ref={registerSection(0) as unknown as React.RefObject<HTMLDivElement>}><Scene1Welcome /></div></ErrorBoundary>
        <ErrorBoundary><div ref={registerSection(1) as unknown as React.RefObject<HTMLDivElement>}><Scene2Intro /></div></ErrorBoundary>
        <ErrorBoundary><div ref={registerSection(2) as unknown as React.RefObject<HTMLDivElement>}><Scene3About /></div></ErrorBoundary>
        <ErrorBoundary><div ref={registerSection(3) as unknown as React.RefObject<HTMLDivElement>}><Scene4Skills /></div></ErrorBoundary>
        <ErrorBoundary><div ref={registerSection(4) as unknown as React.RefObject<HTMLDivElement>}><Scene5Projects /></div></ErrorBoundary>
        <ErrorBoundary><div ref={registerSection(5) as unknown as React.RefObject<HTMLDivElement>}><Scene6Achievements /></div></ErrorBoundary>
        <ErrorBoundary><div ref={registerSection(6) as unknown as React.RefObject<HTMLDivElement>}><Scene7Contact /></div></ErrorBoundary>
        <ErrorBoundary><div ref={registerSection(7) as unknown as React.RefObject<HTMLDivElement>}><Scene8Closing /></div></ErrorBoundary>
      </main>
    </>
  );
}

// ─── Main App — routing and global state ────────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [scrollPos, setScrollPos] = useState(0);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  // Initialize Lenis smooth scrolling (portfolio only)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    const raf = (time: number) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    setLenisInstance(lenis);
    return () => lenis.destroy();
  }, []);

  // Handle URL pathname routing for skill/project detail pages
  useEffect(() => {
    const handleRouting = () => {
      const path = window.location.pathname;
      const skillMatch = path.match(/\/skills\/([^/]+)/);
      const projectMatch = path.match(/\/projects\/([^/]+)/);
      if (skillMatch) {
        setActiveSkill({ id: skillMatch[1] } as Skill);
        setActiveProject(null);
      } else if (projectMatch) {
        setActiveProject({ id: projectMatch[1] } as Project);
        setActiveSkill(null);
      } else {
        setActiveSkill(null);
        setActiveProject(null);
      }
    };
    window.addEventListener('popstate', handleRouting);
    handleRouting();
    return () => window.removeEventListener('popstate', handleRouting);
  }, []);

  // Reset Lenis scroll when entering detail pages
  useEffect(() => {
    if (!lenisInstance) return;
    if (activeSkill || activeProject) {
      lenisInstance.scrollTo(0, { immediate: true });
    }
  }, [activeSkill, activeProject, lenisInstance]);

  // Navigation event handlers for skill/project detail views
  useEffect(() => {
    const handleViewSkillDetail = (e: Event) => {
      const skill = (e as CustomEvent).detail as Skill;
      setScrollPos(window.scrollY);
      const base = getBase();
      window.history.pushState(null, '', `${base}/skills/${skill.id}`);
      window.dispatchEvent(new PopStateEvent('popstate'));
    };
    const handleViewProjectDetail = (e: Event) => {
      const proj = (e as CustomEvent).detail as Project;
      setScrollPos(window.scrollY);
      const base = getBase();
      window.history.pushState(null, '', `${base}/projects/${proj.id}`);
      window.dispatchEvent(new PopStateEvent('popstate'));
    };
    window.addEventListener('view-skill-detail', handleViewSkillDetail);
    window.addEventListener('view-project-detail', handleViewProjectDetail);
    return () => {
      window.removeEventListener('view-skill-detail', handleViewSkillDetail);
      window.removeEventListener('view-project-detail', handleViewProjectDetail);
    };
  }, []);

  // Scroll restoration when going back to portfolio
  useEffect(() => {
    if (!activeSkill && !activeProject && scrollPos > 0) {
      const intervals = [50, 150, 300, 500, 800, 1200];
      const timers = intervals.map(delay =>
        setTimeout(() => {
          if (lenisInstance) lenisInstance.scrollTo(scrollPos, { immediate: true });
          else window.scrollTo({ top: scrollPos, behavior: 'instant' });
        }, delay)
      );
      return () => timers.forEach(clearTimeout);
    }
  }, [activeSkill, activeProject, scrollPos, lenisInstance]);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  const getBase = () => {
    const p = window.location.pathname;
    return p.includes('/skills') || p.includes('/projects')
      ? p.split(/\/skills|\/projects/)[0]
      : (p !== '/' ? p.replace(/\/$/, '') : '');
  };

  const handleBackToPortfolio = () => {
    window.history.pushState(null, '', `${getBase() || '/'}`);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  // ── Public portfolio
  return (
    <PortfolioDataProvider>
      <SkillProjectDetailResolver
        loaded={loaded}
        setLoaded={setLoaded}
        activeSkill={activeSkill}
        setActiveSkill={setActiveSkill}
        activeProject={activeProject}
        setActiveProject={setActiveProject}
        handleBackToPortfolio={handleBackToPortfolio}
      />
    </PortfolioDataProvider>
  );
}

// ─── Helper component: resolves skill/project from context once data loads ──
function SkillProjectDetailResolver({
  loaded,
  setLoaded,
  activeSkill,
  setActiveSkill,
  activeProject,
  setActiveProject,
  handleBackToPortfolio,
}: {
  loaded: boolean;
  setLoaded: (v: boolean) => void;
  activeSkill: Skill | null;
  setActiveSkill: (v: Skill | null) => void;
  activeProject: Project | null;
  setActiveProject: (v: Project | null) => void;
  handleBackToPortfolio: () => void;
}) {
  const { skills, projects } = usePortfolioData();

  // Once data loads, resolve stub IDs to full objects
  useEffect(() => {
    if (activeSkill && activeSkill.name === undefined && skills.length > 0) {
      const found = skills.find(s => s.id === activeSkill.id);
      setActiveSkill(found || null);
    }
  }, [skills, activeSkill, setActiveSkill]);

  useEffect(() => {
    if (activeProject && activeProject.title === undefined && projects.length > 0) {
      const found = projects.find(p => p.id === activeProject.id);
      setActiveProject(found || null);
    }
  }, [projects, activeProject, setActiveProject]);

  return (
    <>
      <a
        href="#main-content"
        style={{
          position: 'absolute', top: '-100%', left: '0',
          background: '#d4af37', color: '#000',
          padding: '0.5rem 1rem', zIndex: 9999,
          fontFamily: 'Inter, sans-serif', fontSize: '0.875rem',
          borderRadius: '0 0 8px 0',
        }}
        onFocus={(e) => { e.currentTarget.style.top = '0'; }}
        onBlur={(e) => { e.currentTarget.style.top = '-100%'; }}
      >
        Skip to main content
      </a>

      <VideoBackground />
      <CustomCursor />

      <AnimatePresence mode="wait">
        {!loaded && <Loader key="loader" onComplete={() => setLoaded(true)} />}
        {loaded && activeSkill && activeSkill.name && (
          <SkillDetailPage key={`skill-${activeSkill.id}`} skill={activeSkill} onBack={handleBackToPortfolio} />
        )}
        {loaded && activeProject && activeProject.title && (
          <ProjectDetailPage key={`project-${activeProject.id}`} project={activeProject} onBack={handleBackToPortfolio} />
        )}
        {loaded && !activeSkill && !activeProject && (
          <Portfolio key="portfolio" />
        )}
      </AnimatePresence>
    </>
  );
}
