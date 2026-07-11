import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  activeScene: number;
}

export function Navbar({ activeScene }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Desktop items
  const desktopItems = [
    { id: 'scene-2', label: 'Home', sceneNumber: 2 },
    { id: 'scene-3', label: 'About', sceneNumber: 3 },
    { id: 'scene-4', label: 'Skills', sceneNumber: 4 },
    { id: 'scene-5', label: 'Projects', sceneNumber: 5 },
    { id: 'scene-6', label: 'Highlights', sceneNumber: 6 },
    { id: 'scene-7', label: 'Contact', sceneNumber: 7 },
  ];

  // Mobile themed items
  const mobileItems = [
    { id: 'scene-1', label: '🚀 Landing Zone', sceneNumber: 1 },
    { id: 'scene-3', label: 'Origin Station', sceneNumber: 3 },
    { id: 'scene-4', label: 'Tech Laboratory', sceneNumber: 4 },
    { id: 'scene-5', label: 'Mission Control', sceneNumber: 5 },
    { id: 'scene-6', label: 'Hall of Achievements', sceneNumber: 6 },
    { id: 'scene-7', label: 'Communication Center', sceneNumber: 7 },
    { id: 'scene-8', label: 'Departure Gate', sceneNumber: 8 },
  ];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      style={{
        position: 'fixed',
        bottom: isMobile ? '1.5rem' : 'auto',
        top: isMobile ? 'auto' : '1.25rem',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 999,
        background: 'rgba(10, 10, 15, 0.65)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '999px',
        padding: '0.4rem 0.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: isMobile ? '0.15rem' : '0.25rem',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.05)',
        width: 'max-content',
        maxWidth: '96vw',
        overflowX: isMobile ? 'auto' : 'visible',
      }}
      className="mobile-scrollbar-hide"
      aria-label="Main navigation"
    >
      {desktopItems.map((item) => {
        const isActive = activeScene === item.sceneNumber;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => handleClick(e, item.id)}
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: isMobile ? '0.65rem' : 'clamp(0.68rem, 1.5vw, 0.82rem)',
              fontWeight: 500,
              color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.55)',
              textDecoration: 'none',
              padding: isMobile ? '0.4rem 0.5rem' : '0.4rem 0.85rem',
              borderRadius: '999px',
              transition: 'all 0.3s ease',
              position: 'relative',
              display: 'inline-block',
              whiteSpace: 'nowrap',
            }}
          >
            {isActive && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(212, 175, 55, 0.12)',
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                  borderRadius: '999px',
                  zIndex: -1,
                }}
              />
            )}
            <span style={{ position: 'relative', zIndex: 10 }}>{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
