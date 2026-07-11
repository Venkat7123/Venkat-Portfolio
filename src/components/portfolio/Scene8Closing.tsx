import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { AvatarImage } from '@/components/ui/AvatarImage';
import { usePortfolioData } from '@/contexts/PortfolioDataContext';
import { scaleIn, fadeInUp, staggerContainer } from '@/utils/animations';

const SiLeetcode = ({ size = '1em', ...props }: any) => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" role="img" viewBox="0 0 24 24" width={size} height={size} {...props} xmlns="http://www.w3.org/2000/svg">
    <title>LeetCode</title>
    <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.445-1.337l2.467-2.503c.516-.514.498-1.366-.037-1.901-.535-.535-1.387-.552-1.902-.038l-10.1 10.101c-.981.982-1.494 2.337-1.494 3.835 0 1.498.513 2.895 1.494 3.875l4.347 4.361c.981.979 2.337 1.452 3.834 1.452s2.853-.473 3.835-1.452l2.609-2.636c.514-.516.498-1.366-.037-1.901-.536-.535-1.387-.552-1.902-.038zM20.811 13.01H10.666c-.702 0-1.27.604-1.27 1.346s.568 1.346 1.27 1.346h10.145c.701 0 1.27-.604 1.27-1.346s-.569-1.346-1.27-1.346z"/>
  </svg>
);

const ICON_MAP: Record<string, React.ElementType> = {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  MdEmail,
  SiLeetcode,
};

export function Scene8Closing() {
  const { socialLinks, settings } = usePortfolioData();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const footerTechChips = settings?.footerTechChips ?? ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'];

  // Mobile transitions Timing: 250ms max, 15px slide
  const mobileTransition = { duration: 0.25, ease: 'easeOut' };
  const animVariant = (isMobile
    ? { hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: mobileTransition } }
    : fadeInUp) as any;

  if (isMobile) {
    return (
      <section
        id="scene-8"
        aria-label="Closing"
        className="mobile-section-padding"
        style={{
          minHeight: '100vh',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          position: 'relative',
          padding: '2rem 1.5rem',
        }}
      >
        {/* Sequential Mobile Layout */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.25rem',
            width: '100%',
            maxWidth: '500px',
            zIndex: 10,
          }}
        >

          {/* MISSION COMPLETE */}
          <motion.p
            variants={animVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '1.2rem',
              fontWeight: 600,
              color: '#f0d060',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              margin: '0.1rem 0 0.25rem',
            }}
          >
            MISSION COMPLETE
          </motion.p>

          {/* Avatar Image 8 in the middle of flow */}
          <motion.div
            variants={animVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{
              height: '35vh',
              width: 'auto',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              pointerEvents: 'none',
              margin: '1rem 0',
            }}
          >
            <AvatarImage
              scene="scene8"
              alt="Venkatachalam S in victory pose"
              width={260}
              height={260}
              objectFit="contain"
              style={{
                height: '100%',
                width: 'auto',
              }}
            />
          </motion.div>

          {/* Thank You For Exploring My Universe */}
          <motion.p
            variants={animVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.95rem',
              color: 'rgba(255,255,255,0.85)',
            }}
          >
            Thank You For Exploring My Universe
          </motion.p>

          {/* Until Our Next Mission */}
          <motion.p
            variants={animVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8rem',
              color: 'rgba(255,255,255,0.45)',
              fontStyle: 'italic',
            }}
          >
            Until Our Next Mission
          </motion.p>

          {/* Social icons */}
          <motion.div
            variants={isMobile ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '0.5rem', flexWrap: 'wrap' }}
          >
            {socialLinks.map((link) => {
              const Icon = ICON_MAP[link.icon];
              return (
                <motion.a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  variants={isMobile ? animVariant : scaleIn}
                  whileTap={{ scale: 0.94 }}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'rgba(255,255,255,0.6)',
                    textDecoration: 'none',
                  }}
                >
                  {Icon && <Icon size={18} aria-hidden="true" />}
                </motion.a>
              );
            })}
          </motion.div>

          <motion.p
            variants={isMobile ? animVariant : scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.75rem',
              color: 'rgba(255,255,255,0.4)',
              marginTop: '1.5rem',
            }}
          >
            Made with ❤️ by Venkat
          </motion.p>
        </div>
      </section>
    );
  }

  // Desktop layout (Exactly Unchanged)
  return (
    <section
      id="scene-8"
      aria-label="Closing"
      style={{
        height: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Centered Avatar covering full height, not cropped (contain) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <AvatarImage
          scene="scene8"
          alt="Venkatachalam S in victory pose"
          width={800}
          height={800}
          objectFit="contain"
          style={{
            width: 'auto',
            height: '85vh',
            maxWidth: '100%',
          }}
        />
      </div>

      {/* Content wrapper centered over the avatar */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.25rem',
          padding: '2rem',
          maxWidth: '800px',
        }}
      >
        
        {/* MISSION COMPLETE */}
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
            fontWeight: 600,
            color: '#f0d060',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            textShadow: '0 2px 5px rgba(0,0,0,0.5)',
            margin: '0.25rem 0 0.5rem',
          }}
        >
          MISSION COMPLETE
        </motion.p>

        {/* Thank You For Exploring My Universe */}
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(0.9rem, 2vw, 1.15rem)',
            color: 'rgba(255,255,255,0.85)',
            textShadow: '0 2px 5px rgba(0,0,0,0.5)',
          }}
        >
          Thank You For Exploring My Universe
        </motion.p>

        {/* Until Our Next Mission */}
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(0.8rem, 1.8vw, 0.95rem)',
            color: 'rgba(255,255,255,0.45)',
            fontStyle: 'italic',
            textShadow: '0 2px 5px rgba(0,0,0,0.5)',
          }}
        >
          Until Our Next Mission
        </motion.p>

        {/* Social icons */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', marginTop: '0.5rem' }}
        >
          {socialLinks.map((link) => {
            const Icon = ICON_MAP[link.icon];
            return (
              <motion.a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                data-cursor="pointer"
                variants={scaleIn}
                whileHover={{
                  scale: 1.15,
                  color: '#d4af37',
                  boxShadow: '0 0 20px rgba(212,175,55,0.3)',
                }}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'rgba(255,255,255,0.6)',
                  textDecoration: 'none',
                  cursor: 'none',
                }}
              >
                {Icon && <Icon size={20} aria-hidden="true" />}
              </motion.a>
            );
          })}
          </motion.div>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8rem',
              color: 'rgba(255,255,255,0.4)',
              marginTop: '2rem',
              letterSpacing: '0.05em',
              textShadow: '0 2px 5px rgba(0,0,0,0.5)',
            }}
          >
            Made with ❤️ by Venkat
          </motion.p>
      </div>
    </section>
  );
}
