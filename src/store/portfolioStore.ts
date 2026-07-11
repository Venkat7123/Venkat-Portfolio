import { create } from 'zustand';

// Portfolio Data Interfaces
export interface StatItem {
  id: string;
  label: string;
  value: string;
}

export interface HeroData {
  avatar: string;
  greeting: string;
  name: string;
  role: string;
  availability: string;
  bio: string;
  aboutText: string;
  stats: StatItem[];
}

export interface SkillItem {
  id: string;
  name: string;
  icon: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  description?: string;
  experience?: string;
  years?: string;
  confidence?: string;
  learningJourney?: string;
  usage?: string;
  relatedProjects?: string;
  certifications?: string;
  certificates?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: SkillItem[];
}

export interface ProjectDetails {
  mission: string;
  problem: string;
  solution: string;
  architecture: string;
  contribution?: string;
  features: string[];
  gallery: string[];
  results: string;
  lessons: string;
  resources: { label: string; url: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  status: 'In Progress' | 'Beta' | 'Completed' | 'Maintenance';
  tags: string[];
  github: string;
  live: string;
  prototypeVideo?: string;
  details: ProjectDetails;
}

export interface AchievementItem {
  id: string;
  logo: string;
  title: string;
  issuer: string;
  year: string;
  description?: string;
  image?: string;
  credentialId?: string;
  url?: string;
}

export interface ContactData {
  email: string;
  phone: string;
  location: string;
  availabilityText: string;
  socials: { id: string; platform: string; icon: string; url: string }[];
}

export interface FooterData {
  copyright: string;
  credits: string;
  techBadges: string[];
  links: { label: string; url: string }[];
}

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

export interface SettingsData {
  general: {
    siteTitle: string;
    siteDescription: string;
    language: string;
  };
  seo: {
    keywords: string;
    metaRobots: string;
  };
  resumeUrl: string;
  animationsEnabled: boolean;
  theme: 'dark' | 'light';
  firebaseConfig: FirebaseConfig;
}

export interface PortfolioData {
  hero: HeroData;
  skills: SkillCategory[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  contact: ContactData;
  footer: FooterData;
  settings: SettingsData;
}

export type PreviewDevice = 'desktop' | 'tablet' | 'mobile';
export type SaveStatus = 'saved' | 'unsaved' | 'saving' | 'error';
export type PortfolioSection = 'hero' | 'about' | 'skills' | 'projects' | 'achievements' | 'profile';

interface PortfolioStore {
  // Data States
  draftData: PortfolioData;
  savedData: PortfolioData;
  saveStatus: SaveStatus;
  
  // UI States
  selectedSection: PortfolioSection;
  selectedItemId: string | null; // For editing nested list items (e.g. project id)
  activeDevice: PreviewDevice;
  searchQuery: string;
  isSidebarCollapsed: boolean;
  projectDrawerOpen: boolean;
  activeDrawerProjectId: string | null;
  certificateDrawerOpen: boolean;
  activeDrawerCertificateId: string | null;
  isPreviewOpen: boolean;
  previewScrollTop: number;
  previewZoom: number;
  
  // History States
  history: PortfolioData[];
  historyIndex: number;
  
  // Actions
  setSelectedSection: (section: PortfolioSection) => void;
  setSelectedItemId: (id: string | null) => void;
  setActiveDevice: (device: PreviewDevice) => void;
  setSearchQuery: (query: string) => void;
  toggleSidebar: () => void;
  openProjectDrawer: (projectId: string) => void;
  closeProjectDrawer: () => void;
  openCertificateDrawer: (certificateId: string) => void;
  closeCertificateDrawer: () => void;
  openPreview: () => void;
  closePreview: () => void;
  setPreviewScrollTop: (scroll: number) => void;
  setPreviewZoom: (zoom: number) => void;
  
  // Content Edit Actions
  updateDraft: (updater: (draft: PortfolioData) => void) => void;
  undo: () => void;
  redo: () => void;
  discardChanges: () => void;
  saveChanges: () => Promise<void>;
  
