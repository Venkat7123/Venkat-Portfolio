import fs from 'fs';
import path from 'path';
import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

// ─── Environment Loader ──────────────────────────────────────────────────────
function loadEnv() {
  const envPaths = ['.env.local', '.env'];
  for (const envPath of envPaths) {
    const fullPath = path.resolve(process.cwd(), envPath);
    if (fs.existsSync(fullPath)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      content.split('\n').forEach(line => {
        const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
        if (match) {
          const key = match[1];
          let value = match[2] || '';
          if (value.startsWith('"') && value.endsWith('"')) {
            value = value.slice(1, -1);
          } else if (value.startsWith("'") && value.endsWith("'")) {
            value = value.slice(1, -1);
          }
          process.env[key] = value.trim();
        }
      });
      console.log(`Loaded environment from ${envPath}`);
      return;
    }
  }
  console.warn('Warning: No .env or .env.local file found. Please create one with your Firebase configurations.');
}

loadEnv();

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
};

if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
  console.error('Error: Firebase configuration missing. Ensure VITE_FIREBASE_API_KEY and VITE_FIREBASE_PROJECT_ID are set.');
  process.exit(1);
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ─── Seeding Data ────────────────────────────────────────────────────────────

const heroData = {
  name: 'Venkatachalam S',
  greeting: "Hey, I'm",
  roles: [
    'Aspiring Software Engineer',
    'Full Stack Developer',
    'AI Enthusiast',
    'Java Developer',
    'Cloud Learner',
  ],
  bio: "I'm a passionate Computer Science student with a deep love for building meaningful digital experiences. From crafting elegant UIs to architecting robust backends, I thrive at the intersection of creativity and technology. I enjoy exploring AI, cloud computing, and full-stack development — always learning, always building something new.",
  availability: 'Open to Opportunities',
};

const aboutData = {
  description:
    "I'm Venkatachalam S, a dedicated Computer Science student at Sri Eshwar College of Engineering (Kondampatti, Vadasithur, Coimbatore, Tamil Nadu 641202, India). My journey in tech began with a curiosity about how things work — and quickly grew into a passion for building them. I've worked across the full stack, developed AI-integrated applications, explored cloud platforms, and participated in multiple hackathons. I believe great software is born at the crossroads of empathy, engineering, and innovation. When I'm not coding, you'll find me learning about emerging technologies, contributing to team projects, or finding creative ways to solve real-world problems.",
  stats: [
    { id: 'projects', label: 'Projects Built', value: 10, suffix: '+', icon: '🚀' },
    { id: 'problems', label: 'Problems Solved', value: 350, suffix: '+', icon: '🧩' },
    { id: 'certifications', label: 'Certifications', value: 8, suffix: '', icon: '🏅' },
    { id: 'badges', label: 'Badges Earned', value: 15, suffix: '+', icon: '🎖️' },
    { id: 'hackathons', label: 'Hackathons', value: 5, suffix: '', icon: '⚡' },
    { id: 'experience', label: 'Years of Learning', value: 2, suffix: '+', icon: '📅' },
  ],
};

const contactData = {
  email: 'venkatachalamsubramanian23@gmail.com',
  phone: '+91 944 363 7965',
  location: 'Vedasandur, Tamil Nadu, India',
  availability: 'Open to Opportunities',
};

const socialLinksData = {
  links: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/venkatachalam-subramanian',
      icon: 'FaLinkedin',
    },
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/Venkat7123',
      icon: 'FaGithub',
    },
    {
      id: 'email',
      label: 'Email',
      url: 'mailto:venkatachalamsubramanian23@gmail.com',
      icon: 'MdEmail',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://instagram.com/_venkatx7_',
      icon: 'FaInstagram',
    },
  ],
};

const settingsData = {
  siteTitle: 'Venkatachalam S — Portfolio',
  ownerName: 'Venkatachalam S',
  totalScenes: 8,
  videoOverlayOpacity: 0.38,
  loaderDurationMs: 2000,
  footerTechChips: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
};

const assetsData = {
  videoBackgroundUrl: '/videobg.mp4',
  resumeUrl: '/resume.pdf',
  avatarUrls: {
    scene1: '/images/avatar1.png',
    scene2: '/images/avatar2.png',
    scene3: '/images/avatar3.png',
    scene4: '/images/avatar4.png',
    scene5: '/images/avatar5.png',
    scene6: '/images/avatar6.png',
    scene7: '/images/avatar7.png',
    scene8: '/images/avatar8.png',
  },
};

