import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AvatarImage } from '@/components/ui/AvatarImage';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { usePortfolioData } from '@/contexts/PortfolioDataContext';
import { fadeInLeft } from '@/utils/animations';

export function Scene5Projects() {
  const { projects } = usePortfolioData();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Mobile transitions Timing: 250ms max, 15px slide
  const mobileTransition = { duration: 0.25, ease: 'easeOut' };
  const animVariant = (isMobile
    ? { hidden: { opacity: 0, y: 15, x: 0 }, visible: { opacity: 1, y: 0, x: 0, transition: mobileTransition } }
    : fadeInLeft) as any;

  return (
    <section
      id="scene-5"
      aria-label="Projects"
      className="mobile-section-padding"
      style={{
        width: '100%',
        position: 'relative',
        padding: '0 clamp(1.5rem, 6vw, 0rem) 4rem',
      }}
    >      {/* 2-Column Responsive Header Layout (Normal scrolling, NOT sticky) */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          gap: '2.5rem',
        }}
        className="flex-col lg:flex-row items-stretch lg:items-start"
      >
        {/* Left Column: Avatar (Normal relative scrolling) */}
        <div
          style={{
            flexShrink: 0,
            width: '250px',
            position: 'relative',
          }}
          className="hidden lg:block"
        >
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <AvatarImage
              scene="scene5"
              alt="Venkatachalam S avatar"
              width={250}
              height={300}
              objectFit="contain"
              style={{
                objectPosition: 'top left',
              }}
            />
          </motion.div>
        </div>

        {/* Right Column: Title & Subtitle */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            paddingTop: isMobile ? '2rem' : '4rem',
            textAlign: 'left',
          }}
          className="lg:pt-4"
        >
          <motion.div
            variants={animVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{
              marginBottom: '0.5rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
          >
            <h2
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                fontWeight: 700,
                color: '#fff',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              MISSION CONTROL
            </h2>
            {/* Gold accent line */}
            <div
              style={{
                height: '2px',
                width: '3rem',
                background: 'linear-gradient(90deg, #d4af37, transparent)',
                marginTop: '0.6rem',
                borderRadius: '1px',
              }}
            />
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.78rem',
                color: 'rgba(255,255,255,0.35)',
                marginTop: '0.5rem',
                lineHeight: 1.5,
              }}
            >
              Every project represents a completed mission.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Grid of Cards — Full width starting from left edge of screen, tight spacing underneath avatar */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gap: '1.5rem',
          width: '100%',
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-4 lg:-mt-10"
        role="list"
        aria-label="Projects"
      >
        {projects
          .sort((a, b) => a.order - b.order)
          .map((project, index) => (
            <div
              key={project.id}
              role="listitem"
              style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
            >
              <ProjectCard project={project} index={index} />
            </div>
          ))}
      </div>
    </section>
  );
}
