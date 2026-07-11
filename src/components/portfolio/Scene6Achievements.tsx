import { useState, useEffect } from 'react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { usePortfolioData } from '@/contexts/PortfolioDataContext';
import { AchievementCard } from '@/components/ui/AchievementCard';

export function Scene6Achievements() {
  const { achievements } = usePortfolioData();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <section
      id="scene-6"
      aria-label="Achievements and Highlights"
      className="mobile-section-padding"
      style={{
        width: '100%',
        position: 'relative',
        padding: '0 clamp(1.5rem, 6vw, 0rem) 4rem',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          paddingTop: isMobile ? '2rem' : '4rem',
        }}
      >
        <div style={{ textAlign: isMobile ? 'center' : 'left', marginBottom: '2.5rem' }}>
          <SectionTitle
            subtitle="Milestones, certifications, and moments that shaped my journey"
            style={{ marginBottom: '1.5rem' }}
          >
            HALL OF ACHIEVEMENTS
          </SectionTitle>
        </div>

        {/* Grid of Cards */}
        <div
          style={{
            display: 'grid',
            gap: '1.5rem',
            width: '100%',
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
          aria-label="Achievements"
        >
          {achievements.map((achievement, index) => (
            <div
              key={achievement.id}
              role="listitem"
              style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
            >
              <AchievementCard achievement={achievement} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
