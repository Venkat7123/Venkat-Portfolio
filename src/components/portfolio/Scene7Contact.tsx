import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import { AvatarImage } from '@/components/ui/AvatarImage';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { PremiumButton } from '@/components/ui/PremiumButton';
import { usePortfolioData } from '@/contexts/PortfolioDataContext';
import { fadeInUp, fadeInRight } from '@/utils/animations';

const GOLD = '#d4af37';

export function Scene7Contact() {
  const { contact, socialLinks } = usePortfolioData();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!contact) return null;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.location)}`;

  const infoItems = [
    {
      icon: <MdEmail size={22} />,
      label: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
      description: 'Drop me a line',
      external: false,
    },
    {
      icon: <MdPhone size={22} />,
      label: 'Phone',
      value: contact.phone,
      href: `tel:${contact.phone}`,
      description: 'Call or WhatsApp',
      external: false,
    },
    {
      icon: <MdLocationOn size={22} />,
      label: 'Location',
      value: contact.location,
      href: mapsUrl,
      description: 'Find me on Maps',
      external: true,
    },
    {
      icon: <span style={{ fontSize: '1.1rem', lineHeight: 1 }}>🟢</span>,
      label: 'Availability',
      value: contact.availability,
      href: null,
      description: 'Current status',
      external: false,
    },
  ];

  // Mobile transitions Timing: 250ms max, 15px slide
  const mobileTransition = { duration: 0.25, ease: 'easeOut' };
  const animVariant = (isMobile
    ? { hidden: { opacity: 0, y: 15, x: 0 }, visible: { opacity: 1, y: 0, x: 0, transition: mobileTransition } }
    : fadeInUp) as any;

  return (
    <section
      id="scene-7"
      aria-label="Contact Me"
      className="mobile-section-padding"
      style={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Full-screen Avatar — only visible on desktop */}
      <div
        className="hidden lg:flex"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          alignItems: 'flex-end',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <AvatarImage
          scene="scene7"
          alt=""
          width={800}
          height={800}
          objectFit="contain"
          style={{
            width: 'auto',
            height: '90vh',
            maxWidth: '100%',
            objectPosition: 'bottom center',
          }}
        />
      </div>

      {/* Radial vignette */}
      {!isMobile && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            background:
              'radial-gradient(ellipse 60% 80% at 50% 50%, transparent 25%, rgba(6,6,10,0.70) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Foreground content — centered over the avatar */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '1100px',
          margin: '0 auto',
          padding: isMobile ? '0 1rem' : '0 clamp(1.5rem, 6vw, 5rem)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Title */}
        <motion.div
          variants={animVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          style={{ width: '100%', maxWidth: '520px', marginBottom: isMobile ? '1.5rem' : '2rem', textAlign: 'center' }}
        >
          <SectionTitle subtitle="Let's connect — I'm always open to new opportunities.">
            COMMUNICATION CENTER
          </SectionTitle>
        </motion.div>

        {isMobile ? (
          /* MOBILE FLOATING CONTACT CARDS IN GRID */
          <div style={{ width: '100%' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '0.85rem',
                width: '100%',
              }}
            >
              {infoItems.map((item, idx) => {
                const isTap = !!item.href;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.25, ease: 'easeOut', delay: idx * 0.05 }}
                    whileTap={isTap ? { scale: 0.96 } : undefined}
                    style={{ width: '100%' }}
                  >
                    {isTap ? (
                      <a
                        href={item.href}
                        {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          textAlign: 'center',
                          padding: '1.25rem 0.5rem',
                          background: 'rgba(8,8,14,0.72)',
                          backdropFilter: 'blur(18px)',
                          WebkitBackdropFilter: 'blur(18px)',
                          border: '1px solid rgba(212,175,55,0.22)',
                          borderRadius: '16px',
                          textDecoration: 'none',
                          cursor: 'pointer',
                          boxShadow: '0 4px 18px rgba(0,0,0,0.5)',
                          gap: '0.45rem',
                        }}
                      >
                        <span style={{ fontSize: '1.6rem', color: GOLD }}>{item.icon}</span>
                        <span
                          style={{
                            fontFamily: 'Space Grotesk, sans-serif',
                            fontSize: '0.82rem',
                            fontWeight: 600,
                            color: '#fff',
                          }}
                        >
                          {item.label}
                        </span>
                        <span
                          style={{
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.68rem',
                            color: 'rgba(255,255,255,0.5)',
                            wordBreak: 'break-all',
                            padding: '0 0.25rem',
                          }}
                        >
                          {item.value}
                        </span>
                      </a>
                    ) : (
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          textAlign: 'center',
                          padding: '1.25rem 0.5rem',
                          background: 'rgba(8,8,14,0.72)',
                          backdropFilter: 'blur(18px)',
                          WebkitBackdropFilter: 'blur(18px)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          borderRadius: '16px',
                          boxShadow: '0 4px 18px rgba(0,0,0,0.4)',
                          gap: '0.45rem',
                        }}
                      >
                        <span style={{ fontSize: '1.5rem', color: GOLD }}>{item.icon}</span>
                        <span
                          style={{
                            fontFamily: 'Space Grotesk, sans-serif',
                            fontSize: '0.82rem',
                            fontWeight: 600,
                            color: '#fff',
                          }}
                        >
                          {item.label}
                        </span>
                        <span
                          style={{
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.68rem',
                            color: 'rgba(255,255,255,0.5)',
                            wordBreak: 'break-all',
                            padding: '0 0.25rem',
                          }}
                        >
                          {item.value}
                        </span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

          </div>
        ) : (
          /* DESKTOP LIST VIEW */
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1rem',
              width: '100%',
              maxWidth: '640px',
            }}
          >
            {infoItems.map((item, idx) => {
              const cardStyle: React.CSSProperties = {
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1rem 1.25rem',
                background: 'rgba(8,8,14,0.72)',
                backdropFilter: 'blur(18px)',
                WebkitBackdropFilter: 'blur(18px)',
                border: '1px solid rgba(212,175,55,0.18)',
                borderRadius: '14px',
                textDecoration: 'none',
                cursor: item.href ? 'pointer' : 'default',
                transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',
                boxShadow: '0 4px 24px rgba(0,0,0,0.45)',
              };
              const onEnter = (e: React.MouseEvent<HTMLElement>) => {
                if (!item.href) return;
                const el = e.currentTarget;
                el.style.borderColor = 'rgba(212,175,55,0.55)';
                el.style.boxShadow = '0 0 24px rgba(212,175,55,0.15), 0 8px 32px rgba(0,0,0,0.6)';
                el.style.transform = 'translateX(-4px)';
              };
              const onLeave = (e: React.MouseEvent<HTMLElement>) => {
                const el = e.currentTarget;
                el.style.borderColor = 'rgba(212,175,55,0.18)';
                el.style.boxShadow = '0 4px 24px rgba(0,0,0,0.45)';
                el.style.transform = 'translateX(0)';
              };

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      style={cardStyle}
                      onMouseEnter={onEnter}
                      onMouseLeave={onLeave}
                    >
                      {/* Icon bubble */}
                      <span
                        aria-hidden="true"
                        style={{
                          flexShrink: 0,
                          width: 44,
                          height: 44,
                          borderRadius: '50%',
                          background: 'rgba(212,175,55,0.1)',
                          border: '1px solid rgba(212,175,55,0.25)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: GOLD,
                        }}
                      >
                        {item.icon}
                      </span>

                      {/* Text */}
                      <div style={{ minWidth: 0 }}>
                        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '0.15rem' }}>
                          {item.label}
                        </p>
                        <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.9rem', fontWeight: 600, color: GOLD, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.value}
                        </p>
                        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.68rem', color: 'rgba(255,255,255,0.3)', marginTop: '0.05rem' }}>
                          {item.description}
                        </p>
                      </div>

                      {/* Arrow indicator */}
                      <span aria-hidden="true" style={{ marginLeft: 'auto', flexShrink: 0, fontSize: '1rem', color: 'rgba(212,175,55,0.45)' }}>
                        ↗
                      </span>
                    </a>
                  ) : (
                    <div
                      style={cardStyle}
                      onMouseEnter={onEnter}
                      onMouseLeave={onLeave}
                    >
                      {/* Icon bubble */}
                      <span
                        aria-hidden="true"
                        style={{
                          flexShrink: 0,
                          width: 44,
                          height: 44,
                          borderRadius: '50%',
                          background: 'rgba(212,175,55,0.1)',
                          border: '1px solid rgba(212,175,55,0.25)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: GOLD,
                        }}
                      >
                        {item.icon}
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '0.15rem' }}>
                          {item.label}
                        </p>
                        <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.9rem', fontWeight: 600, color: '#fff' }}>
                          {item.value}
                        </p>
                        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.68rem', color: 'rgba(255,255,255,0.3)', marginTop: '0.05rem' }}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}
