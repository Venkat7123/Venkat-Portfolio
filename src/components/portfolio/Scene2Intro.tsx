import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { AvatarImage } from '@/components/ui/AvatarImage';
import { Typewriter } from '@/components/ui/Typewriter';
import { PremiumButton } from '@/components/ui/PremiumButton';
import { ResumeModal } from '@/components/ui/ResumeModal';
import { ASSETS } from '@/data/assets';
import { usePortfolioData } from '@/contexts/PortfolioDataContext';
import { fadeInLeft, fadeInRight, staggerContainer } from '@/utils/animations';

export function Scene2Intro() {
  const { hero, socialLinks } = usePortfolioData();
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const scrollPos = useRef(0);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!hero) return null;

  const openResume = () => {
    // Open directly in new tab on mobile and tablet to avoid iframe PDF issues
    if (window.innerWidth < 1024) {
      window.open(ASSETS.resume, '_blank');
      return;
    }
    scrollPos.current = window.scrollY;
    setIsResumeOpen(true);
  };

  const github = socialLinks.find((s) => s.id === 'github');
  const linkedin = socialLinks.find((s) => s.id === 'linkedin');

  // Mobile-optimized lightweight animations
  const mobileTransition = { duration: 0.25, ease: 'easeOut' };
  const animVariant = (isMobile 
    ? { hidden: { opacity: 0, y: 15, x: 0 }, visible: { opacity: 1, y: 0, x: 0, transition: mobileTransition } }
    : fadeInLeft) as any;

  return (
    <>
      <section
        id="scene-2"
        aria-label="Introduction"
        className="mobile-section-padding"
        style={{
          minHeight: '100vh',
          width: '100%',
          position: 'relative',
          padding: '2rem clamp(1.5rem, 6vw, 6rem)',
        }}
      >
        {/* Sticky Avatar wrapper positioned absolutely relative to the section (flush to right boundary) */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            right: 'clamp(1.5rem, 6vw, 6rem)',
            width: '450px',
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
              }}
            >
              <AvatarImage
                scene="scene2"
                alt="Venkatachalam S with folded hands"
                width={450}
                height={550}
                objectFit="contain"
                eager
                style={{
                  height: '82vh',
                  width: 'auto',
                  maxWidth: '100%',
                  objectPosition: 'bottom center',
                  filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))',
                }}
              />
            </motion.div>
          </div>
        </div>

        {/* Content Wrapper - Centered 1200px (matches Scene 3 exactly) */}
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
              gap: '1.25rem',
              textAlign: 'left',
              alignItems: 'flex-start',
              width: '100%',
            }}
          >
            <motion.div
              variants={isMobile ? undefined : staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', width: '100%', alignItems: 'flex-start' }}
            >
              {/* Greeting */}
              <motion.div 
                variants={animVariant} 
                style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', width: '100%', alignItems: 'flex-start' }}
              >
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 'clamp(1rem, 2vw, 1.15rem)',
                    color: 'rgba(255,255,255,0.45)',
                    fontWeight: 500,
                  }}
                >
                  {hero.greeting}
                </p>
                <h1
                  style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
                    fontWeight: 700,
                    color: '#fff',
                    lineHeight: 1.1,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {hero.name}
                </h1>
              </motion.div>

              {/* Typewriter */}
              <motion.div variants={animVariant} style={{ minHeight: '2rem', width: '100%' }}>
                <Typewriter
                  roles={hero.roles}
                  style={{ fontSize: 'clamp(1rem, 3vw, 1.3rem)' }}
                />
              </motion.div>

              {/* Bio */}
              <motion.p
                variants={animVariant}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
                  color: 'rgba(255,255,255,0.55)',
                  lineHeight: 1.8,
                }}
              >
                {hero.bio}
              </motion.p>

              {/* Buttons row */}
              <motion.div
                variants={animVariant}
                style={{ 
                  display: 'flex', 
                  flexDirection: isMobile ? 'column' : 'row', 
                  gap: '0.75rem', 
                  marginTop: '0.25rem',
                  width: '100%',
                  alignItems: isMobile ? 'stretch' : 'center'
                }}
              >
                <PremiumButton
                  variant="primary"
                  onClick={openResume}
                  ariaLabel="View Resume"
                  icon={<span>📄</span>}
                  style={isMobile ? { width: '100%' } : {}}
                >
                  View Resume
                </PremiumButton>

                {github && (
                  <PremiumButton
                    variant="ghost"
                    href={github.url}
                    ariaLabel="Visit GitHub profile"
                    icon={<FaGithub size={15} />}
                    style={isMobile ? { width: '100%' } : {}}
                  >
                    GitHub
                  </PremiumButton>
                )}

                {linkedin && (
                  <PremiumButton
                    variant="ghost"
                    href={linkedin.url}
                    ariaLabel="Visit LinkedIn profile"
                    icon={<FaLinkedin size={15} />}
                    style={isMobile ? { width: '100%' } : {}}
                  >
                    LinkedIn
                  </PremiumButton>
                )}
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        scrollPosition={scrollPos.current}
      />
    </>
  );
}
