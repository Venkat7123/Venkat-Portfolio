import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SkillIcon } from '@/components/ui/SkillIcon';
import { SectionTitle } from '@/components/ui/SectionTitle';
import type { Skill, Project, Achievement } from '@/types/portfolio';
import { usePortfolioData } from '@/contexts/PortfolioDataContext';

const typeColors: Record<string, { bg: string; text: string; dot: string }> = {
  Certificate: { bg: 'rgba(96,165,250,0.1)', text: '#60a5fa', dot: '#60a5fa' },
  Badge: { bg: 'rgba(212,175,55,0.1)', text: '#d4af37', dot: '#d4af37' },
  Award: { bg: 'rgba(240,208,96,0.1)', text: '#f0d060', dot: '#f0d060' },
  Leadership: { bg: 'rgba(167,139,250,0.1)', text: '#a78bfa', dot: '#a78bfa' },
  Hackathon: { bg: 'rgba(244,114,182,0.1)', text: '#f472b6', dot: '#f472b6' },
};

function SimpleProjectCard({ project, index, highlightedTech }: { project: Project; index: number; highlightedTech?: string }) {
  const [imgError, setImgError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    const event = new CustomEvent('view-project-detail', { detail: project });
    window.dispatchEvent(event);
  };

  return (
    <motion.article
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -6, scale: 1.01 }}
        className="flex flex-col sm:flex-row h-auto sm:h-[160px] w-full cursor-pointer overflow-hidden"
        style={{
          background: isHovered ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.04)',
          backdropFilter: 'blur(8px)',
          border: isHovered ? '1px solid rgba(212,175,55,0.4)' : '1px solid rgba(255,255,255,0.08)',
          boxShadow: isHovered ? '0 12px 24px rgba(212,175,55,0.1)' : '0 4px 12px rgba(0,0,0,0.2)',
          borderRadius: '12px',
          transition: 'border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
      }}
    >
      <div
        className="w-full sm:w-[200px] h-[160px] sm:h-full shrink-0 relative overflow-hidden bg-black/20"
      >
        {!imgError ? (
          <img
            src={project.thumbnail}
            alt={`${project.title} thumbnail`}
            loading="lazy"
            onError={() => setImgError(true)}
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              transform: isHovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 0.3s ease'
            }}
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '1.5rem',
              fontWeight: 700,
              color: 'rgba(212,175,55,0.2)',
            }}
          >
            {project.title.slice(0, 2).toUpperCase()}
          </div>
        )}
      </div>

      <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.4rem', minWidth: 0 }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.95rem', fontWeight: 600, color: '#fff', margin: 0 }}>
              {project.title}
            </h3>
            <span
              style={{
                fontSize: '0.6rem',
                padding: '0.15rem 0.4rem',
                borderRadius: '12px',
                background: 'rgba(74,222,128,0.1)',
                color: '#4ade80',
                border: '1px solid rgba(74,222,128,0.2)',
                fontWeight: 500
              }}
            >
              {project.status}
            </span>
          </div>

          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.75rem',
              color: 'rgba(255,255,255,0.5)',
              lineHeight: '1.4',
              height: '2.8rem',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              marginTop: '0.2rem',
              marginBottom: 0
            }}
          >
            {project.description}
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', overflow: 'hidden', height: '1.5rem', flex: 1 }}>
            {project.techStack.slice(0, 4).map((tech) => {
              const isHighlighted = highlightedTech && tech.toLowerCase() === highlightedTech.toLowerCase();
              return (
                <span
                  key={tech}
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.58rem',
                    color: isHighlighted ? '#000' : 'rgba(212,175,55,0.7)',
                    background: isHighlighted ? '#d4af37' : 'rgba(212,175,55,0.07)',
                    border: isHighlighted ? '1px solid #d4af37' : '1px solid rgba(212,175,55,0.15)',
                    borderRadius: '4px',
                    padding: '0.1rem 0.35rem',
                  }}
                >
                  {tech}
                </span>
              );
            })}
          </div>

          {project.githubUrl && project.githubUrl !== '#' && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                padding: '0.25rem 0.6rem',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '4px',
                fontSize: '0.7rem',
                color: 'rgba(255,255,255,0.7)',
                fontFamily: 'Inter, sans-serif',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(212,175,55,0.4)';
                e.currentTarget.style.color = '#d4af37';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
              }}
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function SimpleAchievementCard({ achievement, index }: { achievement: Achievement; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const colorStyle = typeColors[achievement.type] || typeColors['Certificate'];

  return (
    <motion.article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -4, scale: 1.01 }}
      style={{
        background: isHovered ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(8px)',
        border: isHovered ? `1px solid ${colorStyle.dot}80` : '1px solid rgba(255,255,255,0.08)',
        boxShadow: isHovered ? `0 8px 16px ${colorStyle.dot}15` : '0 4px 12px rgba(0,0,0,0.15)',
        borderRadius: '12px',
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        width: '100%',
        transition: 'border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.5rem' }}>{achievement.icon}</span>
          <div>
            <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.9rem', fontWeight: 600, color: '#fff', margin: 0 }}>
              {achievement.title}
            </h3>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)', margin: 0 }}>
              {achievement.issuer} &middot; {achievement.date}
            </p>
          </div>
        </div>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.58rem',
            color: colorStyle.text,
            background: colorStyle.bg,
            border: `1px solid ${colorStyle.dot}30`,
            borderRadius: '10px',
            padding: '0.15rem 0.45rem',
            fontWeight: 500,
          }}
        >
          {achievement.type}
        </span>
      </div>

      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)', lineHeight: '1.4', margin: 0 }}>
        {achievement.description}
      </p>

      {achievement.credentialId && achievement.credentialId !== '#' && (
        <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.65rem', color: 'rgba(255,255,255,0.35)', margin: '0.25rem 0 -0.25rem 0', letterSpacing: '0.05em' }}>
          ID: {achievement.credentialId}
        </p>
      )}

      {achievement.credentialUrl && achievement.credentialUrl !== '#' && (
        <a
          href={achievement.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.25rem',
            padding: '0.25rem 0.5rem',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '4px',
            fontSize: '0.7rem',
            color: 'rgba(255,255,255,0.7)',
            fontFamily: 'Inter, sans-serif',
            textDecoration: 'none',
            alignSelf: 'flex-start',
            marginTop: '0.25rem',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = colorStyle.dot;
            e.currentTarget.style.color = '#fff';
            e.currentTarget.style.background = colorStyle.bg;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(212,175,55,0.1)';
            e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
            e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
          }}
        >
          Verify Credential
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            <polyline points="15 3 21 3 21 9"></polyline>
            <line x1="10" y1="14" x2="21" y2="3"></line>
          </svg>
        </a>
      )}
    </motion.article>
  );
}

