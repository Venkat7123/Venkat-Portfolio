import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { useCountUp } from '@/hooks/useCountUp';
import type { Stat } from '@/data/about';

interface StatCardProps {
  stat: Stat;
}

export function StatCard({ stat }: StatCardProps) {
  const { ref, inView } = useInView(0.3, true);
  const count = useCountUp(stat.value, 1600, inView);

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(212,175,55,0.15)',
        borderRadius: '12px',
        padding: '0.85rem 0.5rem',
        textAlign: 'center',
        transition: 'border-color 0.3s ease',
      }}
      whileHover={{
        borderColor: 'rgba(212,175,55,0.4)',
        boxShadow: '0 4px 20px rgba(212,175,55,0.1)',
        y: -2,
      }}
      data-cursor="pointer"
    >
      <div style={{ fontSize: '1.8rem', marginBottom: '0.35rem' }} aria-hidden="true">
        {stat.icon}
      </div>
      <div
        style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 'clamp(1.2rem, 3.2vw, 1.6rem)',
          fontWeight: 700,
          color: '#d4af37',
          lineHeight: 1,
        }}
        aria-label={`${stat.value}${stat.suffix} ${stat.label}`}
      >
        {count}
        {stat.suffix}
      </div>
      <div
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.7rem',
          color: 'rgba(255,255,255,0.5)',
          marginTop: '0.25rem',
          letterSpacing: '0.05em',
        }}
      >
        {stat.label}
      </div>
    </motion.div>
  );
}
