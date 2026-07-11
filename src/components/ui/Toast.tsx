import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastData {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastProps {
  toasts: ToastData[];
  onDismiss: (id: string) => void;
}

const typeStyles: Record<ToastType, { border: string; icon: string; iconColor: string }> = {
  success: { border: 'rgba(74,222,128,0.35)', icon: '✓', iconColor: '#4ade80' },
  error: { border: 'rgba(248,113,113,0.35)', icon: '✕', iconColor: '#f87171' },
  info: { border: 'rgba(212,175,55,0.35)', icon: 'ℹ', iconColor: '#d4af37' },
};

export function Toast({ toasts, onDismiss }: ToastProps) {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 900,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        pointerEvents: 'none',
      }}
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const s = typeStyles[toast.type];
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 60, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.9 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              style={{
                background: 'rgba(10,10,15,0.95)',
                backdropFilter: 'blur(12px)',
                border: `1px solid ${s.border}`,
                borderRadius: '10px',
                padding: '0.75rem 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                minWidth: '260px',
                maxWidth: '320px',
                pointerEvents: 'auto',
                boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
              }}
              role="alert"
            >
              <span
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  background: `${s.iconColor}18`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.65rem',
                  color: s.iconColor,
                  flexShrink: 0,
                }}
              >
                {s.icon}
              </span>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.82rem',
                  color: 'rgba(255,255,255,0.8)',
                  flex: 1,
                  lineHeight: 1.4,
                }}
              >
                {toast.message}
              </p>
              <button
                onClick={() => onDismiss(toast.id)}
                aria-label="Dismiss notification"
                data-cursor="pointer"
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'rgba(255,255,255,0.3)',
                  fontSize: '0.9rem',
                  cursor: 'none',
                  padding: '0.1rem',
                  flexShrink: 0,
                  lineHeight: 1,
                }}
              >
                ×
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
