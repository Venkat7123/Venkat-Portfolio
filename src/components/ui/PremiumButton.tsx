import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PremiumButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'ghost';
  icon?: ReactNode;
  disabled?: boolean;
  type?: 'button' | 'submit';
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const baseStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  padding: '0.65rem 1.4rem',
  borderRadius: '8px',
  fontFamily: 'Inter, sans-serif',
  fontSize: '0.875rem',
  fontWeight: 500,
  letterSpacing: '0.04em',
  cursor: 'none',
  border: '1px solid transparent',
  textDecoration: 'none',
  transition: 'all 0.3s ease',
  outline: 'none',
  whiteSpace: 'nowrap',
};

const primaryStyle: React.CSSProperties = {
  ...baseStyle,
  background: 'linear-gradient(135deg, #d4af37, #f0d060)',
  color: '#0a0a0f',
  borderColor: 'transparent',
};

const ghostStyle: React.CSSProperties = {
  ...baseStyle,
  background: 'rgba(212,175,55,0.08)',
  color: '#d4af37',
  borderColor: 'rgba(212,175,55,0.3)',
};

export function PremiumButton({
  children,
  onClick,
  href,
  variant = 'ghost',
  icon,
  disabled,
  type = 'button',
  ariaLabel,
  style: styleProp,
}: PremiumButtonProps) {
  const style = variant === 'primary' ? primaryStyle : ghostStyle;

  const hoverAnim = disabled
    ? {}
    : {
        y: -3,
        boxShadow: '0 6px 24px rgba(212,175,55,0.3), 0 0 12px rgba(212,175,55,0.15)',
      };
  const tapAnim = disabled ? {} : { y: 0, scale: 0.98 };

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{ ...style, ...styleProp, opacity: disabled ? 0.5 : 1 }}
        aria-label={ariaLabel}
        whileHover={hoverAnim}
        whileTap={tapAnim}
        data-cursor="pointer"
      >
        {icon && <span aria-hidden="true">{icon}</span>}
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ ...style, ...styleProp, opacity: disabled ? 0.5 : 1 }}
      aria-label={ariaLabel}
      whileHover={hoverAnim}
      whileTap={tapAnim}
      data-cursor="pointer"
    >
      {icon && <span aria-hidden="true">{icon}</span>}
      {children}
    </motion.button>
  );
}
