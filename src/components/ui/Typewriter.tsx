import { motion } from 'framer-motion';
import { useTypewriter } from '@/hooks/useTypewriter';

interface TypewriterProps {
  roles: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  style?: React.CSSProperties;
}

export function Typewriter({
  roles,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseDuration = 1800,
  style = {},
}: TypewriterProps) {
  const { displayText, isTyping } = useTypewriter({
    roles,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
  });

  return (
    <span
      style={{
        fontFamily: 'Space Grotesk, sans-serif',
        color: '#d4af37',
        fontWeight: 600,
        ...style,
      }}
      aria-label={`Current role: ${displayText}`}
    >
      {displayText}
      {/* Blinking cursor */}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
        style={{ marginLeft: '2px', color: '#f0d060' }}
        aria-hidden="true"
      >
        |
      </motion.span>
    </span>
  );
}
