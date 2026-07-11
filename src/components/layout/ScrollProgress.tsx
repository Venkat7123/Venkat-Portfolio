import { motion } from 'framer-motion';
import { usePortfolioData } from '@/contexts/PortfolioDataContext';

interface ScrollProgressProps {
  progress: number;
  activeScene: number;
}

export function ScrollProgress({ progress, activeScene }: ScrollProgressProps) {
  const { settings } = usePortfolioData();
  const totalScenes = settings?.totalScenes || 8;

  return (
    <>
      {/* Top progress bar */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'rgba(255,255,255,0.08)',
          zIndex: 100,
        }}
        aria-hidden="true"
      >
        <motion.div
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, #d4af37, #f0d060)',
            width: `${progress * 100}%`,
            boxShadow: '0 0 8px rgba(212,175,55,0.6)',
            transformOrigin: 'left',
          }}
        />
      </div>

      {/* Scene indicator — desktop only */}
      <div
        aria-label={`Scene ${activeScene} of ${totalScenes}`}
        style={{
          position: 'fixed',
          right: '1.5rem',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 100,
          display: 'none',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
        }}
        className="lg:flex"
      >
        <span
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.75rem',
            color: '#d4af37',
            letterSpacing: '0.1em',
            fontWeight: 600,
            textShadow: '0 0 10px rgba(212,175,55,0.4)',
          }}
        >
          {String(activeScene).padStart(2, '0')}
        </span>
        <div style={{ width: '1px', height: '32px', background: 'rgba(212,175,55,0.3)' }} />
        <span
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.65rem',
            color: 'rgba(212,175,55,0.5)',
            letterSpacing: '0.1em',
          }}
        >
          {String(totalScenes).padStart(2, '0')}
        </span>

        {/* Dot indicators */}
        <div
          style={{
            position: 'absolute',
            right: '2.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          {Array.from({ length: totalScenes }, (_, i) => (
            <div
              key={i}
              style={{
                width: i + 1 === activeScene ? '6px' : '4px',
                height: i + 1 === activeScene ? '6px' : '4px',
                borderRadius: '50%',
                background: i + 1 === activeScene ? '#d4af37' : 'rgba(212,175,55,0.25)',
                boxShadow: i + 1 === activeScene ? '0 0 6px rgba(212,175,55,0.6)' : 'none',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
}
