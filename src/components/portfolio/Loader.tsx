import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { usePortfolioData } from '@/contexts/PortfolioDataContext';

interface LoaderProps {
  onComplete: () => void;
}

export function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [textVisible, setTextVisible] = useState(false);
  const { settings } = usePortfolioData();

  useEffect(() => {
    // Animate progress line
    const duration = settings?.loaderDurationMs || 1500;
    const interval = 16;
    const steps = duration / interval;
    let current = 0;

    const timer = setInterval(() => {
      current++;
      setProgress(Math.min((current / steps) * 100, 100));
      if (current === Math.floor(steps * 0.3)) {
        setTextVisible(true);
      }
      if (current >= steps) {
        clearInterval(timer);
        setTimeout(onComplete, 400);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete, settings?.loaderDurationMs]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: '#000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2rem',
      }}
    >
      {/* Logo / Name */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 'clamp(1rem, 3vw, 1.4rem)',
          letterSpacing: '0.3em',
          color: '#d4af37',
          textTransform: 'uppercase',
          fontWeight: 300,
        }}
      >
        Venkatachalam S
      </motion.div>

      {/* Progress bar container */}
      <div
        style={{
          width: 'clamp(200px, 40vw, 400px)',
          height: '1px',
          background: 'rgba(212,175,55,0.15)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            background: 'linear-gradient(90deg, #d4af37, #f0d060)',
            boxShadow: '0 0 12px rgba(212,175,55,0.8)',
            width: `${progress}%`,
          }}
        />
      </div>

      {/* Text */}
      <AnimatePresence>
        {textVisible && (
          <motion.p
            key="loader-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8rem',
              color: 'rgba(212,175,55,0.6)',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
            }}
          >
            Entering My Universe...
          </motion.p>
        )}
      </AnimatePresence>

      {/* Progress percentage */}
      <motion.span
        style={{
          fontFamily: 'Space Grotesk, monospace',
          fontSize: '0.7rem',
          color: 'rgba(255,255,255,0.2)',
          letterSpacing: '0.1em',
          position: 'absolute',
          bottom: '2rem',
        }}
      >
        {Math.round(progress)}%
      </motion.span>
    </motion.div>
  );
}
