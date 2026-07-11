import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import type { Achievement, AchievementType } from '@/data/achievements';
import { useRef, useState, useEffect } from 'react';

const typeColors: Record<AchievementType, string> = {
  Certificate: '#60a5fa',
  Badge: '#d4af37',
  Award: '#f0d060',
  Leadership: '#a78bfa',
  Hackathon: '#f97316',
};

interface AchievementCardProps {
  achievement: Achievement;
  index: number;
}

export function AchievementCard({ achievement, index }: AchievementCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsTouch(
        window.innerWidth <= 768 ||
        'ontouchstart' in window ||
        (navigator.maxTouchPoints !== undefined && navigator.maxTouchPoints > 0)
      );
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const accentColor = typeColors[achievement.type];

  // Mouse positions inside the card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 120, mass: 0.8 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Subtle 3D rotations (5 degrees max)
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);

  // Card lift (4px)
  const translateY = useSpring(0, springConfig);
  const cardScale = useSpring(1, springConfig);

  // Spotlight coordinates
  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch) return;
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);

    const pctX = ((e.clientX - rect.left) / rect.width) * 100;
    const pctY = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlightPos({ x: pctX, y: pctY });
  };

  const handleMouseEnter = () => {
    if (isTouch) return;
    setIsHovered(true);
    translateY.set(-4);
    cardScale.set(1.01);
  };

  const handleMouseLeave = () => {
    if (isTouch) return;
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
    translateY.set(0);
    cardScale.set(1);
  };

  return (
    <div
      ref={cardRef}
      style={{
        perspective: '1000px',
        width: '100%',
        height: '100%',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.article
        whileTap={isTouch ? { scale: 0.98 } : undefined}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
        style={{
          background: 'rgba(255,255,255,0.04)',
          backdropFilter: 'blur(12px)',
          border: isHovered
            ? `1px solid ${accentColor}55`
            : '1px solid rgba(255,255,255,0.08)',
          boxShadow: isHovered
            ? `0 12px 30px ${accentColor}15`
            : '0 4px 12px rgba(0,0,0,0.15)',
          borderRadius: '16px',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          rotateX: isTouch ? 0 : rotateX,
          rotateY: isTouch ? 0 : rotateY,
          y: isTouch ? 0 : translateY,
          scale: isTouch ? undefined : cardScale,
          transformStyle: 'preserve-3d',
          position: 'relative',
          overflow: 'hidden',
          height: '100%',
          transition: 'border-color 0.25s ease',
        }}
      >
        {/* Spotlight dynamic hover glow mask */}
        {isHovered && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle 100px at ${spotlightPos.x}% ${spotlightPos.y}%, ${accentColor}12, transparent)`,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
        )}

        {/* Icon + Type */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', transform: 'translateZ(10px)', transformStyle: 'preserve-3d', zIndex: 2 }}>
          <span style={{ fontSize: '2rem' }} aria-hidden="true">{achievement.icon}</span>
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.65rem',
              color: accentColor,
              background: `${accentColor}15`,
              border: `1px solid ${accentColor}30`,
              borderRadius: '20px',
              padding: '0.2rem 0.55rem',
              fontWeight: 500,
              letterSpacing: '0.05em',
            }}
          >
            {achievement.type}
          </span>
        </div>

        <h3
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '1rem',
            fontWeight: 600,
            color: '#fff',
            lineHeight: 1.3,
            transform: 'translateZ(5px)',
            transformStyle: 'preserve-3d',
            zIndex: 2,
          }}
        >
          {achievement.title}
        </h3>

        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.75rem',
            color: 'rgba(255,255,255,0.45)',
            letterSpacing: '0.03em',
            transform: 'translateZ(5px)',
            transformStyle: 'preserve-3d',
            zIndex: 2,
          }}
        >
          {achievement.issuer} · {achievement.date}
        </p>

        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.8rem',
            color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.6,
            height: '3.8rem',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            marginBottom: '0.75rem',
            transform: 'translateZ(5px)',
            transformStyle: 'preserve-3d',
            zIndex: 2,
          }}
        >
          {achievement.description}
        </p>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%', transform: 'translateZ(10px)', transformStyle: 'preserve-3d', zIndex: 2 }}>
          {achievement.credentialId && achievement.credentialId !== '#' && (
            <p
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '0.65rem',
                color: 'rgba(255,255,255,0.35)',
                margin: 0,
                letterSpacing: '0.05em',
                textAlign: 'left',
              }}
            >
              ID: {achievement.credentialId}
            </p>
          )}

          {achievement.credentialUrl && achievement.credentialUrl !== '#' && (
            <a
              href={achievement.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.4rem 0.8rem',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '6px',
              fontSize: '0.75rem',
              color: 'rgba(255,255,255,0.7)',
              fontFamily: 'Inter, sans-serif',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              width: '100%',
              justifyContent: 'center',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = 'rgba(212,175,55,0.4)';
              el.style.color = '#d4af37';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = 'rgba(255,255,255,0.12)';
              el.style.color = 'rgba(255,255,255,0.7)';
            }}
          >
            Verify Credential
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
          </a>
        )}
        </div>
      </motion.article>
    </div>
  );
}
