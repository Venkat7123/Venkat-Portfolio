import { useEffect, useRef, useState } from 'react';

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [activeScene, setActiveScene] = useState(1);
  const sectionRefs = useRef<(HTMLElement | null)[]>(
    new Array(8).fill(null)
  );

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? scrollTop / docHeight : 0;
      setProgress(Math.min(Math.max(pct, 0), 1));

      // Determine active scene
      const sections = sectionRefs.current;
      let current = 1;
      sections.forEach((section, i) => {
        if (!section) return;
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.5) {
          current = i + 1;
        }
      });
      
      setActiveScene((prev) => {
        if (prev !== current) {
          const scenePaths: Record<number, string> = {
            1: '/',
            2: '/home',
            3: '/about',
            4: '/skills',
            5: '/projects',
            6: '/highlights',
            7: '/contact',
            8: '/',
          };
          const path = scenePaths[current] || '/';
          const isDetailPage = window.location.pathname.includes('/skills/') || window.location.pathname.includes('/projects/');
          if (!isDetailPage && window.location.pathname !== path) {
            window.history.replaceState(null, '', path);
          }
        }
        return current;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const registerSection = (index: number) => (el: HTMLElement | null) => {
    sectionRefs.current[index] = el;
  };

  return { progress, activeScene, registerSection };
}
