import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionTitleProps {
  children: ReactNode;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  style?: React.CSSProperties;
}

export function SectionTitle({ children, subtitle, align = 'left', style = {} }: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        textAlign: align,
        marginBottom: '2.5rem',
        ...style,
      }}
    >
      <h2
        style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
          fontWeight: 700,
          color: '#fff',
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
        }}
      >
        {children}
      </h2>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: '3rem' }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
        style={{
          height: '2px',
          background: align === 'right' 
            ? 'linear-gradient(270deg, #d4af37, transparent)'
            : 'linear-gradient(90deg, #d4af37, transparent)',
          marginTop: '0.75rem',
          marginLeft: align === 'left' ? 0 : 'auto',
          marginRight: align === 'right' ? 0 : 'auto',
          borderRadius: '1px',
        }}
      />
      {subtitle && (
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.9rem',
            color: 'rgba(255,255,255,0.45)',
            marginTop: '0.75rem',
            lineHeight: 1.6,
          }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
