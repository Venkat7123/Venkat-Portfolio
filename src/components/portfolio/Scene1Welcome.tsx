import { motion } from 'framer-motion';
import { AvatarImage } from '@/components/ui/AvatarImage';
import { scaleIn, fadeInUp } from '@/utils/animations';

export function Scene1Welcome() {
  return (
    <section
      id="scene-1"
      aria-label="Welcome"
      className="flex flex-col items-start md:items-center justify-center text-left md:text-center"
      style={{
        height: '100vh',
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
        padding: '0 1.5rem',
      }}
    >
      {/* Centered Avatar covering full height, not cropped */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <AvatarImage
          scene="scene1"
          alt="Venkatachalam S waving"
          width={800}
          height={800}
          objectFit="contain"
          eager
          style={{
            width: 'auto',
            height: '100vh',
            maxWidth: '100%',
            objectPosition: 'bottom center',
          }}
        />
      </div>

      {/* Centered Text Content Overlayed above the avatar */}
      <div
        className="flex flex-col items-start md:items-center text-left md:text-center"
        style={{
          position: 'relative',
          zIndex: 10,
          padding: '2rem 0',
          maxWidth: '1000px',
          gap: '1rem',
        }}
      >
        <motion.h1
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(1.8rem, 5vw, 3.8rem)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            color: '#fff',
            textShadow: '0 2px 25px rgba(0,0,0,0.9)',
          }}
        >
          <span
            style={{
              background: 'linear-gradient(135deg, #d4af37, #f0d060)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              display: 'inline-block',
            }}
            className="text-glow"
          >
            WELCOME TO MY PORTFOLIO
          </span>
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.7 }}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(0.85rem, 2vw, 1.05rem)',
            color: '#f0d060',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            fontWeight: 500,
            textShadow: '0 2px 10px rgba(0,0,0,0.6)',
          }}
        >
          Explore My Universe
        </motion.p>
      </div>

      {/* Simple Centered Arrow Down Indicator */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 1 }}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '46.5%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
          zIndex: 15,
        }}
        aria-label="Scroll down to begin"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            cursor: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          data-cursor="pointer"
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#d4af37"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              filter: 'drop-shadow(0px 2px 5px rgba(0,0,0,0.5))',
            }}
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="19 12 12 19 5 12" />
          </svg>
        </motion.div>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.72rem',
            color: '#d4af37',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            fontWeight: 600,
            textShadow: '0 2px 6px rgba(0,0,0,0.9)',
          }}
        >
          SCROLL DOWN
        </span>
      </motion.div>
    </section>
  );
}
