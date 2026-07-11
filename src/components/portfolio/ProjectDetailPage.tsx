import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaVideo } from 'react-icons/fa';
import { SectionTitle } from '@/components/ui/SectionTitle';
import type { Project, ProjectStatus } from '@/types/portfolio';

interface ProjectDetailPageProps {
  project: Project;
  onBack: () => void;
}

// Inline Animated Counter helper component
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

// Interactive Gallery Carousel
function GalleryCarousel({ images }: { images: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div 
      style={{ 
        position: 'relative', 
        width: '100%', 
        aspectRatio: '16/9', 
        borderRadius: '16px', 
        overflow: 'hidden', 
        border: '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(0,0,0,0.4)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
      }}
    >
      <motion.img
        key={currentIndex}
        src={images[currentIndex]}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      {images.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            style={{ 
              position: 'absolute', 
              left: '1rem', 
              top: '50%', 
              transform: 'translateY(-50%)', 
              background: 'rgba(0,0,0,0.6)', 
              border: '1px solid rgba(255,255,255,0.15)', 
              borderRadius: '50%', 
              width: '40px', 
              height: '40px', 
              color: '#fff', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              cursor: 'pointer', 
              zIndex: 10,
              fontSize: '1.5rem',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = '#d4af37'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'}
          >
            ‹
          </button>
          <button
            onClick={handleNext}
            style={{ 
              position: 'absolute', 
              right: '1rem', 
              top: '50%', 
              transform: 'translateY(-50%)', 
              background: 'rgba(0,0,0,0.6)', 
              border: '1px solid rgba(255,255,255,0.15)', 
              borderRadius: '50%', 
              width: '40px', 
              height: '40px', 
              color: '#fff', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              cursor: 'pointer', 
              zIndex: 10,
              fontSize: '1.5rem',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = '#d4af37'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'}
          >
            ›
          </button>
        </>
      )}
    </div>
  );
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

const statusColors: Record<ProjectStatus, { bg: string; text: string; dot: string }> = {
  Completed: {
    bg: 'rgba(74,222,128,0.1)',
    text: '#4ade80',
    dot: '#4ade80',
  },
  'In Progress': {
    bg: 'rgba(251,191,36,0.1)',
    text: '#fbbf24',
    dot: '#fbbf24',
  },
  Research: {
    bg: 'rgba(147,197,253,0.1)',
    text: '#93c5fd',
    dot: '#93c5fd',
  },
};

export function ProjectDetailPage({ project, onBack }: ProjectDetailPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project]);

  // Fallback detail fields if not defined in projects data
  const getProjectDetails = (proj: Project) => {
    return {
      description: proj.description || 'A full-stack implementation crafted to address modern technological needs and provide a seamless, optimized user experience.',
      problemSolved: (proj as any).problemSolved || 'Traditional systems lack real-time synchronization, modular scalability, and modern UI integration. This project was developed to resolve these pain points by offering an intuitive, high-performance, and reactive dashboard.',
      contribution: (proj as any).contribution || 'Architected the frontend responsive layout, integrated API endpoints with robust error handling, managed global states, and deployed the production-ready infrastructure.',
      demoVideoUrl: (proj as any).demoVideoUrl || '',
      gallery: (proj as any).gallery || [proj.thumbnail],
    };
  };

  const details = getProjectDetails(project);
  const statusStyle = statusColors[project.status];

  // Animated Solution Flow Steps
  const solutionSteps = (project as any).solutionSteps || [
    { name: 'Problem', desc: 'Identified latency & scale issues.' },
    { name: 'Research', desc: 'Sourced libraries & patterns.' },
    { name: 'Development', desc: 'Constructed component logic.' },
    { name: 'Testing', desc: 'Verified responsiveness.' },
    { name: 'Deployment', desc: 'Launched to production.' }
  ];

  // Connected Architecture Layers
  const architectureLayers = (project as any).architectureLayers || [
    { layer: 'Frontend UI', tech: 'React / TS / Tailwind' },
    { layer: 'Backend Gateway', tech: 'Node.js / Express' },
    { layer: 'Database Layer', tech: 'Firebase / Firestore' },
    { layer: 'AI Core', tech: 'GenAI / Agentic Logic' },
    { layer: 'Deployment', tech: 'Vite / Host Environment' }
  ];

  // Specific Contribution Breakdowns
  const contributions = (project as any).contributions || [
    { title: 'Designed UX/UI', desc: 'Structured premium dark + gold visual layout grids.' },
    { title: 'Implemented Backend', desc: 'Authored REST schemas, routes, and Firestore paths.' },
    { title: 'Built AI Features', desc: 'Integrated model APIs and agentic response processors.' },
    { title: 'Optimized Speed', desc: 'Refined render trees and minimized bundle weights.' }
  ];

  // Lessons Learned Milestones
  const lessons = (project as any).lessons || [
    { title: 'State Management Design', desc: 'Prioritize centralized stores to prevent multi-level prop drilling.' },
    { title: 'Component Reusability', desc: 'Construct micro-components with tight types to guarantee flexibility.' },
    { title: 'Responsive Scaling', desc: 'Implement viewport clamping early to avoid spacing glitches on tablet.' }
  ];
  
  // Results
  const resultsStats = (project as any).results || [
    { label: 'Performance', val: 99, suffix: '%' },
    { label: 'Accuracy', val: 95, suffix: '%' },
    { label: 'Active Users', val: 120, suffix: 'k+' },
    { label: 'Completion', val: 100, suffix: '%' }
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
      {/* Background radial gradient */}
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

      {/* Back Button */}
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
            background: 'rgba(5, 5, 8, 0.75)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '20px',
            padding: '0.55rem 1.1rem',
            color: 'rgba(255, 255, 255, 0.85)',
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.85rem',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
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
          style={{ width: '100%' }}
          variants={sidebarVariants}
        >
          {/* Thumbnail Image */}
          <div
            style={{
              width: '100%',
              aspectRatio: '16/9',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              background: 'rgba(0,0,0,0.3)',
            }}
          >
            <img 
              src={project.thumbnail} 
              alt={project.title} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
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
              MISSION DOSSIER
            </span>
            <h1
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '2.25rem',
                fontWeight: 700,
                color: '#fff',
                marginBottom: '0.5rem',
                lineHeight: 1.2,
              }}
            >
              {project.title}
            </h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  padding: '0.2rem 0.55rem',
                  borderRadius: '20px',
                  background: statusStyle.bg,
                  border: `1px solid ${statusStyle.dot}30`,
                  fontSize: '0.7rem',
                  fontFamily: 'Inter, sans-serif',
                  color: statusStyle.text,
                  fontWeight: 500,
                  letterSpacing: '0.05em',
                }}
              >
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: '50%',
                    background: statusStyle.dot,
                  }}
                />
                {project.status}
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem', width: '100%' }}>
            {project.githubUrl && project.githubUrl !== '#' && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.25rem',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#fff',
                  textDecoration: 'none',
                  fontFamily: 'Space Grotesk, sans-serif',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#d4af37';
                  e.currentTarget.style.borderColor = 'rgba(212,175,55,0.4)';
                  e.currentTarget.style.background = 'rgba(212,175,55,0.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                }}
              >
                <FaGithub size={18} />
                GitHub Repository
              </a>
            )}

            {project.demoUrl && project.demoUrl !== '#' && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.25rem',
                  background: 'rgba(212,175,55,0.08)',
                  border: '1px solid rgba(212,175,55,0.25)',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#d4af37',
                  textDecoration: 'none',
                  fontFamily: 'Space Grotesk, sans-serif',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(212,175,55,0.15)';
                  e.currentTarget.style.borderColor = 'rgba(212,175,55,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(212,175,55,0.08)';
                  e.currentTarget.style.borderColor = 'rgba(212,175,55,0.25)';
                }}
              >
                <FaExternalLinkAlt size={14} />
                Live Deployment
              </a>
            )}

            {details.demoVideoUrl && details.demoVideoUrl !== '#' && (
              <a
                href={details.demoVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.25rem',
                  background: 'rgba(249,115,22,0.08)',
                  border: '1px solid rgba(249,115,22,0.25)',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#f97316',
                  textDecoration: 'none',
                  fontFamily: 'Space Grotesk, sans-serif',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(249,115,22,0.15)';
                  e.currentTarget.style.borderColor = 'rgba(249,115,22,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(249,115,22,0.08)';
                  e.currentTarget.style.borderColor = 'rgba(249,115,22,0.25)';
                }}
              >
                <FaVideo size={14} />
                Watch Demo Video
              </a>
            )}
          </div>
        </motion.div>

        {/* Right Column (Dashboard Redesigned Layout) */}
        <div className="lg:col-span-3 flex flex-col gap-12">
          
          {/* ■ Mission Brief Section */}
          <motion.section 
            variants={contentSectionVariants}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <SectionTitle subtitle="Dossier core objectives & specifications">
              Mission Brief
            </SectionTitle>
            
            {/* Highlighted glass card */}
            <div
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(212,175,55,0.25)',
                borderRadius: '16px',
                padding: '1.5rem',
                boxShadow: '0 8px 32px rgba(212,175,55,0.08)',
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.95rem',
                color: 'rgba(255,255,255,0.85)',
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
              <p style={{ margin: 0 }}>
                {details.description}
              </p>
            </div>
          </motion.section>

          {/* ■ Problem Section */}
          <motion.section 
            variants={contentSectionVariants}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <SectionTitle subtitle="Core constraints & design objectives">
              Problem
            </SectionTitle>

            {/* Split paragraphs into bullet glass cards */}
            <div className="flex flex-col gap-3">
              {details.problemSolved.split('. ').filter(Boolean).map((bullet: string, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '12px',
                    padding: '1rem 1.25rem',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.85rem',
                    color: 'rgba(255,255,255,0.7)',
                    lineHeight: 1.5,
                    display: 'flex',
                    gap: '0.75rem',
                    alignItems: 'flex-start',
                  }}
                >
                  <span style={{ color: '#d4af37', fontWeight: 700 }}>•</span>
                  <span>{bullet.trim()}</span>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* ■ Solution Section (Animated Flow) */}
          <motion.section 
            variants={contentSectionVariants}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <SectionTitle subtitle="Project engineering progression phases">
              Solution Flow
            </SectionTitle>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
              {solutionSteps.map((step: { name: string; desc: string }, idx: number) => (
                <React.Fragment key={step.name}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    style={{
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.05)',
                      borderRadius: '12px',
                      padding: '1rem 0.75rem',
                      textAlign: 'center',
                      position: 'relative',
                    }}
                  >
                    <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.65rem', color: '#d4af37', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                      Step {idx + 1}
                    </div>
                    <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.9rem', fontWeight: 600, color: '#fff', marginBottom: '0.25rem' }}>
                      {step.name}
                    </div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.3 }}>
                      {step.desc}
                    </div>
                  </motion.div>
                  {/* Arrow connectors */}
                  {idx < 4 && (
                    <div 
                      className="hidden md:flex items-center justify-center" 
                      style={{ 
                        position: 'absolute', 
                        left: `${(idx + 1) * 20 - 2}%`, 
                        top: '40%', 
                        color: 'rgba(212,175,55,0.3)', 
                        pointerEvents: 'none',
                        fontSize: '1.25rem'
                      }}
                    >
                      →
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </motion.section>

          {/* ■ Architecture Section */}
          <motion.section 
            variants={contentSectionVariants}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <SectionTitle subtitle="Stack execution flow layers">
              Architecture
            </SectionTitle>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%' }}>
              {architectureLayers.map((layer: { layer: string; tech: string }, idx: number) => (
                <React.Fragment key={layer.layer}>
                  <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    style={{
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: '12px',
                      padding: '0.85rem 1.25rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.88rem', fontWeight: 600 }}>
                      {layer.layer}
                    </span>
                    <span style={{ fontFamily: 'Courier New, monospace', fontSize: '0.78rem', color: '#d4af37' }}>
                      {layer.tech}
                    </span>
                  </motion.div>
                  {/* Connected visual lines */}
                  {idx < 4 && (
                    <div style={{ display: 'flex', justifyContent: 'center', margin: '-0.2rem 0' }}>
                      <motion.div 
                        animate={{ opacity: [0.3, 0.8, 0.3] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        style={{ width: '2px', height: '18px', background: 'repeating-linear-gradient(to bottom, #d4af37, #d4af37 4px, transparent 4px, transparent 8px)' }}
                      />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </motion.section>

          {/* ■ My Contribution Section */}
          <motion.section 
            variants={contentSectionVariants}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <SectionTitle subtitle="Engineering tasks completed in this mission">
              My Contribution
            </SectionTitle>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contributions.map((contr: { title: string; desc: string }, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '12px',
                    padding: '1.25rem',
                  }}
                >
                  <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.9rem', fontWeight: 600, color: '#d4af37', marginBottom: '0.25rem' }}>
                    {contr.title}
                  </h4>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.45 }}>
                    {contr.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* ■ Technologies Section */}
          <motion.section 
            variants={contentSectionVariants}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <SectionTitle subtitle="Technologies deployed in this stack">
              Technologies Deployed
            </SectionTitle>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {project.techStack.map((tech, idx) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  whileHover={{ y: -3, scale: 1.05, borderColor: 'rgba(212,175,55,0.5)', boxShadow: '0 0 12px rgba(212,175,55,0.25)' }}
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.78rem',
                    color: '#d4af37',
                    background: 'rgba(212,175,55,0.05)',
                    border: '1px solid rgba(212,175,55,0.15)',
                    borderRadius: '20px',
                    padding: '0.35rem 0.85rem',
                    cursor: 'pointer',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                  }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.section>

          {/* ■ Gallery Carousel Section */}
          {details.gallery.length > 0 && (
            <motion.section 
              variants={contentSectionVariants}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            >
              <SectionTitle subtitle="System layout captures & user interfaces">
                Gallery &amp; Screenshots
              </SectionTitle>
              <GalleryCarousel images={details.gallery} />
            </motion.section>
          )}

          {/* ■ Results Section (Animated Counters) */}
          <motion.section 
            variants={contentSectionVariants}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <SectionTitle subtitle="Mission metrics & parameters achieved">
              Results
            </SectionTitle>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {resultsStats.map((stat: any, i: number) => (
                <div 
                  key={i}
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '12px',
                    padding: '1.25rem 0.75rem',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem' }}>
                    {stat.label}
                  </div>
                  <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.8rem', fontWeight: 700, color: '#fff' }}>
                    <AnimatedCounter value={stat.val} suffix={stat.suffix} />
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ■ Lessons Learned Section */}
          <motion.section 
            variants={contentSectionVariants}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <SectionTitle subtitle="Acquired wisdom and engineering findings">
              Lessons Learned
            </SectionTitle>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {lessons.map((lesson: { title: string; desc: string }, idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '12px',
                    padding: '1.1rem 1.4rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem',
                  }}
                >
                  <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.92rem', fontWeight: 600, color: '#d4af37' }}>
                    {idx + 1}. {lesson.title}
                  </h4>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.45 }}>
                    {lesson.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>

        </div>
      </div>
    </motion.div>
  );
}
