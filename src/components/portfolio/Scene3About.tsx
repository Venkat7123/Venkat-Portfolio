import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AvatarImage } from '@/components/ui/AvatarImage';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { StatCard } from '@/components/ui/StatCard';
import { usePortfolioData } from '@/contexts/PortfolioDataContext';
import { fadeInLeft, fadeInRight, staggerContainer } from '@/utils/animations';

export function Scene3About() {
  const { about } = usePortfolioData();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!about) return null;

  // Mobile-optimized lightweight animations
  const mobileTransition = { duration: 0.25, ease: 'easeOut' };
  const animVariant = (isMobile
    ? { hidden: { opacity: 0, y: 15, x: 0 }, visible: { opacity: 1, y: 0, x: 0, transition: mobileTransition } }
    : fadeInLeft) as any;

  return (
    <section
      id="scene-3"
      aria-label="About Me"
      className="mobile-section-padding"
      style={{
        minHeight: '100vh',
        width: '100%',
        position: 'relative',
        padding: '2rem clamp(1.5rem, 6vw, 6rem)',
      }}
    >
      {/* Sticky Avatar wrapper positioned absolutely relative to the section (shifted to the right) */}
      <div
        className="hidden lg:block"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          right: 'clamp(0.5rem, 2vw, 2rem)', // Shifted to right by few size
          width: '320px',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'sticky',
            top: 0,
            height: '100vh',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'flex-end',
          }}
        >
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'flex-end',
            }}
          >
            <AvatarImage
              scene="scene3"
              alt="Venkatachalam S thinking"
              width={280}
              height={340}
              objectFit="contain"
              style={{
                height: '52vh',
                width: 'auto',
                maxWidth: 'none',
                objectPosition: 'bottom center',
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Content wrapper on the left - Restored to its exact previous position */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          minHeight: 'calc(100vh - 4rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
        }}
      >
        <div
          style={{
            maxWidth: '650px',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            textAlign: 'left',
            alignItems: 'flex-start',
            width: '100%',
          }}
        >
          {/* Heading */}
          <SectionTitle 
            subtitle="Every mission starts with a beginning." 
            style={{ marginBottom: '0.25rem', textAlign: 'left' }}
          >
            ORIGIN STATION
          </SectionTitle>

          {/* Bio Description */}
          <motion.p
            variants={animVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 'clamp(0.85rem, 1.8vw, 0.95rem)',
              color: 'rgba(255,255,255,0.6)',
              lineHeight: 1.6,
            }}
          >
            {about.description}
          </motion.p>

          {/* Stats Grid — exactly 2 rows (3 columns per row on desktop) */}
          <motion.div
            variants={isMobile ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '0.65rem',
              marginTop: '0.35rem',
              width: '100%',
            }}
            className="grid-cols-2 sm:grid-cols-3"
          >
            {about.stats.map((stat) => (
              <StatCard key={stat.id} stat={stat} />
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