const experiencesData = [
  {
    id: 'exp1',
    company: 'Freelance / Open Source',
    role: 'Full Stack Contributor',
    location: 'Remote',
    period: '2024 - Present',
    description: 'Building interactive modern web platforms and integrating generative AI APIs. Contributing to community tools.',
    order: 1,
  },
];

const achievementsData = [
  {
    id: 'google-ai',
    title: 'Google AI Essentials',
    issuer: 'Google',
    description: 'Completed Google\'s AI Essentials certification covering machine learning fundamentals and AI ethics.',
    type: 'Certificate',
    date: '2024',
    icon: '🎓',
    url: 'https://coursera.org/share/google-ai-essentials',
  },
  {
    id: 'aws-cloud',
    title: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    description: 'Foundational AWS certification covering cloud concepts, services, and architecture.',
    type: 'Certificate',
    date: '2024',
    icon: '☁️',
    url: 'https://www.credly.com/org/amazon-web-services',
  },
  {
    id: 'hackathon-1',
    title: 'Hackathon Finalist',
    issuer: 'India Runs Data & AI Challenge',
    description: 'Reached the finals of a national AI hackathon with an innovative healthcare AI solution.',
    type: 'Hackathon',
    date: '2025',
    icon: '⚡',
    url: 'https://github.com/venkatachalam-s',
  },
  {
    id: 'gen-ai-hack',
    title: 'Gen AI Hackathon Winner',
    issuer: 'Sri Eshwar College of Engineering',
    description: 'Won the Generative AI Hackathon at college level with a unique LLM-based application.',
    type: 'Hackathon',
    date: '2025',
    icon: '🏆',
    url: 'https://github.com/venkatachalam-s',
  },
  {
    id: 'nptel-dsa',
    title: 'NPTEL Data Structures',
    issuer: 'NPTEL — IIT',
    description: 'Completed NPTEL certification in Data Structures and Algorithms with distinction.',
    type: 'Certificate',
    date: '2024',
    icon: '📜',
    url: 'https://nptel.ac.in',
  },
  {
    id: 'leadership',
    title: 'Class Representative',
    issuer: 'Sri Eshwar College of Engineering',
    description: 'Elected class representative for 3 consecutive semesters, managing academic coordination and student welfare.',
    type: 'Leadership',
    date: '2023–2025',
    icon: '👑',
    url: 'https://sece.ac.in',
  },
  {
    id: 'google-badge',
    title: 'Google Cloud Badge',
    issuer: 'Google Cloud Skills Boost',
    description: 'Earned multiple Google Cloud skill badges in AI, ML, and cloud architecture.',
    type: 'Badge',
    date: '2024',
    icon: '🎖️',
    url: 'https://www.cloudskillsboost.google',
  },
  {
    id: 'hackerrank',
    title: 'HackerRank 5⭐ Java',
    issuer: 'HackerRank',
    description: 'Achieved 5-star rating in Java programming on HackerRank platform.',
    type: 'Badge',
    date: '2024',
    icon: '⭐',
    url: 'https://www.hackerrank.com/profile/venkatachalam_s',
  },
];

