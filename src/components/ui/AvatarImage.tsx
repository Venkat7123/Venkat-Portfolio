import { useState } from 'react';
import { ASSETS } from '@/data/assets';
import type { AvatarScene } from '@/data/assets';
import { usePortfolioData } from '@/contexts/PortfolioDataContext';

interface AvatarImageProps {
  scene: AvatarScene;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
  eager?: boolean;
  objectFit?: 'contain' | 'cover' | 'fill' | 'none';
}

const INITIALS: Record<AvatarScene, string> = {
  scene1: 'V1',
  scene2: 'V2',
  scene3: 'V3',
  scene4: 'V4',
  scene5: 'V5',
  scene6: 'V6',
  scene7: 'V7',
  scene8: 'V8',
};

export function AvatarImage({
  scene,
  alt,
  width = 400,
  height = 500,
  className = '',
  style = {},
  eager = false,
  objectFit = 'contain',
}: AvatarImageProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const { assets } = usePortfolioData();
  const src = assets?.avatarUrls?.[scene] || ASSETS.avatars[scene];

  // Extract objectPosition from parent style to apply it to the inner img tag
  const { objectPosition, ...wrapperStyle } = style;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        maxWidth: '100%',
        ...wrapperStyle,
      }}
      className={className}
    >
      {/* Skeleton */}
      {status === 'loading' && (
        <div
          className="skeleton"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '20px',
          }}
        />
      )}

      {/* Fallback monogram */}
      {status === 'error' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '20px',
            background: 'rgba(212,175,55,0.05)',
            border: '1px solid rgba(212,175,55,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '3rem',
            color: 'rgba(212,175,55,0.4)',
            letterSpacing: '0.1em',
          }}
        >
          {INITIALS[scene]}
        </div>
      )}

      {/* Actual image */}
      {status !== 'error' && (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: objectFit,
            objectPosition: objectPosition || 'center',
            opacity: status === 'loaded' ? 1 : 0,
            transition: 'opacity 0.5s ease',
            display: 'block',
          }}
          decoding="async"
        />
      )}
    </div>
  );
}