interface SkillDetailPageProps {
  skill: Skill;
  onBack: () => void;
}

// Inline Animated Counter component for premium stats counters
function AnimatedCounter({ value, duration = 1200, suffix = '' }: { value: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [value, duration]);

  return <span>{count}{suffix}</span>;
}

const pageVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05
    }
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.25 }
  }
} as const;

const sidebarVariants = {
  hidden: { opacity: 0, x: -30, filter: 'blur(6px)' },
  visible: { 
    opacity: 1, 
    x: 0, 
    filter: 'blur(0px)',
    transition: { type: 'spring' as const, damping: 24, stiffness: 120 } 
  }
} as const;

const contentSectionVariants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: { type: 'spring' as const, damping: 24, stiffness: 120 } 
  }
} as const;

export function SkillDetailPage({ skill, onBack }: SkillDetailPageProps) {
  const { projects, achievements } = usePortfolioData();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [skill]);

  // Narrative generator helper
  const getSkillDetails = (skill: Skill) => {
    return {
      description: skill.description || `A highly efficient and scalable technology utilized within the ${skill.category} stack to construct clean, modular, and optimized application architectures.`,
      utilization: skill.utilization || `Leveraged ${skill.name} to develop robust components, manage states, integrate APIs, and coordinate data streams across key portfolio projects.`,
      learning: skill.learning || `Learned through comprehensive documentation, online tutorials, and hands-on practice building interactive web applications and software systems.`,
      experience: skill.experience || 'Advanced',
    };
  };

  const getAssociatedProjects = (skill: Skill): Project[] => {
    const explicitProjects = projects.filter(p => 
      skill.projects?.some(sp => sp.toLowerCase() === p.id.toLowerCase() || sp.toLowerCase() === p.title.toLowerCase())
    );
    if (explicitProjects.length > 0) return explicitProjects;

    return projects.filter(p =>
      p.techStack.some(t => {
        const cleanTech = t.toLowerCase();
        const cleanName = skill.name.toLowerCase();
        const cleanId = skill.id.toLowerCase();
        return (
          cleanTech === cleanName ||
          cleanTech === cleanId ||
          (cleanName === 'react' && cleanTech === 'react.js') ||
          (cleanName === 'node.js' && cleanTech === 'nodejs') ||
          (cleanName === 'spring boot' && cleanTech === 'springboot') ||
          (cleanName === 'framer motion' && cleanTech === 'framermotion')
        );
      })
    );
  };

  const getAssociatedCertifications = (skill: Skill): Achievement[] => {
    return achievements.filter(a => 
      a.type === 'Certificate' || a.type === 'Badge'
    ).filter(a => {
      const explicitMatch = skill.certifications?.some(c => c.toLowerCase() === a.id.toLowerCase() || c.toLowerCase() === a.title.toLowerCase());
      if (explicitMatch) return true;

      // Avoid matching single letter skills (like 'c') loosely
      if (skill.id.length <= 1) {
        return a.title.toLowerCase() === skill.name.toLowerCase();
      }

      // Word boundary match
      const nameRegex = new RegExp(`\\b${skill.name.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'i');
      const idRegex = new RegExp(`\\b${skill.id.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'i');
      
      return nameRegex.test(a.title) || nameRegex.test(a.description) ||
             idRegex.test(a.title) || idRegex.test(a.description);
    });
  };

  const details = getSkillDetails(skill);
  const matchedProjects = getAssociatedProjects(skill);
  const matchedCerts = getAssociatedCertifications(skill);

  // Setup experience variables for counters
  const confidencePercent = skill.name.toLowerCase().includes('java') || skill.name.toLowerCase().includes('react') ? 95 : 90;
  const yearsExp = skill.name.toLowerCase().includes('java') || skill.name.toLowerCase().includes('react') ? 4 : 2;

  // How I Use It competent categories
  const competencyCards = [
    { title: '✓ Frontend Development', desc: 'Crafting responsive user layouts, interactive logic, and device rendering pipelines.' },
    { title: '✓ Backend & Cloud Integration', desc: 'Building high-throughput microservices, data management, and secure routes.' },
    { title: '✓ API & Middleware Orchestration', desc: 'Integrating REST/GraphQL interfaces and orchestrating clean service states.' },
    { title: '✓ AI & Process Automation', desc: 'Incorporating generative intelligence layers, tools integration, and script flows.' }
  ];

  // Learning journey milestones
  const learningSteps = [
    { num: '1', title: 'Learn Fundamentals', desc: 'Read documentations, understood framework syntax, and explored package patterns.' },
    { num: '2', title: 'Built Mini Projects', desc: 'Created isolated sandboxed programs, local widgets, and tested framework constraints.' },
    { num: '3', title: 'Applied in Real Projects', desc: 'Implemented modular code blocks in production web apps, databases, and microservices.' },
    { num: '4', title: 'Production Ready Deployment', desc: 'Optimized asset delivery, configured build paths, and conducted unit testing.' }
  ];

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      style={{
        width: '100%',
        minHeight: '100vh',
        background: 'transparent',
        color: '#fff',
        position: 'relative',
        zIndex: 999,
        padding: '7.5rem clamp(1.5rem, 6vw, 6rem) 4rem clamp(1.5rem, 6vw, 6rem)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Background radial gradient to softly darken center and preserve white text readability */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at center, rgba(5,5,8,0.2) 0%, rgba(5,5,8,0.7) 100%)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Fixed Back Button floating at the top left */}
      <div
        style={{
          position: 'fixed',
          top: '2.5rem',
          left: 'clamp(1.5rem, 6vw, 6rem)',
          zIndex: 1000,
          pointerEvents: 'auto',
        }}
      >
        <motion.button
          onClick={onBack}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.6rem 1rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '20px',
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.82rem',
            fontWeight: 600,
            color: 'rgba(255, 255, 255, 0.85)',
            cursor: 'pointer',
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#d4af37';
            e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'rgba(255, 255, 255, 0.85)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Portfolio
        </motion.button>
      </div>

      {/* Main Responsive Grid Layout */}
      <div 
        className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 w-full"
        style={{ maxWidth: '1200px', position: 'relative', zIndex: 10 }}
      >
        
        {/* Left Column (Sticky Sidebar on Desktop) */}
        <motion.div 
          className="lg:col-span-2 lg:sticky lg:top-32 h-fit flex flex-col gap-6"
          variants={sidebarVariants}
        >
          {/* Large Skill Icon */}
          <div
            style={{
              color: '#d4af37',
              background: 'rgba(212,175,55,0.03)',
              border: '1px solid rgba(212,175,55,0.12)',
              width: '90px',
              height: '90px',
              borderRadius: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 30px rgba(212,175,55,0.08)',
            }}
          >
            <SkillIcon name={skill.icon} size={48} />
          </div>

          <div>
            <span
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: '#d4af37',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '0.5rem',
              }}
            >
              TECH DOSSIER
            </span>
            <h1
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '2.5rem',
                fontWeight: 700,
                color: '#fff',
                marginBottom: '0.25rem',
                lineHeight: 1.25,
              }}
            >
              {skill.name}
            </h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: '#d4af37',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                }}
              >
                {skill.category}
              </span>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.75rem',
                  color: 'rgba(255,255,255,0.5)',
                  background: 'rgba(255,255,255,0.04)',
                  padding: '0.15rem 0.5rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {details.experience} Experience
              </span>
            </div>
          </div>

          {/* Short introduction about the skill */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <h5 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Core Focus
            </h5>
            <p
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '0.95rem',
                color: 'rgba(255,255,255,0.7)',
                lineHeight: '1.65',
              }}
            >
              {details.description}
            </p>
          </div>

          {/* Brief explanation of where/why I use this technology */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <h5 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Stack Alignment
            </h5>
            <p
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '0.95rem',
                color: 'rgba(255,255,255,0.7)',
                lineHeight: '1.65',
              }}
            >
              {details.utilization}
            </p>
          </div>
        </motion.div>

        {/* Right Column (Scrollable Content - Dashboard Layout) */}
        <div className="lg:col-span-3 flex flex-col gap-12">
          
          {/* ■ Overview & Stats Section */}
          <motion.section 
            variants={contentSectionVariants}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <SectionTitle subtitle="Dossier Summary & Skill Metrics">
              Overview
            </SectionTitle>

            {/* Overview highlighted glass card */}
            <div
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(212,175,55,0.2)',
                borderRadius: '16px',
                padding: '1.5rem',
                boxShadow: '0 8px 32px rgba(212,175,55,0.05)',
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.92rem',
                color: 'rgba(255,255,255,0.8)',
                lineHeight: 1.6,
                position: 'relative',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '4px',
                  height: '100%',
                  background: '#d4af37',
                  borderRadius: '16px 0 0 16px',
                }}
              />
              Deploying clean, robust framework patterns to optimize client load times, construct modular services, and structure scalable database schemas. Under active practice and deployment.
            </div>

            {/* Experience Level Progress Bar & Counters */}
            <div
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '16px',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.9rem', fontWeight: 600 }}>
                  <span style={{ color: '#d4af37', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{details.experience} Level</span>
                  <span>{confidencePercent}%</span>
                </div>
                
                {/* Visual Custom Progress Bar Block */}
                <div 
                  style={{ 
                    fontFamily: 'Courier New, monospace', 
                    fontSize: '1rem', 
                    color: '#d4af37', 
                    background: 'rgba(0,0,0,0.2)', 
                    padding: '0.6rem 1rem', 
                    borderRadius: '8px', 
                    border: '1px solid rgba(212,175,55,0.15)',
                    letterSpacing: '0.15em',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>{`█████████░`.slice(0, Math.round(confidencePercent / 10)) + `░░░░░░░░░░`.slice(0, 10 - Math.round(confidencePercent / 10))}</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{confidencePercent}% CONFIDENCE</span>
                </div>
              </div>

              {/* Grid of Animated Counter Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{ marginTop: '0.5rem' }}>
                {[
                  { label: 'Experience', val: confidencePercent, suffix: '%' },
                  { label: 'Projects', val: matchedProjects.length, suffix: '+' },
                  { label: 'Years', val: yearsExp, suffix: 'y' },
                  { label: 'Confidence', val: confidencePercent, suffix: '%' }
                ].map((stat, i) => (
                  <div 
                    key={i}
                    style={{
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.05)',
                      borderRadius: '12px',
                      padding: '1rem 0.75rem',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem' }}>
                      {stat.label}
                    </div>
                    <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.6rem', fontWeight: 700, color: '#fff' }}>
                      <AnimatedCounter value={stat.val} suffix={stat.suffix} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* ■ Learning Journey Timeline Section */}
          <motion.section 
            variants={contentSectionVariants}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <SectionTitle subtitle="Sequential path towards mastery">
              Learning Journey
            </SectionTitle>

            <div 
              style={{ 
                position: 'relative', 
                paddingLeft: '1.75rem',
                borderLeft: '2px solid rgba(212,175,55,0.15)',
                display: 'flex',
                flexDirection: 'column',
                gap: '2rem',
                marginTop: '0.5rem'
              }}
            >
              {learningSteps.map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  style={{ position: 'relative' }}
                >
                  {/* Timeline bullet */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '-2.4rem',
                      top: '0.1rem',
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: '#0a0a0f',
                      border: '2px solid #d4af37',
                      color: '#d4af37',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      boxShadow: '0 0 10px rgba(212,175,55,0.4)',
                    }}
                  >
                    {step.num}
                  </div>

                  {/* Milestone Card */}
                  <div
                    style={{
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: '12px',
                      padding: '1rem 1.25rem',
                      boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                    }}
                  >
                    <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.95rem', fontWeight: 600, color: '#fff', marginBottom: '0.25rem' }}>
                      {step.title}
                    </h4>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.45 }}>
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* ■ How I Use It Card Competency Grid */}
          <motion.section 
            variants={contentSectionVariants}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <SectionTitle subtitle="Practical fields of application">
              How I Use It
            </SectionTitle>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {competencyCards.map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ scale: 1.03, borderColor: 'rgba(212,175,55,0.3)', background: 'rgba(212,175,55,0.02)' }}
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '14px',
                    padding: '1.25rem',
                    transition: 'border-color 0.25s ease, background-color 0.25s ease',
                  }}
                >
                  <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.9rem', fontWeight: 600, color: '#d4af37', marginBottom: '0.35rem' }}>
                    {card.title}
                  </h4>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.45 }}>
                    {card.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* ■ Certificates Section (Rendered only if available) */}
          {matchedCerts.length > 0 && (
            <motion.section 
              variants={contentSectionVariants}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            >
              <SectionTitle subtitle="Professional credentials & accomplishments">
                Certifications
              </SectionTitle>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {matchedCerts.map((cert, idx) => (
                  <SimpleAchievementCard key={cert.id} achievement={cert} index={idx} />
                ))}
              </div>
            </motion.section>
          )}

          {/* ■ Projects Using This Skill Section (Rendered only if available) */}
          {matchedProjects.length > 0 && (
            <motion.section 
              variants={contentSectionVariants}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            >
              <SectionTitle subtitle={`Projects built with ${skill.name}`}>
                Projects Using {skill.name}
              </SectionTitle>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {matchedProjects.map((proj, idx) => (
                  <SimpleProjectCard key={proj.id} project={proj} index={idx} highlightedTech={skill.name} />
                ))}
              </div>
            </motion.section>
          )}
        </div>
      </div>
    </motion.div>
  );
}