const projectsData = [
  {
    id: 'neurocompanion',
    title: 'NeuroCompanion',
    description:
      'An AI-powered mental wellness companion that provides personalized support, mood tracking, and evidence-based coping strategies using NLP and conversational AI.',
    thumbnail: '/images/projects/neurocompanion.png',
    techStack: ['React', 'Python', 'FastAPI', 'LangChain', 'MongoDB'],
    githubUrl: 'https://github.com/venkatachalam-s',
    demoUrl: '#',
    status: 'Completed',
    order: 1,
    problemSolved: 'Traditional mental wellness solutions often lack immediate accessibility, can be expensive, or carry social stigma. Users needed a secure, anonymous, and reactive platform that could log mood patterns, analyze responses, and suggest CBT-based coping mechanism structures.',
    contribution: 'Designed and deployed the conversational agent framework using LangChain and FastAPI. Built the frontend React forms, integrated visual charts to represent weekly mood stats, and secured backend API endpoints.',
    demoVideoUrl: '',
    gallery: ['/images/projects/neurocompanion.png']
  },
  {
    id: 'mystos',
    title: 'Mystos',
    description:
      'A collaborative mystery-solving platform with real-time multiplayer rooms, AI-generated puzzles, and dynamic storytelling powered by generative AI.',
    thumbnail: '/images/projects/mystos.png',
    techStack: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'OpenAI API'],
    githubUrl: 'https://github.com/venkatachalam-s',
    demoUrl: '#',
    status: 'Completed',
    order: 2,
    problemSolved: 'Online multiplayer games often suffer from static narrative loops and linear puzzle paths. Mystos was created to offer an infinitely replayable dynamic puzzle platform where AI updates the mystery story arc on-the-fly based on player interaction.',
    contribution: 'Developed the multiplayer room synchronization state machines using Socket.io and React context. Connected the puzzle resolver node with OpenAI\'s completion engine to generate contextual riddles based on player history.',
    demoVideoUrl: '',
    gallery: ['/images/projects/mystos.png']
  },
  {
    id: 'devarchive',
    title: 'DevArchive',
    description:
      'A smart developer knowledge base and snippet manager with semantic search, AI-powered tagging, and team collaboration features.',
    thumbnail: '/images/projects/devarchive.png',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
    githubUrl: 'https://github.com/venkatachalam-s',
    demoUrl: '#',
    status: 'Completed',
    order: 3,
    problemSolved: 'Developers waste significant time searching for previously written code snippets, debugging solutions, or setup documents across disjointed chat apps and markdown repositories. DevArchive centralizes snippets with semantic indexing.',
    contribution: 'Designed the relational DB schema in PostgreSQL and built index pathways. Built the frontend user layout with filter chips and search functionality.',
    demoVideoUrl: '',
    gallery: ['/images/projects/devarchive.png']
  },
  {
    id: 'vitalsync',
    title: 'VitalSync',
    description:
      'An IoT-enabled healthcare monitoring dashboard that visualizes real-time patient vitals, alerts medical staff of anomalies, and generates reports.',
    thumbnail: '/images/projects/vitalsync.png',
    techStack: ['Java', 'Spring Boot', 'React', 'MQTT', 'MySQL'],
    githubUrl: 'https://github.com/venkatachalam-s',
    demoUrl: '#',
    status: 'Completed',
    order: 4,
    problemSolved: 'Continuous patient monitoring in smaller hospitals requires manual rounds, increasing staff workload and delayed response to critical events. VitalSync connects medical device simulators to alert dashboards.',
    contribution: 'Constructed the Spring Boot application core, including telemetry ingestion endpoints. Set up relational table mappings and alert dispatch systems.',
    demoVideoUrl: '',
    gallery: ['/images/projects/vitalsync.png']
  },
  {
    id: 'buildathonai',
    title: 'BuildathonAI',
    description:
      'A platform designed to host, manage, and evaluate online AI hackathons with automated evaluation, leaderboard, and team building systems.',
    thumbnail: '/images/projects/buildathonai.png',
    techStack: ['React', 'Python', 'FastAPI', 'AWS', 'PostgreSQL'],
    githubUrl: 'https://github.com/venkatachalam-s',
    demoUrl: '#',
    status: 'Completed',
    order: 5,
    problemSolved: 'Organizing AI hackathons requires manual checking of API call counts, code quality, and LLM output evaluation. BuildathonAI automates submission grading and displays a real-time leaderboard.',
    contribution: 'Authored submission evaluation modules in FastAPI. Deployed serverless compute configurations on AWS for secure code sandboxing.',
    demoVideoUrl: '',
    gallery: ['/images/projects/buildathonai.png']
  },
  {
    id: 'quickbite',
    title: 'QuickBite',
    description:
      'A high-performance food delivery application featuring real-time tracking, personalized recommendations, and a responsive ordering interface.',
    thumbnail: '/images/projects/quickbite.png',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
    githubUrl: 'https://github.com/venkatachalam-s',
    demoUrl: '#',
    status: 'Completed',
    order: 6,
    problemSolved: 'Users suffer from laggy cart responses and inaccurate delivery time estimates on budget apps. QuickBite implements lightweight socket streams and query optimization.',
    contribution: 'Engineered cart storage states and REST endpoints. Built real-time rider tracking visualizations.',
    demoVideoUrl: '',
    gallery: ['/images/projects/quickbite.png']
  }
];