  // Helper loaders
  loadSavedData: (data: PortfolioData) => void;
}

const initialMockData: PortfolioData = {
  hero: {
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&h=300&q=80',
    greeting: "Hi there, I'm",
    name: 'Alex Rivera',
    role: 'Senior Creative Technologist',
    availability: 'Available for new projects',
    bio: 'I design and build high-performance web experiences. Combining technical excellence with refined design to create products that feel alive and intuitive.',
    aboutText: 'For the past 6 years, I have worked at the intersection of design and engineering. I specialize in building rich interactive user interfaces, WebGL visuals, and developer tooling. When I am not writing code, I love experimenting with synthesizers and generative art.',
    stats: [
      { id: 'stat-1', label: 'Projects Completed', value: '14+' },
      { id: 'stat-2', label: 'Years Experience', value: '6+' },
      { id: 'stat-3', label: 'Certifications', value: '8' },
      { id: 'stat-4', label: 'Hackathons Won', value: '3' },
    ]
  },
  skills: [
    {
      id: 'cat-1',
      name: 'Frontend Engineering',
      skills: [
        { id: 'sk-1', name: 'React / Next.js', icon: 'Atom', level: 'Expert' },
        { id: 'sk-2', name: 'TypeScript', icon: 'Code2', level: 'Expert' },
        { id: 'sk-3', name: 'Tailwind CSS', icon: 'Paintbrush', level: 'Expert' },
        { id: 'sk-4', name: 'Framer Motion', icon: 'Sparkles', level: 'Advanced' },
        { id: 'sk-5', name: 'WebGL / Three.js', icon: 'Layers', level: 'Intermediate' },
      ]
    },
    {
      id: 'cat-2',
      name: 'Backend & Databases',
      skills: [
        { id: 'sk-6', name: 'Node.js / Express', icon: 'Cpu', level: 'Advanced' },
        { id: 'sk-7', name: 'PostgreSQL', icon: 'Database', level: 'Advanced' },
        { id: 'sk-8', name: 'GraphQL', icon: 'GitMerge', level: 'Advanced' },
        { id: 'sk-9', name: 'Zustand / Redux', icon: 'Boxes', level: 'Expert' }
      ]
    },
    {
      id: 'cat-3',
      name: 'Cloud & Infrastructure',
      skills: [
        { id: 'sk-10', name: 'AWS (S3/EC2/Lambda)', icon: 'Cloud', level: 'Intermediate' },
        { id: 'sk-11', name: 'Docker', icon: 'Container', level: 'Advanced' },
        { id: 'sk-12', name: 'Vercel / Netlify', icon: 'Globe', level: 'Expert' },
        { id: 'sk-13', name: 'Firebase', icon: 'Flame', level: 'Advanced' }
      ]
    }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Aether Analytics',
      description: 'A premium real-time financial tracking workspace built for high-frequency traders.',
      thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&h=500&q=80',
      status: 'Completed',
      tags: ['React', 'Three.js', 'Tailwind CSS', 'WebSockets'],
      github: 'https://github.com/alexrivera/aether-analytics',
      live: 'https://aether-analytics.vercel.app',
      details: {
        mission: 'Create a hyper-fast data workspace that simplifies multiple financial data feeds into a responsive 3D visualization dashboard.',
        problem: 'Traders face information overload, switching between dozens of stale data feeds with high latency and messy interfaces.',
        solution: 'Built a WebSocket-driven system rendering data on a customized WebGL canvas using canvas texture pipelines, reducing UI re-renders by 80%.',
        architecture: 'Client-side Zustand state store feeding into dynamic canvas render loops. The backend utilizes Node.js and Redis streams for streaming tick data.',
        features: [
          'Interactive WebGL multi-line candlestick chart.',
          'Command palette search for instant trading pairs switching.',
          'Custom layout settings stored locally or synced with Firebase.',
          'Sub-millisecond data updates utilizing binary WebSocket frames.'
        ],
        gallery: [
          'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&h=400&q=80',
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&h=400&q=80'
        ],
        results: 'Achieved average session duration increase of 45% and dashboard rendering speeds under 12ms per frame.',
        lessons: 'WebGL canvas context pooling is critical to prevent browser crashes during multi-window dashboard configurations.',
        resources: [
          { label: 'Project Brief PDF', url: '#' },
          { label: 'WebGL Performance Benchmarks', url: '#' }
        ]
      }
    },
    {
      id: 'proj-2',
      title: 'Nova Markdown Studio',
      description: 'A sleek visual editor for technical writers featuring real-time styling and multi-device preview.',
      thumbnail: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&h=500&q=80',
      status: 'Beta',
      tags: ['Next.js 14', 'TypeScript', 'Framer Motion', 'Tailwind'],
      github: 'https://github.com/alexrivera/nova-editor',
      live: 'https://nova-editor.dev',
      details: {
        mission: 'Establish a distraction-free markdown editing interface that lets technical writers preview styles instantly in mobile, tablet, and print dimensions.',
        problem: 'Traditional markdown editors have rigid layouts, poor custom theme support, and laggy previews for documents exceeding 10,000 words.',
        solution: 'Implemented an optimized compiler pipeline using virtual-dom diffing to update only changed components in the live preview.',
        architecture: 'Next.js App router combined with a WASM-based markdown compilation engine running inside a Web Worker.',
        features: [
          'Auto-scroll sync matching editor lines to preview blocks.',
          'Custom theme compiler supporting standard tailwind colors.',
          'Github flavor markdown extension (gfm) with custom code highlight themes.'
        ],
        gallery: [
          'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&h=400&q=80'
        ],
        results: 'Achieved typing latency of under 4ms and a compilation rate of 120,000 words per second.',
        lessons: 'Web Workers are ideal for compiler tasks, but serialization overhead of large documents must be minimized by sending incremental diffs.',
        resources: [
          { label: 'Documentation Wiki', url: '#' }
        ]
      }
    }
  ],
  achievements: [
    {
      id: 'ach-1',
      logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=150&h=150&q=80',
      title: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      year: '2025',
      credentialId: 'AWS-ASA-99823',
      url: 'https://aws.amazon.com/verification'
    },
    {
      id: 'ach-2',
      logo: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=150&h=150&q=80',
      title: 'Advanced React Certification',
      issuer: 'Frontend Masters',
      year: '2024',
      credentialId: 'FM-ARC-1102',
      url: 'https://frontendmasters.com/verify'
    }
  ],
  contact: {
    email: 'alex.rivera@design.dev',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA',
    availabilityText: 'Open for consulting and full-time senior roles',
    socials: [
      { id: 'soc-1', platform: 'GitHub', icon: 'Github', url: 'https://github.com/alexrivera' },
      { id: 'soc-2', platform: 'LinkedIn', icon: 'Linkedin', url: 'https://linkedin.com/in/alexrivera' },
      { id: 'soc-3', platform: 'X / Twitter', icon: 'Twitter', url: 'https://twitter.com/alexrivera' }
    ]
  },
  footer: {
    copyright: 'made with ❤️ by Venkat',
    credits: 'Designed & developed with love, React 19, and Framer Motion.',
    techBadges: ['Vite', 'React 19', 'Zustand', 'Tailwind v4'],
    links: [
      { label: 'Resume', url: '#' },
      { label: 'Security Policy', url: '#' },
      { label: 'Source Code', url: '#' }
    ]
  },
  settings: {
    general: {
      siteTitle: 'Alex Rivera | Creative Technologist',
      siteDescription: 'Personal portfolio highlighting developer tools and premium web designs.',
      language: 'en'
    },
    seo: {
      keywords: 'React, Developer, Three.js, WebGL, Creative Technology, Framer Motion',
      metaRobots: 'index, follow'
    },
    resumeUrl: 'https://drive.google.com/resume-alex-rivera.pdf',
    animationsEnabled: true,
    theme: 'dark',
    firebaseConfig: {
      apiKey: '',
      authDomain: '',
      projectId: '',
      storageBucket: '',
      messagingSenderId: '',
      appId: ''
    }
  }
};

// Local storage keys
const STORAGE_KEY = 'portfolio_studio_cms_data';

// Helper to load initially saved state
const loadInitialState = (): PortfolioData => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Merge with mock to ensure structure is intact
      return { ...initialMockData, ...parsed };
    }
  } catch (e) {
    console.error('Failed to parse saved portfolio data', e);
  }
  return initialMockData;
};

