import { useRef, useState } from 'react';
import { usePortfolioData } from '@/contexts/PortfolioDataContext';

export function VideoBackground() {
  const { assets, settings } = usePortfolioData();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);

  const overlayOpacity = settings?.videoOverlayOpacity ?? 0.38;
  const videoSrc = assets?.videoBackgroundUrl ?? '/videobg.mp4';

  return (
    <>
      {/* Fixed video background — never remounts */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -2,
          overflow: 'hidden',
        }}
        aria-hidden="true"
      >
        {!videoError ? (
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setVideoError(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        ) : (
          // Fallback gradient when video fails to load
          <div
            style={{
              width: '100%',
              height: '100%',
              background: 'radial-gradient(ellipse at 50% 50%, #1a1a2e 0%, #0a0a0f 100%)',
            }}
          />
        )}
      </div>

      {/* Dark overlay for readability */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -1,
          backgroundColor: `rgba(0, 0, 0, ${overlayOpacity})`,
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />
    </>
  );
}
