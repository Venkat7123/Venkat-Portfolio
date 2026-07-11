import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AvatarImage } from '@/components/ui/AvatarImage';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SkillChip } from '@/components/ui/SkillChip';
import { usePortfolioData } from '@/contexts/PortfolioDataContext';
import { skillCategories } from '@/data/skills';
import type { Skill, SkillCategory } from '@/types/portfolio';
import { fadeIn, fadeInLeft } from '@/utils/animations';

export function Scene4Skills() {
  const { skills } = usePortfolioData();
  const [isMobile, setIsMobile] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | null>(null);

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const skillsByCategory = skillCategories.reduce((acc, cat) => {
    acc[cat] = skills.filter(s => s.category === cat);
    return acc;
  }, {} as Record<SkillCategory, Skill[]>);

  const handleViewDetails = (skill: Skill) => {
    window.dispatchEvent(new CustomEvent('view-skill-detail', { detail: skill }));
  };

  // Mobile transitions Timing: 250ms max, 15px slide
  const mobileTransition = { duration: 0.25, ease: 'easeOut' };
  const animVariant = (isMobile
    ? { hidden: { opacity: 0, y: 15, x: 0 }, visible: { opacity: 1, y: 0, x: 0, transition: mobileTransition } }
    : fadeInLeft) as any;

  return (
    <section
      id="scene-4"
      aria-label="Skills"
      className="mobile-section-padding"
      style={{
        width: '100%',
        position: 'relative',
      }}
    >
      {/* Sticky Avatar wrapper positioned absolutely relative to the section (flush to bottom-left) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: '280px',
          zIndex: 0,
          pointerEvents: 'none',
        }}
        className="hidden lg:block"
      >
        <div
          style={{
            position: 'sticky',
            top: 0,
            height: '100vh',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'flex-start',
          }}
        >
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <AvatarImage
              scene="scene4"
              alt="Venkatachalam S with laptop"
              width={450}
              height={450}
              objectFit="contain"
              style={{
                height: '60vh',
                width: 'auto',
                objectPosition: 'bottom left',
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Content wrapper */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: isMobile ? 'center' : 'flex-end',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: isMobile ? '100%' : '900px',
            padding: isMobile ? '1.5rem 0' : '4rem clamp(1.5rem, 6vw, 6rem)',
            position: 'relative',
            zIndex: 10,
            textAlign: isMobile ? 'center' : 'left',
          }}
        >
          {/* Section Title */}
          <SectionTitle 
            subtitle="Technologies I work with" 
            style={{ marginBottom: isMobile ? '2.5rem' : '3.5rem', textAlign: isMobile ? 'center' : 'left' }}
          >
            TECH LABORATORY
          </SectionTitle>

          {/* STACKED LIST FLOW FOR ALL SCREENS */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '2.5rem',
              width: '100%',
            }}
          >
            {skillCategories.map((category, index) => {
              const catSkills = skillsByCategory[category as SkillCategory] || [];
              if (!catSkills.length) return null;

              return (
                <motion.div
                  key={category}
                  variants={fadeIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: index * 0.05 }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.25rem',
                    width: '100%',
                  }}
                >
                  <h3
                    style={{
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      color: '#d4af37',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      borderBottom: '1px solid rgba(212,175,55,0.15)',
                      paddingBottom: '0.5rem',
                    }}
                  >
                    {category}
                  </h3>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
                      gap: '0.85rem',
                      width: '100%',
                    }}
                  >
                    {catSkills.map((skill) => (
                      <SkillChip
                        key={skill.id}
                        skill={skill}
                        onClick={() => handleViewDetails(skill)}
                      />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
