// projects.ts — Scene 5 data
// Future: replace with supabase.from('projects').select('*').order('order')

export type ProjectStatus = 'Completed' | 'In Progress' | 'Research';

export interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail: string; // path from ASSETS or placeholder
  techStack: string[];
  githubUrl: string;
  demoUrl: string;
  status: ProjectStatus;
  order: number;
  problemSolved?: string;
  contribution?: string;
  demoVideoUrl?: string;
  gallery?: string[];
  solutionSteps?: { name: string; desc: string }[];
  architectureLayers?: { layer: string; tech: string }[];
  contributions?: { title: string; desc: string }[];
  lessons?: { title: string; desc: string }[];
  results?: { label: string; val: number; suffix: string }[];
}

export const projects: Project[] = [
  {
    id: 'eclipse',
    title: 'eCLIPSe',
    description: 'Full-Stack Music Streaming & Audio Clipping Platform supporting real-time playback synchronization and dynamic playlist management.',
    thumbnail: '/images/projects/eclipse.png',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Socket.io', 'IndexedDB', 'Cloudinary'],
    githubUrl: 'https://github.com/Venkat7123/eCLIPSe-A_Music_Clip_Streaming_Platform',
    demoUrl: 'https://eclipse-music.vercel.app',
    status: 'Completed',
    order: 1,
    problemSolved: 'Traditional music streaming applications heavily rely on continuous internet connectivity and offer limited personalization beyond standard playlists. The major challenges are: Music becomes inaccessible during poor or no internet connectivity. Users cannot save only their favorite portions of songs. Frequent database requests increase server latency. Playback state is not synchronized across multiple devices or browser sessions.',
    contribution: 'Designed offline-first architecture with IndexedDB caching and Redis server-side caching. Developed waveform-based audio clipping and integrated Firebase Authentication.',
    demoVideoUrl: '',
    gallery: [],
    solutionSteps: [
      { name: 'Authentication', desc: 'Secure login via Firebase.' },
      { name: 'Audio Fetch', desc: 'Stream from Cloudinary + local IndexedDB cache.' },
      { name: 'Clipping', desc: 'Precision wave-trimming using WaveSurfer.js.' },
      { name: 'Sync', desc: 'Real-time state sync with Socket.io.' },
      { name: 'Cache', desc: 'Redis layer for reducing backend load.' }
    ],
    architectureLayers: [
      { layer: 'Frontend UI', tech: 'React / Vite / Tailwind' },
      { layer: 'Backend API', tech: 'Node.js / Express' },
      { layer: 'Primary DB', tech: 'MongoDB' },
      { layer: 'Cache / Sync', tech: 'Redis / Socket.io' },
      { layer: 'Media Storage', tech: 'Cloudinary / IndexedDB' }
    ],
    contributions: [
      { title: 'Frontend Engine', desc: 'Developed offline download manager and precision audio trimming interface.' },
      { title: 'Backend APIs', desc: 'Designed MongoDB schema, integrated Redis caching and Socket.io for real-time.' },
      { title: 'Authentication', desc: 'Configured Firebase Auth and Google Sign-In.' },
      { title: 'Admin & Uploads', desc: 'Built role-based admin functionality and YouTube music import.' }
    ],
    lessons: [
      { title: 'Offline-First Architectures', desc: 'Implemented robust fallback structures and browser-level IndexedDB caches.' },
      { title: 'Audio Processing', desc: 'Gained hands-on experience building clipping tools via Web Audio API & WaveSurfer.' },
      { title: 'Real-time Comm.', desc: 'Managed multi-session state synchronization via Socket.io.' }
    ],
    results: [
      { label: 'Cache Hits', val: 85, suffix: '%' },
      { label: 'Sync Delay', val: 50, suffix: 'ms' },
      { label: 'Offline Availability', val: 100, suffix: '%' },
      { label: 'Completion', val: 100, suffix: '%' }
    ]
  },
  {
    id: 'auto-triage',
    title: 'Auto-Triage Kiro Agent',
    description: 'AI-driven incident response system that automatically detects production failures, analyzes root causes, and generates isolated code fixes.',
    thumbnail: '/images/projects/triage-agent.png',
    techStack: ['Node.js', 'Kiro AI Agent', 'Git Worktrees', 'GitHub API', 'Slack API', 'AWS CloudWatch'],
    githubUrl: 'https://github.com/heyitsgautham/aidlc-hackathon',
    demoUrl: '#',
    status: 'Completed',
    order: 2,
    problemSolved: 'Production incidents require engineers to manually investigate logs, reproduce issues, and create fixes. This manual workflow increases MTTR. Key challenges include: Slow identification of issues. Manual debugging and code isolation. Time-consuming creation of branches and PRs. Risk of deploying AI-generated fixes directly into production.',
    contribution: 'Implemented GitHub API integration for automated repository interactions. Developed workflow to create isolated Git worktrees. Integrated Slack notifications to inform developers.',
    demoVideoUrl: '',
    gallery: [],
    solutionSteps: [
      { name: 'Detection', desc: 'Errors detected via monitoring systems.' },
      { name: 'Isolation', desc: 'Git worktree automatically created for debugging.' },
      { name: 'AI Fix', desc: 'Kiro agent generates a potential code fix.' },
      { name: 'PR Creation', desc: 'New branch created and Pull Request opened.' },
      { name: 'Notification', desc: 'Slack alerts sent to the team for human-in-the-loop review.' }
    ],
    architectureLayers: [
      { layer: 'Monitoring', tech: 'AWS CloudWatch' },
      { layer: 'Agent Core', tech: 'Node.js / Express' },
      { layer: 'AI Engine', tech: 'Kiro AI Agent' },
      { layer: 'Version Control', tech: 'Git / GitHub API' },
      { layer: 'Communication', tech: 'Slack API / Webhooks' }
    ],
    contributions: [
      { title: 'GitHub Integration', desc: 'Automated branch and PR generation using GitHub API.' },
      { title: 'Git Worktrees', desc: 'Developed isolated debugging environments using Git worktrees.' },
      { title: 'Slack Automation', desc: 'Integrated Slack webhooks for instant incident updates.' },
      { title: 'Workflow Design', desc: 'Connected the AI triage pipeline with human-in-the-loop notifications.' }
    ],
    lessons: [
      { title: 'API Automation', desc: 'Learned to automate complex developer workflows using GitHub APIs.' },
      { title: 'DevOps Practices', desc: 'Gained experience in incident response and Git worktree isolation.' },
      { title: 'Event-driven Architecture', desc: 'Designed event-driven automation pipelines.' }
    ],
    results: [
      { label: 'MTTR Reduce', val: 40, suffix: '%' },
      { label: 'Isolation', val: 100, suffix: '%' },
      { label: 'Automation', val: 85, suffix: '%' },
      { label: 'Completion', val: 100, suffix: '%' }
    ]
  },
  {
    id: 'vitalsync',
    title: 'VitalSync',
    description: 'AI-powered healthcare platform designed to strengthen communication between patients and caregivers through intelligent health monitoring and voice interaction.',
    thumbnail: '/images/projects/vitalsync.png',
    techStack: ['Next.js', 'Spring Boot', 'PostgreSQL', 'Google Gemini', 'Supabase'],
    githubUrl: 'https://github.com/Pranav-mb-dev/VitalSync-Codecrew',
    demoUrl: 'https://vitalsync-01.vercel.app/patient/dashboard',
    status: 'Completed',
    order: 3,
    problemSolved: 'Managing patient health involves fragmented information and delayed communication. Key challenges include: Limited real-time communication between patients and caregivers. Difficulty understanding complex medical reports. Manual tracking of medications. Lack of proactive alerts. Limited accessibility for users who prefer voice interactions.',
    contribution: 'Designed Spring Boot backend architecture and REST APIs. Built voice-navigated AI assistant using Gemini APIs and implemented PostgreSQL database schema.',
    demoVideoUrl: '',
    gallery: [],
    solutionSteps: [
      { name: 'Pairing', desc: 'Secure patient-caregiver registration and pairing.' },
      { name: 'Data Upload', desc: 'Upload vitals, prescriptions, and medical reports.' },
      { name: 'AI Analysis', desc: 'Generate insights from reports and meal images.' },
      { name: 'Voice Nav', desc: 'Navigate the platform via natural language commands.' },
      { name: 'SOS Alerts', desc: 'Trigger alerts automatically for abnormal vitals.' }
    ],
    architectureLayers: [
      { layer: 'Frontend UI', tech: 'Next.js / React' },
      { layer: 'Voice & AI', tech: 'Google Gemini / Hugging Face' },
      { layer: 'Backend API', tech: 'Spring Boot' },
      { layer: 'Database', tech: 'PostgreSQL' },
      { layer: 'Storage', tech: 'Supabase Storage' }
    ],
    contributions: [
      { title: 'Backend Design', desc: 'Designed Spring Boot backend and structured REST APIs.' },
      { title: 'Database Schema', desc: 'Designed PostgreSQL schemas and entity relationships.' },
      { title: 'Voice Platform', desc: 'Implemented conversational voice navigation system.' },
      { title: 'AI Integration', desc: 'Integrated speech processing and Gemini LLM services.' }
    ],
    lessons: [
      { title: 'Spring Boot Scaling', desc: 'Gained experience building secure Java REST APIs with JWT.' },
      { title: 'Relational DBs', desc: 'Designed efficient Postgres schemas for healthcare data.' },
      { title: 'Voice Apps', desc: 'Learned to build accessible voice-first interfaces.' }
    ],
    results: [
      { label: 'Summarization', val: 95, suffix: '%' },
      { label: 'Voice Acc.', val: 92, suffix: '%' },
      { label: 'Alert Delay', val: 1.5, suffix: 's' },
      { label: 'Completion', val: 100, suffix: '%' }
    ]
  },
  {
    id: 'seva',
    title: 'SEVA',
    description: 'AI-powered community crisis response platform that intelligently connects organizers with volunteers during emergencies.',
    thumbnail: '/images/projects/seva.png',
    techStack: ['React', 'Node.js', 'Firebase Firestore', 'Google Gemini', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Venkat7123/SEVA-An_AI_Triage_Engine_for_Community_Crises',
    demoUrl: 'https://seva-ngo.web.app/',
    status: 'Completed',
    order: 4,
    problemSolved: 'During emergencies, organizing volunteers manually is slow and inefficient. Key challenges include: Manual volunteer assignment. Difficulty matching based on skills and location. Limited real-time visibility. Inefficient communication. Lack of centralized coordination.',
    contribution: 'Responsible for the complete implementation. Built React frontend with separate dashboards, developed Node.js backend APIs, integrated Firebase services, and designed Gemini AI allocation logic.',
    demoVideoUrl: '',
    gallery: [],
    solutionSteps: [
      { name: 'Event Creation', desc: 'Organizers create events and specify required skills and urgency.' },
      { name: 'Registration', desc: 'Volunteers register with their skills and location.' },
      { name: 'AI Matching', desc: 'Gemini analyzes requirements, skills, and proximity.' },
      { name: 'Assignment', desc: 'System automatically assigns the most suitable volunteers.' },
      { name: 'Live Tracking', desc: 'Organizers monitor progress via real-time dashboards.' }
    ],
    architectureLayers: [
      { layer: 'Frontend UI', tech: 'React / Tailwind / Shadcn' },
      { layer: 'Backend Service', tech: 'Node.js / Express' },
      { layer: 'AI Allocation', tech: 'Google Gemini' },
      { layer: 'Database', tech: 'Firebase Firestore' },
      { layer: 'Authentication', tech: 'Firebase Auth' }
    ],
    contributions: [
      { title: 'Full Stack Dev', desc: 'Designed React dashboards and Node.js backend APIs.' },
      { title: 'Real-time Sync', desc: 'Integrated Firebase Firestore for live event monitoring.' },
      { title: 'AI Integration', desc: 'Designed Gemini allocation workflow based on skills and urgency.' },
      { title: 'System Design', desc: 'Planned the end-to-end service-oriented architecture.' }
    ],
    lessons: [
      { title: 'AI Matching', desc: 'Gained experience designing AI-assisted resource allocation systems.' },
      { title: 'Real-time Apps', desc: 'Learned to build real-time scalable architectures using Firebase.' },
      { title: 'Role-based UI', desc: 'Designed multi-user dashboards for organizers and volunteers.' }
    ],
    results: [
      { label: 'Allocation', val: 95, suffix: '%' },
      { label: 'Live Sync', val: 100, suffix: 'ms' },
      { label: 'Availability', val: 99, suffix: '%' },
      { label: 'Completion', val: 100, suffix: '%' }
    ]
  },
  {
    id: 'mystos',
    title: 'Mystos',
    description: 'Privacy-first AI-powered decentralized wallet that enables users to securely manage digital assets and participate in DAO governance using Zero-Knowledge Proofs.',
    thumbnail: '/images/projects/mystos.png',
    techStack: ['React', 'Node.js', 'Cardano', 'Zero-Knowledge Proofs', 'JWT'],
    githubUrl: 'https://github.com/Venkat7123/Mystos-Cardano-IBW-Hackathon',
    demoUrl: '#',
    status: 'Completed',
    order: 5,
    problemSolved: 'Traditional crypto wallets expose user identities through on-chain activity and provide limited assistance for decentralized governance. Key challenges include: Complex DAO proposals. Limited privacy during blockchain voting. Dependence on cloud-based AI raising privacy concerns.',
    contribution: 'Responsible for the complete implementation. Designed and developed the wallet interface, Node.js backend, JWT nonce authentication, and on-device AI integration for governance.',
    demoVideoUrl: '',
    gallery: [],
    solutionSteps: [
      { name: 'Onboarding', desc: 'Secure 12-word recovery phrase and DID generation.' },
      { name: 'Portfolio', desc: 'Self-custody dashboard for sending and swapping assets.' },
      { name: 'AI Assistant', desc: 'On-device AI summarizes DAO proposals securely.' },
      { name: 'ZKP Voting', desc: 'Approve votes and generate Zero-Knowledge Proofs locally.' },
      { name: 'Reputation', desc: 'Rate transactions to build local reputation for future use.' }
    ],
    architectureLayers: [
      { layer: 'Frontend UI', tech: 'React / Tailwind' },
      { layer: 'Authentication', tech: 'JWT / Nonce' },
      { layer: 'Backend Service', tech: 'Node.js / Express' },
      { layer: 'AI Layer', tech: 'Local On-Device AI' },
      { layer: 'Blockchain / ZKP', tech: 'Cardano Midnight Layer' }
    ],
    contributions: [
      { title: 'Full Stack Dev', desc: 'Built React wallet interface and Node.js backend APIs.' },
      { title: 'Authentication', desc: 'Developed JWT authentication using nonce-based verification.' },
      { title: 'AI Integration', desc: 'Integrated on-device AI for private proposal summarization.' },
      { title: 'Web3 & ZKP', desc: 'Implemented decentralized identity and mock Zero-Knowledge voting flow.' }
    ],
    lessons: [
      { title: 'dApp Architecture', desc: 'Gained experience building decentralized applications and self-custody wallets.' },
      { title: 'Privacy Tech', desc: 'Learned Zero-Knowledge Proof concepts and anonymous voting flows.' },
      { title: 'Secure Auth', desc: 'Implemented JWT with nonce verification for blockchain contexts.' }
    ],
    results: [
      { label: 'Privacy', val: 100, suffix: '%' },
      { label: 'Custody', val: 100, suffix: '%' },
      { label: 'AI Accuracy', val: 90, suffix: '%' },
      { label: 'Completion', val: 100, suffix: '%' }
    ]
  },
  {
    id: 'electron',
    title: 'Electron',
    description: 'AI-powered civic education platform that makes learning about democracy, constitutional rights, elections, and governance interactive and accessible.',
    thumbnail: '/images/projects/electron.png',
    techStack: ['React', 'Node.js', 'Google Gemini', 'Firebase', 'Google Cloud TTS'],
    githubUrl: 'https://github.com/Venkat7123/Electron-A_Civic_Education_Platform',
    demoUrl: 'https://electron-client-711699932442.asia-south1.run.app/',
    status: 'Completed',
    order: 6,
    problemSolved: 'Traditional civic education relies on lengthy textbooks that are difficult to understand and inaccessible due to language barriers. Key challenges include: Low engagement with civic education. Limited understanding of electoral processes. Lack of interactive learning. Language barriers. Limited personalized guidance.',
    contribution: 'Responsible for the complete design and development of the platform. Built interactive multilingual learning modules, contextual AI chat interface, and Node.js backend with Firebase services.',
    demoVideoUrl: '',
    gallery: [],
    solutionSteps: [
      { name: 'Authentication', desc: 'Secure login via Firebase Authentication.' },
      { name: 'Learning Modules', desc: 'Structured modules covering democracy and rights.' },
      { name: 'Simulations', desc: 'Interactive EVM voting experience to understand electoral processes.' },
      { name: 'AI Tutor', desc: 'Context-aware AI answers questions and provides personalized explanations.' },
      { name: 'Multilingual TTS', desc: 'Google Cloud TTS narrates content in the selected language.' }
    ],
    architectureLayers: [
      { layer: 'Frontend UI', tech: 'React / Vite / Tailwind' },
      { layer: 'Backend Service', tech: 'Node.js / Express' },
      { layer: 'AI Tutor', tech: 'Google Gemini' },
      { layer: 'Voice AI', tech: 'Google Cloud TTS' },
      { layer: 'Auth & DB', tech: 'Firebase Auth / Firestore' }
    ],
    contributions: [
      { title: 'Frontend UI', desc: 'Built multilingual interfaces and guided learning animations.' },
      { title: 'Backend Design', desc: 'Developed Node.js APIs for AI interactions and content.' },
      { title: 'AI Integration', desc: 'Integrated Gemini for contextual civic education guidance.' },
      { title: 'Voice Narration', desc: 'Implemented Google Cloud TTS for multilingual accessibility.' }
    ],
    lessons: [
      { title: 'AI in Education', desc: 'Gained practical experience building AI-powered educational tools.' },
      { title: 'Accessibility', desc: 'Designed multilingual interfaces and voice-guided workflows.' },
      { title: 'Cloud Services', desc: 'Integrated multiple cloud-native APIs like TTS and Firestore.' }
    ],
    results: [
      { label: 'Multilingual', val: 100, suffix: '%' },
      { label: 'AI Accuracy', val: 95, suffix: '%' },
      { label: 'Accessibility', val: 99, suffix: '%' },
      { label: 'Completion', val: 100, suffix: '%' }
    ]
  },
  {
    id: 'biddy',
    title: 'Biddy',
    description: 'Real-time multiplayer IPL Auction simulation platform that recreates the excitement of the IPL Mega Auction.',
    thumbnail: '/images/projects/biddy.png',
    techStack: ['React', 'Node.js', 'Socket.IO', 'Express', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Venkat7123/Biddy-An_IPL_Auction_Game',
    demoUrl: 'https://biddy-three.vercel.app/',
    status: 'Completed',
    order: 7,
    problemSolved: 'Existing fantasy sports platforms focus on team selection rather than the strategic auction process, lacking a true live IPL auction experience. Key challenges include: Maintaining synchronized bidding. Handling real-time auction events with minimal latency. Managing complex rules like RTM. Providing fair state updates for all participants.',
    contribution: 'Responsible for the complete design and implementation. Built responsive React multiplayer UI and designed Node.js/Socket.IO backend for real-time auction synchronization and game logic.',
    demoVideoUrl: '',
    gallery: [],
    solutionSteps: [
      { name: 'Room Creation', desc: 'Host creates an auction room with configurable settings.' },
      { name: 'Joining', desc: 'Managers join as franchises, spectators observe.' },
      { name: 'Live Bidding', desc: 'Managers place bids synchronized instantly via Socket.IO.' },
      { name: 'Timer & RTM', desc: 'Auction timer resets on bids; RTM rule triggers if retained.' },
      { name: 'Live Updates', desc: 'Squads, purse, chat, and progress update in real-time.' }
    ],
    architectureLayers: [
      { layer: 'Frontend UI', tech: 'React / Vite / Tailwind' },
      { layer: 'WebSocket', tech: 'Socket.IO Client' },
      { layer: 'Backend Service', tech: 'Node.js / Express' },
      { layer: 'Auction Engine', tech: 'Game Logic Controller' },
      { layer: 'State Store', tech: 'In-Memory Data Store' }
    ],
    contributions: [
      { title: 'Frontend UI', desc: 'Built live bidding screens, chat panels, and squad dashboards.' },
      { title: 'Backend Engine', desc: 'Built real-time auction engine using Socket.IO and Express.' },
      { title: 'Real-Time Sync', desc: 'Managed auction rooms, timers, and RTM logic with in-memory store.' },
      { title: 'System Design', desc: 'Designed scalable multiplayer architecture and event communication.' }
    ],
    lessons: [
      { title: 'Multiplayer Dev', desc: 'Gained experience building real-time multiplayer apps with Socket.IO.' },
      { title: 'State Sync', desc: 'Managed synchronized application state across multiple connected clients.' },
      { title: 'Game Logic', desc: 'Structured scalable auction workflows to ensure fairness and consistency.' }
    ],
    results: [
      { label: 'Latency', val: 50, suffix: 'ms' },
      { label: 'Concurrency', val: 100, suffix: '%' },
      { label: 'Sync Accuracy', val: 100, suffix: '%' },
      { label: 'Completion', val: 100, suffix: '%' }
    ]
  },
  {
    id: 'resume-ranker',
    title: 'Intelligent Resume Ranker',
    description: 'AI-powered candidate discovery and ranking system that intelligently retrieves, evaluates, and ranks candidates using hybrid search, semantic similarity, and behavioral signals.',
    thumbnail: '/images/projects/resumeranker.png',
    techStack: ['Python', 'FastAPI', 'FAISS', 'BM25', 'Sentence Embeddings', 'Gradio'],
    githubUrl: 'https://github.com/Venkat7123/Data_and_AI_Challenge-India_Runs',
    demoUrl: '#',
    status: 'Completed',
    order: 8,
    problemSolved: 'Recruiters often spend significant time manually searching through thousands of candidate profiles, making it difficult to identify the most relevant applicants quickly and fairly. Key challenges include large-scale candidate search, balancing semantic relevance with exact skill matching, and producing explainable ranking results.',
    contribution: 'Contributed to the hybrid retrieval workflow combining semantic and keyword search. Implemented multi-factor candidate scoring and assisted in designing weighted ranking strategies. Developed APIs and integrated explainable candidate reasoning.',
    demoVideoUrl: '',
    gallery: [],
    solutionSteps: [
      { name: 'Hybrid Retrieval', desc: 'Combines FAISS semantic search and BM25 keyword search.' },
      { name: 'Rank Fusion', desc: 'RRF merges search results from multiple retrieval methods.' },
      { name: 'Multi-Factor Scoring', desc: 'Evaluates skill matching, experience, behavior, and career progression.' },
      { name: 'Honeypot Detection', desc: 'Penalizes suspicious or inconsistent candidate profiles.' },
      { name: 'Explainable AI', desc: 'Provides top ranked candidates with explainable reasoning.' }
    ],
    architectureLayers: [
      { layer: 'Frontend UI', tech: 'Gradio' },
      { layer: 'Backend Service', tech: 'FastAPI / Python' },
      { layer: 'Search Engine', tech: 'FAISS / BM25' },
      { layer: 'AI Models', tech: 'MiniLM / MS MARCO Cross Encoder' },
      { layer: 'Ranking Logic', tech: 'Reciprocal Rank Fusion (RRF)' }
    ],
    contributions: [
      { title: 'AI Search Pipeline', desc: 'Integrated FAISS, BM25, and Reciprocal Rank Fusion.' },
      { title: 'Ranking System', desc: 'Implemented multi-factor candidate scoring and weighted ranking.' },
      { title: 'Backend', desc: 'Developed modular APIs and ranking workflows.' },
      { title: 'Explainable AI', desc: 'Integrated semantic search and cross-encoder reranking.' }
    ],
    lessons: [
      { title: 'Hybrid Search', desc: 'Gained experience building hybrid search systems using FAISS and BM25.' },
      { title: 'AI Ranking Pipelines', desc: 'Designed multi-factor AI ranking and explainable recommendations.' },
      { title: 'CPU Optimization', desc: 'Optimized AI pipelines for CPU-only execution.' }
    ],
    results: [
      { label: 'Relevance', val: 95, suffix: '%' },
      { label: 'Explainability', val: 100, suffix: '%' },
      { label: 'Offline Execution', val: 100, suffix: '%' },
      { label: 'Completion', val: 100, suffix: '%' }
    ]
  }
];