const skillsData = [
  // Programming Languages
  { id: 'java', name: 'Java', icon: 'SiJava', category: 'Programming Languages', description: 'An object-oriented, concurrent, and general-purpose programming language designed to have as few implementation dependencies as possible.', utilization: 'Leveraged Java during academic and personal projects to build concurrent data structures, backend system microservices, and object-oriented architectures.', learning: 'Learned through structured computer science coursework, practicing complex algorithms, and building object-oriented desktop and backend applications.', certifications: ['HackerRank 5⭐ Java', 'NPTEL Data Structures'], projects: ['VitalSync'], experience: 'Intermediate', relatedSkills: ['springboot', 'sql', 'git', 'c'] },
  { id: 'python', name: 'Python', icon: 'SiPython', category: 'Programming Languages', description: 'A versatile, high-level programming language highly favored for machine learning, artificial intelligence, scripting, and web backend development.', utilization: 'Used Python as the core language to train and test machine learning models, implement data cleaning pipelines, and write automated web scraper scripts.', learning: 'Acquired proficiency through building data processing projects, training neural networks, and self-studying modern data science tools.', certifications: ['Google AI Essentials'], projects: ['NeuroCompanion', 'BuildathonAI'], experience: 'Advanced', relatedSkills: ['tensorflow', 'scikitlearn', 'pandas', 'numpy', 'langchain'] },
  { id: 'javascript', name: 'JavaScript', icon: 'SiJavascript', category: 'Programming Languages' },
  { id: 'typescript', name: 'TypeScript', icon: 'SiTypescript', category: 'Programming Languages' },
  { id: 'c', name: 'C', icon: 'SiC', category: 'Programming Languages' },
  { id: 'sql', name: 'SQL', icon: 'SiMysql', category: 'Programming Languages' },
  // Frontend
  { id: 'react', name: 'React', icon: 'SiReact', category: 'Frontend', description: 'A popular declarative, component-based frontend library for building highly interactive and responsive web user interfaces.', utilization: 'Utilized React to structure the components of this scroll-driven interactive portfolio, building custom grid animations, floating modals, and responsive views.', learning: 'Learned React through practical project building, building single-page applications, and studying modern React hooks and state management guides.', certifications: ['Google AI Essentials'], projects: ['NeuroCompanion', 'Mystos', 'DevArchive', 'VitalSync', 'QuickBite'], experience: 'Advanced', relatedSkills: ['typescript', 'javascript', 'html', 'css', 'tailwind', 'framermotion'] },
  { id: 'html', name: 'HTML5', icon: 'SiHtml5', category: 'Frontend' },
  { id: 'css', name: 'CSS3', icon: 'SiCss3', category: 'Frontend' },
  { id: 'tailwind', name: 'Tailwind CSS', icon: 'SiTailwindcss', category: 'Frontend' },
  { id: 'framermotion', name: 'Framer Motion', icon: 'SiFramer', category: 'Frontend' },
  // Backend
  { id: 'nodejs', name: 'Node.js', icon: 'SiNodedotjs', category: 'Backend', description: 'An open-source, cross-platform JavaScript runtime environment that executes JavaScript code outside a web browser, ideal for scalable servers.', utilization: 'Developed asynchronous REST APIs, middleware filters, and background tasks using Node.js for portfolio project backend servers.', learning: 'Mastered Node.js by developing backends for full-stack apps, studying the event loop architecture, and building package managers.', certifications: ['Google AI Essentials'], projects: ['Mystos', 'QuickBite'], experience: 'Advanced', relatedSkills: ['express', 'javascript', 'mongodb', 'postgresql', 'rest'] },
  { id: 'express', name: 'Express.js', icon: 'SiExpress', category: 'Backend' },
  { id: 'springboot', name: 'Spring Boot', icon: 'SiSpringboot', category: 'Backend' },
  { id: 'fastapi', name: 'FastAPI', icon: 'SiFastapi', category: 'Backend' },
  { id: 'rest', name: 'REST APIs', icon: 'SiPostman', category: 'Backend' },
  // Databases
  { id: 'mysql', name: 'MySQL', icon: 'SiMysql', category: 'Databases' },
  { id: 'mongodb', name: 'MongoDB', icon: 'SiMongodb', category: 'Databases' },
  { id: 'postgresql', name: 'PostgreSQL', icon: 'SiPostgresql', category: 'Databases' },
  { id: 'firebase', name: 'Firebase', icon: 'SiFirebase', category: 'Databases' },
  { id: 'supabase', name: 'Supabase', icon: 'SiSupabase', category: 'Databases' },
  // AI & Machine Learning
  { id: 'tensorflow', name: 'TensorFlow', icon: 'SiTensorflow', category: 'AI & Machine Learning' },
  { id: 'scikitlearn', name: 'Scikit-learn', icon: 'SiScikitlearn', category: 'AI & Machine Learning' },
  { id: 'pandas', name: 'Pandas', icon: 'SiPandas', category: 'AI & Machine Learning' },
  { id: 'numpy', name: 'NumPy', icon: 'SiNumpy', category: 'AI & Machine Learning' },
  { id: 'langchain', name: 'LangChain', icon: 'SiLangchain', category: 'AI & Machine Learning' },
  // Cloud
  { id: 'aws', name: 'AWS', icon: 'SiAmazonwebservices', category: 'Cloud', description: 'Amazon Web Services is a comprehensive, evolving cloud computing platform provided by Amazon that includes mixtures of infrastructure-as-a-service.', utilization: 'Deployed web applications, configured S3 storage buckets, and configured serverless lambda routes to host portfolio services.', learning: 'Studied cloud infrastructure components, IAM rules, and serverless compute pipelines via AWS Academy courses.', certifications: ['AWS Cloud Practitioner'], projects: ['BuildathonAI'], experience: 'Intermediate', relatedSkills: ['gcp', 'docker', 'git'] },
  { id: 'gcp', name: 'Google Cloud', icon: 'SiGooglecloud', category: 'Cloud' },
  { id: 'vercel', name: 'Vercel', icon: 'SiVercel', category: 'Cloud' },
  { id: 'netlify', name: 'Netlify', icon: 'SiNetlify', category: 'Cloud' },
  // Developer Tools
  { id: 'git', name: 'Git', icon: 'SiGit', category: 'Developer Tools', description: 'A free and open source distributed version control system designed to handle everything from small to very large projects with speed and efficiency.', utilization: 'Used Git daily across all code repositories to manage branch merges, pull requests, version releases, and collaborative commit histories.', learning: 'Self-taught through code collaboration, resolving complex merge conflicts, and managing team commits on open-source repositories.', certifications: ['Google AI Essentials'], projects: ['NeuroCompanion', 'Mystos', 'DevArchive', 'VitalSync', 'BuildathonAI', 'QuickBite'], experience: 'Advanced', relatedSkills: ['github', 'vscode', 'docker'] },
  { id: 'github', name: 'GitHub', icon: 'SiGithub', category: 'Developer Tools' },
  { id: 'vscode', name: 'VS Code', icon: 'SiVisualstudiocode', category: 'Developer Tools' },
  { id: 'docker', name: 'Docker', icon: 'SiDocker', category: 'Developer Tools' },
  { id: 'postman', name: 'Postman', icon: 'SiPostman', category: 'Developer Tools' },
  { id: 'figma', name: 'Figma', icon: 'SiFigma', category: 'Developer Tools' },
];

