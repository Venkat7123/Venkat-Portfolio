import { motion } from 'framer-motion';
import { useCustomCursor } from '@/hooks/useCustomCursor';
import { useEffect, useState } from 'react';

export function CustomCursor() {
  const { dotX, dotY, ringX, ringY, isPointer } = useCustomCursor();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onMove = () => setIsVisible(true);
    window.addEventListener('mousemove', onMove, { once: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <div className="pointer-events-none hidden lg:block" aria-hidden="true">
      {/* Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          position: 'fixed',
          top: -4,
          left: -4,
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: '#d4af37',
          zIndex: 9999,
          opacity: isVisible ? 1 : 0,
          boxShadow: '0 0 6px rgba(212,175,55,0.8)',
          pointerEvents: 'none',
        }}
      />
      {/* Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          position: 'fixed',
          top: isPointer.current ? -24 : -16,
          left: isPointer.current ? -24 : -16,
          width: isPointer.current ? 48 : 32,
          height: isPointer.current ? 48 : 32,
          borderRadius: '50%',
          border: '1.5px solid rgba(212,175,55,0.6)',
          zIndex: 9998,
          opacity: isVisible ? (isPointer.current ? 0.9 : 0.5) : 0,
          boxShadow: isPointer.current ? '0 0 12px rgba(212,175,55,0.4)' : 'none',
          pointerEvents: 'none',
          transition: 'width 0.2s ease, height 0.2s ease, top 0.2s ease, left 0.2s ease, opacity 0.2s ease, box-shadow 0.2s ease',
        }}
      />
    </div>
  );
}