const initialData = loadInitialState();

export const usePortfolioStore = create<PortfolioStore>((set, get) => ({
  // Data States
  draftData: JSON.parse(JSON.stringify(initialData)),
  savedData: initialData,
  saveStatus: 'saved',
  
  // UI States
  selectedSection: 'hero',
  selectedItemId: null,
  activeDevice: 'desktop',
  searchQuery: '',
  isSidebarCollapsed: false,
  projectDrawerOpen: false,
  activeDrawerProjectId: null,
  certificateDrawerOpen: false,
  activeDrawerCertificateId: null,
  isPreviewOpen: false,
  previewScrollTop: 0,
  previewZoom: 100,
  
  // History States
  history: [JSON.parse(JSON.stringify(initialData))],
  historyIndex: 0,
  
  // UI Actions
  setSelectedSection: (section) => set({ selectedSection: section, selectedItemId: null }),
  setSelectedItemId: (id) => set({ selectedItemId: id }),
  setActiveDevice: (device) => set({ activeDevice: device }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  toggleSidebar: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
  openProjectDrawer: (projectId) => set({ projectDrawerOpen: true, activeDrawerProjectId: projectId }),
  closeProjectDrawer: () => set({ projectDrawerOpen: false, activeDrawerProjectId: null }),
  openCertificateDrawer: (certificateId) => set({ certificateDrawerOpen: true, activeDrawerCertificateId: certificateId }),
  closeCertificateDrawer: () => set({ certificateDrawerOpen: false, activeDrawerCertificateId: null }),
  openPreview: () => set({ isPreviewOpen: true }),
  closePreview: () => set({ isPreviewOpen: false }),
  setPreviewScrollTop: (scroll) => set({ previewScrollTop: scroll }),
  setPreviewZoom: (zoom) => set({ previewZoom: zoom }),
  
  // Update action with history tracking
  updateDraft: (updater) => {
    const { draftData, history, historyIndex } = get();
    
    // Create a deep copy of the draft to modify
    const copy = JSON.parse(JSON.stringify(draftData));
    updater(copy);
    
    // Slice history to discard any redo steps after current index
    const cleanHistory = history.slice(0, historyIndex + 1);
    const newHistory = [...cleanHistory, copy];
    
    // Limit history stack size to 50
    if (newHistory.length > 50) {
      newHistory.shift();
    }
    
    set({
      draftData: copy,
      history: newHistory,
      historyIndex: newHistory.length - 1,
      saveStatus: 'unsaved'
    });
  },
  
  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex > 0) {
      const prevIndex = historyIndex - 1;
      const targetState = JSON.parse(JSON.stringify(history[prevIndex]));
      set({
        draftData: targetState,
        historyIndex: prevIndex,
        saveStatus: 'unsaved'
      });
    }
  },
  
  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex < history.length - 1) {
      const nextIndex = historyIndex + 1;
      const targetState = JSON.parse(JSON.stringify(history[nextIndex]));
      set({
        draftData: targetState,
        historyIndex: nextIndex,
        saveStatus: 'unsaved'
      });
    }
  },
  
  discardChanges: () => {
    const { savedData } = get();
    const originalCopy = JSON.parse(JSON.stringify(savedData));
    set({
      draftData: originalCopy,
      history: [originalCopy],
      historyIndex: 0,
      saveStatus: 'saved'
    });
  },
  
  saveChanges: async () => {
    set({ saveStatus: 'saving' });
    
    // Simulate API saving latency or Firebase save
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    const { draftData } = get();
    const savedCopy = JSON.parse(JSON.stringify(draftData));
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedCopy));
    } catch (e) {
      console.error('Failed to save to local storage', e);
    }
    
    set({
      savedData: savedCopy,
      saveStatus: 'saved'
    });
  },
  
  loadSavedData: (data) => {
    const copy = JSON.parse(JSON.stringify(data));
    set({
      draftData: copy,
      savedData: copy,
      history: [copy],
      historyIndex: 0,
      saveStatus: 'saved'
    });
  }
}));
