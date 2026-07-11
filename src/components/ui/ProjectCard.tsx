import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import type { Project, ProjectStatus } from '@/data/projects';
import { useRef, useState, useEffect } from 'react';

const statusColors: Record<ProjectStatus, { bg: string; text: string; dot: string }> = {
  Completed: {
    bg: 'rgba(74,222,128,0.1)',
    text: '#4ade80',
    dot: '#4ade80',
  },
  'In Progress': {
    bg: 'rgba(251,191,36,0.1)',
    text: '#fbbf24',
    dot: '#fbbf24',
  },
  Research: {
    bg: 'rgba(147,197,253,0.1)',
    text: '#93c5fd',
    dot: '#93c5fd',
  },
};

interface ProjectCardProps {
  project: Project;
  index: number;
  highlightedTech?: string;
}

export function ProjectCard({ project, index, highlightedTech }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      const widthCheck = window.innerWidth <= 768;
      setIsMobile(widthCheck);
      setIsTouch(
        widthCheck ||
        'ontouchstart' in window ||
        (navigator.maxTouchPoints !== undefined && navigator.maxTouchPoints > 0)
      );
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const statusStyle = statusColors[project.status];

  // Mouse coordinates inside the card (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 120, mass: 0.8 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // 3D rotations (up to 4 degrees)
  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4, 4]);

  // Card lift (6px)
  const translateY = useSpring(0, springConfig);
  const cardScale = useSpring(1, springConfig);

  // Thumbnail Parallax (moves in opposite direction of mouse coordinate)
  const imgTranslateX = useTransform(springX, [-0.5, 0.5], [4, -4]);
  const imgTranslateY = useTransform(springY, [-0.5, 0.5], [4, -4]);
  const imgScale = useSpring(1, springConfig);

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
    translateY.set(-6);
    cardScale.set(1.01);
    imgScale.set(1.05);
  };

  const handleMouseLeave = () => {
    if (isTouch) return;
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
    translateY.set(0);
    cardScale.set(1);
    imgScale.set(1);
  };

  const handleClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('a') || (e.target as HTMLElement).closest('button')) {
      return;
    }
    const event = new CustomEvent('view-project-detail', { detail: project });
    window.dispatchEvent(event);
  };

  return (
    <div
      ref={cardRef}
      style={{
        perspective: '1000px',
        width: '100%',
        height: '100%',
        minHeight: '440px',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      title="Click to view details"
    >
      <motion.article
        whileTap={isTouch ? { scale: 0.97 } : undefined}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
        style={{
          background: isHovered 
            ? 'rgba(255,255,255,0.06)'
            : 'rgba(255,255,255,0.04)',
          backdropFilter: 'blur(12px)',
          border: isHovered
            ? '1px solid rgba(212,175,55,0.45)'
            : '1px solid rgba(255,255,255,0.08)',
          boxShadow: isHovered
            ? '0 20px 45px rgba(212,175,55,0.18)'
            : '0 8px 24px rgba(0,0,0,0.3)',
          borderRadius: '16px',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer',
          height: '100%',
          rotateX: isTouch ? 0 : rotateX,
          rotateY: isTouch ? 0 : rotateY,
          y: isTouch ? 0 : translateY,
          scale: isTouch ? undefined : cardScale,
          transformStyle: 'preserve-3d',
          position: 'relative',
          transition: 'border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease',
        }}
      >
        {/* Spotlight dynamic hover glow mask */}
        {isHovered && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle 120px at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(212,175,55,0.15), transparent)`,
              pointerEvents: 'none',
              zIndex: 3,
            }}
          />
        )}

        {/* Thumbnail Section */}
        <div
          style={{
            width: '100%',
            aspectRatio: '16/9',
            background: imgError
              ? `linear-gradient(135deg, rgba(212,175,55,0.08), rgba(212,175,55,0.03))`
              : 'rgba(0,0,0,0.3)',
            overflow: 'hidden',
            position: 'relative',
            transformStyle: 'preserve-3d',
          }}
        >
          <motion.div
            style={{
              width: '100%',
              height: '100%',
              x: imgTranslateX,
              y: imgTranslateY,
              scale: imgScale,
            }}
          >
            {!imgError ? (
              <img
                src={project.thumbnail}
                alt={`${project.title} thumbnail`}
                loading="lazy"
                onError={() => setImgError(true)}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: 'rgba(212,175,55,0.2)',
                  letterSpacing: '0.05em',
                }}
              >
                {project.title.slice(0, 2).toUpperCase()}
              </div>
            )}
          </motion.div>

          {/* Status badge with animated pulsing border */}
          <motion.div
            animate={isHovered ? { scale: [1, 1.05, 1] } : {}}
            transition={{ repeat: Infinity, duration: 1.5 }}
            style={{
              position: 'absolute',
              top: '0.75rem',
              right: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              padding: '0.25rem 0.6rem',
              borderRadius: '20px',
              background: statusStyle.bg,
              border: `1px solid ${statusStyle.dot}50`,
              fontSize: '0.65rem',
              fontFamily: 'Inter, sans-serif',
              color: statusStyle.text,
              fontWeight: 500,
              letterSpacing: '0.05em',
              zIndex: 5,
              boxShadow: isHovered ? `0 0 10px ${statusStyle.dot}40` : 'none',
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: statusStyle.dot,
                flexShrink: 0,
              }}
            />
            {project.status}
          </motion.div>
        </div>

        {/* Content Section */}
        <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.6rem', transformStyle: 'preserve-3d', transform: 'translateZ(15px)', zIndex: 4 }}>
          <h3
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '1.02rem',
              fontWeight: 600,
              color: '#fff',
              lineHeight: 1.3,
            }}
          >
            {project.title}
          </h3>

          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8rem',
              color: 'rgba(255,255,255,0.55)',
              lineHeight: '1.5',
              height: '3.6rem',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              marginBottom: 0,
            }}
          >
            {project.description}
          </p>

          {/* Tech stack chips with soft floating entry */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', height: '2.8rem', overflow: 'hidden', alignItems: 'flex-start', alignContent: 'flex-start' }}>
            {project.techStack.map((tech, idx) => {
              const isHighlighted = highlightedTech && (
                tech.toLowerCase() === highlightedTech.toLowerCase() ||
                (highlightedTech.toLowerCase() === 'react' && tech.toLowerCase() === 'react.js') ||
                (highlightedTech.toLowerCase() === 'nodejs' && tech.toLowerCase() === 'node.js') ||
                (highlightedTech.toLowerCase() === 'springboot' && tech.toLowerCase() === 'spring boot') ||
                (highlightedTech.toLowerCase() === 'framermotion' && tech.toLowerCase() === 'framer motion')
              );
              return (
                <motion.span
                  key={tech}
                  animate={isHovered ? { y: -2 } : { y: 0 }}
                  transition={{ delay: idx * 0.03, duration: 0.2 }}
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.62rem',
                    color: isHighlighted
                      ? '#000'
                      : highlightedTech
                        ? 'rgba(255,255,255,0.45)'
                        : 'rgba(212,175,55,0.7)',
                    background: isHighlighted
                      ? '#d4af37'
                      : highlightedTech
                        ? 'rgba(255,255,255,0.03)'
                        : 'rgba(212,175,55,0.07)',
                    border: isHighlighted
                      ? '1px solid #d4af37'
                      : highlightedTech
                        ? '1px solid rgba(255,255,255,0.08)'
                        : '1px solid rgba(212,175,55,0.15)',
                    fontWeight: isHighlighted ? 600 : 400,
                    borderRadius: '6px',
                    padding: '0.2rem 0.5rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  {tech}
                </motion.span>
              );
            })}
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', marginTop: 'auto', width: '100%' }}>
            {project.githubUrl && project.githubUrl !== '#' && (
              <a
                href={project.githubUrl}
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
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = 'rgba(212,175,55,0.4)';
                  el.style.color = '#d4af37';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = 'rgba(255,255,255,0.12)';
                  el.style.color = 'rgba(255,255,255,0.7)';
                }}
                aria-label={`GitHub repository for ${project.title}`}
              >
                <FaGithub size={12} aria-hidden="true" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}