async function seed() {
  console.log('Starting database seeding...');
  
  try {
    // 1. Seed Config sub-documents
    console.log('Seeding config doc: hero...');
    await setDoc(doc(db, 'config', 'hero'), heroData);
    
    console.log('Seeding config doc: about...');
    await setDoc(doc(db, 'config', 'about'), aboutData);
    
    console.log('Seeding config doc: contact...');
    await setDoc(doc(db, 'config', 'contact'), contactData);
    
    console.log('Seeding config doc: social...');
    await setDoc(doc(db, 'config', 'social'), socialLinksData);
    
    console.log('Seeding config doc: settings...');
    await setDoc(doc(db, 'config', 'settings'), settingsData);

    // 2. Seed Assets
    console.log('Seeding assets doc: global...');
    await setDoc(doc(db, 'assets', 'global'), assetsData);

    // 3. Seed Skills collection
    console.log('Seeding skills collection...');
    for (const skill of skillsData) {
      await setDoc(doc(db, 'skills', skill.id), skill);
    }

    // 4. Seed Projects collection
    console.log('Seeding projects collection...');
    for (const project of projectsData) {
      await setDoc(doc(db, 'projects', project.id), project);
    }

    // 5. Seed Achievements collection
    console.log('Seeding achievements collection...');
    for (const achievement of achievementsData) {
      await setDoc(doc(db, 'achievements', achievement.id), achievement);
    }

    // 6. Seed Experiences collection
    console.log('Seeding experiences collection...');
    for (const exp of experiencesData) {
      await setDoc(doc(db, 'experiences', exp.id), exp);
    }

    console.log('Database seeding successfully completed! 🎉');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
