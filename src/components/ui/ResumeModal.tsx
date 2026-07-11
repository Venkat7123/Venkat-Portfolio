import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ASSETS } from '@/data/assets';
import { usePortfolioData } from '@/contexts/PortfolioDataContext';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  scrollPosition: number;
}

export function ResumeModal({ isOpen, onClose, scrollPosition }: ResumeModalProps) {
  const [pdfError, setPdfError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const { assets } = usePortfolioData();
  const resumeUrl = assets?.resumeUrl || ASSETS.resume;

  // Restore scroll position on close
  useEffect(() => {
    if (!isOpen) {
      window.scrollTo({ top: scrollPosition, behavior: 'instant' });
    }
  }, [isOpen, scrollPosition]);

  // Prevent body scroll while modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.75)',
              backdropFilter: 'blur(6px)',
              zIndex: 500,
            }}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.95, x: "-50%", y: "-45%" }}
            animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
            exit={{ opacity: 0, scale: 0.95, x: "-50%", y: "-45%" }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            role="dialog"
            aria-label="Resume Preview"
            aria-modal="true"
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              zIndex: 501,
              width: 'min(90vw, 860px)',
              height: 'min(90vh, 700px)',
              background: 'rgba(10,10,15,0.97)',
              border: '1px solid rgba(212,175,55,0.2)',
              borderRadius: '16px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              boxShadow: '0 20px 80px rgba(0,0,0,0.6), 0 0 40px rgba(212,175,55,0.08)',
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.875rem 1.25rem',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#d4af37',
                  letterSpacing: '0.05em',
                }}
              >
                📄 Resume Preview
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {/* Download */}
                <a
                  href={resumeUrl}
                  download="Venkatachalam_S-Resume.pdf"
                  aria-label="Download Resume"
                  data-cursor="pointer"
                  style={{
                    ...controlBtnStyle,
                    textDecoration: 'none',
                    fontSize: '0.7rem',
                    padding: '0.3rem 0.7rem',
                  }}
                  title="Download"
                >
                  ↓ Download
                </a>

                {/* Close */}
                <button
                  onClick={onClose}
                  aria-label="Close resume modal"
                  data-cursor="pointer"
                  style={{ ...controlBtnStyle, marginLeft: '0.25rem', fontSize: '1rem' }}
                  title="Close"
                >
                  ×
                </button>
              </div>
            </div>

            {/* PDF viewer */}
            <div
              style={{
                flex: 1,
                overflow: 'auto',
                background: '#1a1a1a',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'center',
                padding: '1rem',
              }}
            >
              {pdfError ? (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '1rem',
                    height: '100%',
                    color: 'rgba(255,255,255,0.4)',
                    fontFamily: 'Inter, sans-serif',
                    textAlign: 'center',
                    padding: '2rem',
                  }}
                >
                  <span style={{ fontSize: '2rem' }}>📋</span>
                  <p>Resume preview is unavailable.</p>
                  <a
                    href={resumeUrl}
                    download
                    style={{ color: '#d4af37', textDecoration: 'underline', fontSize: '0.85rem' }}
                  >
                    Download PDF instead
                  </a>
                </div>
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '8px',
                    overflow: 'hidden',
                  }}
                >
                  <iframe
                    ref={iframeRef}
                    src={`${resumeUrl}#view=FitH`}
                    title="Resume PDF"
                    width="100%"
                    height="100%"
                    style={{ border: 'none', minHeight: '600px', background: '#fff' }}
                    onError={() => setPdfError(true)}
                  />
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

const controlBtnStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '6px',
  color: 'rgba(255,255,255,0.6)',
  fontFamily: 'Inter, sans-serif',
  fontSize: '0.85rem',
  padding: '0.3rem 0.5rem',
  cursor: 'none',
  transition: 'all 0.2s ease',
  lineHeight: 1,
};
