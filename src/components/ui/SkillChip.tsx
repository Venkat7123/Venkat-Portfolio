import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { SkillIcon } from '@/components/ui/SkillIcon';
import type { Skill } from '@/data/skills';

interface SkillChipProps {
  skill: Skill;
  onClick?: () => void;
}

export function SkillChip({ skill, onClick }: SkillChipProps) {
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

  // Mouse positions relative to card center
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics configuration
  const springConfig = { damping: 15, stiffness: 120, mass: 0.8 };
  
  // Springs for smooth follow
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Subtle 3D rotations (5 degrees max)
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);

  // Card translations (5px subtle lift)
  const translateY = useSpring(0, springConfig);
  // Title lift (2px translation)
  const titleY = useSpring(0, springConfig);
  // Card scale (1.015x)
  const cardScale = useSpring(1, springConfig);

  // Icon independent transformations (15 degrees rotate, 1.2x scale)
  const iconRotate = useTransform(springX, [-0.5, 0.5], [-15, 15]);
  const iconScale = useSpring(1, springConfig);

  // Spotlight follow positions in percentages
  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch) return;
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Normalized cursor position (-0.5 to 0.5)
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);

    // Calculate absolute percentages for visual spotlight
    const pctX = ((e.clientX - rect.left) / rect.width) * 100;
    const pctY = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlightPos({ x: pctX, y: pctY });
  };

  const handleMouseEnter = () => {
    if (isTouch) return;
    setIsHovered(true);
    translateY.set(-5);   // Subtle lift card 5px
    titleY.set(-2);       // Move title slightly upward
    cardScale.set(1.015); // Scale card up slightly
    iconScale.set(1.2);   // Scale icon to 1.2x
  };

  const handleMouseLeave = () => {
    if (isTouch) return;
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
    translateY.set(0);
    titleY.set(0);
    cardScale.set(1);
    iconScale.set(1);
  };

  return (
    <div
      ref={cardRef}
      style={{
        perspective: '1000px',
        width: '100%',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      title="Click to view details"
    >
      <motion.div
        whileTap={isTouch ? { scale: 0.97 } : undefined}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.85rem',
          padding: '1rem 1.25rem',
          background: isHovered 
            ? 'rgba(212,175,55,0.05)'
            : 'rgba(255,255,255,0.02)',
          border: isHovered
            ? '1px solid rgba(212,175,55,0.6)'
            : '1px solid rgba(255,255,255,0.06)',
          boxShadow: isHovered
            ? '0 15px 35px rgba(212,175,55,0.22)'
            : '0 4px 12px rgba(0,0,0,0.2)',
          borderRadius: '14px',
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: '0.92rem',
          fontWeight: 500,
          color: isHovered ? '#fff' : 'rgba(255,255,255,0.85)',
          cursor: 'pointer',
          userSelect: 'none',
          width: '100%',
          rotateX: isTouch ? 0 : rotateX,
          rotateY: isTouch ? 0 : rotateY,
          y: isTouch ? 0 : translateY,
          scale: isTouch ? undefined : cardScale,
          transformStyle: 'preserve-3d',
          position: 'relative',
          overflow: 'hidden',
          transition: 'border-color 0.25s ease, background-color 0.25s ease, color 0.25s ease',
        }}
        role="button"
        aria-label={`View details for ${skill.name}`}
        data-cursor="pointer"
      >
        {/* Spotlight dynamic glow effect */}
        {isHovered && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle 80px at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(212,175,55,0.12), transparent)`,
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
        )}

        {/* Left Column: Technology Icon */}
        <motion.div 
          style={{ 
            color: '#d4af37', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            rotate: iconRotate,
            scale: iconScale,
            transformStyle: 'preserve-3d',
            // @ts-ignore
            z: 10, // Lift icon in 3D layer using Framer Motion shorthand
            zIndex: 2,
          }}
        >
          <SkillIcon 
            name={skill.icon} 
            size={20} 
            aria-hidden="true" 
            style={{
              filter: isHovered ? 'drop-shadow(0 0 10px rgba(212,175,55,0.7))' : 'none',
              transition: 'filter 0.25s ease',
            }}
          />
        </motion.div>

        {/* Title */}
        <motion.span
          style={{
            y: titleY,
            transformStyle: 'preserve-3d',
            // @ts-ignore
            z: 5,
            zIndex: 2,
          }}
        >
          {skill.name}
        </motion.span>
      </motion.div>
    </div>
  );
}
