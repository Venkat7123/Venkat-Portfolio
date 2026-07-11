// skills.ts — Scene 4 skills data
// Future: replace with supabase.from('skills').select('*').order('category')

export interface Skill {
  id: string;
  name: string;
  icon: string; // react-icons component name or emoji fallback
  category: SkillCategory;
  description?: string;
  utilization?: string;
  learning?: string;
  certifications?: string[];
  projects?: string[];
  experience?: string; // Optional experience level
  relatedSkills?: string[]; // Closely related technology IDs
}

export type SkillCategory =
  | 'Programming Languages'
  | 'Frontend'
  | 'Backend'
  | 'Databases'
  | 'AI & Machine Learning'
  | 'Cloud'
  | 'Developer Tools';

export const skillCategories: SkillCategory[] = [
  'Programming Languages',
  'Frontend',
  'Backend',
  'Databases',
  'AI & Machine Learning',
  'Cloud',
  'Developer Tools',
];

export const skills: Skill[] = [
  // Programming Languages
  { 
    id: 'java', 
    name: 'Java', 
    icon: 'SiJava', 
    category: 'Programming Languages',
    description: 'An object-oriented, concurrent, and general-purpose programming language designed to have as few implementation dependencies as possible.',
    utilization: 'Leveraged Java during academic and personal projects to build concurrent data structures, backend system microservices, and object-oriented architectures.',
    learning: 'Learned through structured computer science coursework, practicing complex algorithms, and building object-oriented desktop and backend applications.',
    certifications: ['oracle-java'],
    projects: ['vitalsync'],
    experience: 'Intermediate',
    relatedSkills: ['springboot', 'sql', 'git', 'c']
  },
  { 
    id: 'python', 
    name: 'Python', 
    icon: 'SiPython', 
    category: 'Programming Languages',
    description: 'A versatile, high-level programming language highly favored for machine learning, artificial intelligence, scripting, and web backend development.',
    utilization: 'Used Python as the core language to train and test machine learning models, implement data cleaning pipelines, and write automated web scraper scripts.',
    learning: 'Acquired proficiency through building data processing projects, training neural networks, and self-studying modern data science tools.',
    certifications: ['forage-goldman', 'forage-jpmc'],
    projects: ['resume-ranker'],
    experience: 'Advanced',
    relatedSkills: ['tensorflow', 'scikitlearn', 'pandas', 'numpy', 'langchain']
  },
  { 
    id: 'javascript', 
    name: 'JavaScript', 
    icon: 'SiJavascript', 
    category: 'Programming Languages',
    description: 'A lightweight, interpreted, or just-in-time compiled programming language with first-class functions, most well-known as the scripting language for Web pages.',
    utilization: 'Developed highly interactive frontend user interfaces and asynchronous backend servers utilizing JavaScript features.',
    learning: 'Self-taught and refined through building a variety of full-stack projects, studying closures, prototypes, and asynchronous execution patterns.',
    projects: ['eclipse', 'seva', 'mystos', 'electron', 'biddy'],
    certifications: ['secretary-fsd'],
    experience: 'Advanced',
    relatedSkills: ['typescript', 'react', 'nodejs', 'express']
  },
  { 
    id: 'typescript', 
    name: 'TypeScript', 
    icon: 'SiTypescript', 
    category: 'Programming Languages',
    description: 'A strongly typed programming language that builds on JavaScript, giving you better tooling at any scale.',
    utilization: 'Implemented type-safe interfaces, state stores, and modular components in complex React applications and Node.js backend services.',
    learning: 'Mastered through developing complex frontend applications, integrating third-party APIs with type definitions, and studying advanced TypeScript concepts.',
    projects: ['electron', 'biddy', 'mystos', 'vitalsync'],
    certifications: ['secretary-fsd'],
    experience: 'Advanced',
    relatedSkills: ['javascript', 'react', 'nodejs', 'express']
  },
  { 
    id: 'c', 
    name: 'C', 
    icon: 'SiC', 
    category: 'Programming Languages',
    description: 'A general-purpose, procedural computer programming language supporting structured programming, lexical variable scope, and recursion.',
    utilization: 'Used C to implement low-level data structures, understand memory management, pointer manipulation, and operating system basics.',
    learning: 'Studied through core academic computer science courses, focusing on system-level programming and algorithm efficiency.',
    projects: [],
    certifications: [],
    experience: 'Intermediate',
    relatedSkills: ['java', 'git']
  },
  { 
    id: 'sql', 
    name: 'SQL', 
    icon: 'SiMysql', 
    category: 'Programming Languages',
    description: 'A domain-specific language used in programming and designed for managing data held in a relational database management system.',
    utilization: 'Structured relational database schemas, composed complex queries, joins, and indexing schemas for healthcare and backend applications.',
    learning: 'Studied relational database theories, practiced query optimization, and structured database integrations in full-stack projects.',
    projects: [],
    certifications: [],
    experience: 'Advanced',
    relatedSkills: ['postgresql', 'mysql', 'springboot', 'nodejs']
  },

  // Frontend
  { 
    id: 'react', 
    name: 'React', 
    icon: 'SiReact', 
    category: 'Frontend',
    description: 'A popular declarative, component-based frontend library for building highly interactive and responsive web user interfaces.',
    utilization: 'Utilized React to structure the components of this scroll-driven interactive portfolio, building custom grid animations, floating modals, and responsive views.',
    learning: 'Learned React through practical project building, building single-page applications, and studying modern React hooks and state management guides.',
    certifications: ['secretary-fsd', 'react-gfg'],
    projects: ['eclipse', 'seva', 'mystos', 'electron', 'biddy'],
    experience: 'Advanced',
    relatedSkills: ['typescript', 'javascript', 'html', 'css', 'tailwind', 'framermotion']
  },
  { 
    id: 'html', 
    name: 'HTML5', 
    icon: 'SiHtml5', 
    category: 'Frontend',
    description: 'The standard markup language for documents designed to be displayed in a web browser, supported by technologies such as CSS and JavaScript.',
    utilization: 'Structured modern web pages with semantic layout elements, ensuring accessibility, search engine friendliness, and clean visual structures.',
    learning: 'Mastered web standards, semantic structures, and browser rendering models through building numerous responsive layouts.',
    projects: ['eclipse', 'seva', 'mystos', 'electron', 'biddy'],
    certifications: [],
    experience: 'Advanced',
    relatedSkills: ['css', 'javascript', 'react']
  },
  { 
    id: 'css', 
    name: 'CSS3', 
    icon: 'SiCss3', 
    category: 'Frontend',
    description: 'A style sheet language used for describing the presentation of a document written in a markup language like HTML.',
    utilization: 'Crafted rich visual layouts, custom animations, keyframe transitions, and responsive grid structures using vanilla CSS.',
    learning: 'Self-studied layout paradigms including Flexbox, CSS Grid, custom properties, and browser rendering pipelines.',
    projects: ['eclipse', 'seva', 'mystos', 'electron', 'biddy'],
    certifications: [],
    experience: 'Advanced',
    relatedSkills: ['html', 'tailwind', 'react']
  },
  { 
    id: 'tailwind', 
    name: 'Tailwind CSS', 
    icon: 'SiTailwindcss', 
    category: 'Frontend',
    description: 'A utility-first CSS framework for rapidly building custom user interfaces without leaving your HTML.',
    utilization: 'Leveraged Tailwind CSS to styled and construct component layouts quickly, maintaining design system guidelines and responsiveness.',
    learning: 'Learned through official guides and practical project implementation, structuring custom theme config extensions.',
    projects: ['eclipse', 'seva', 'mystos', 'electron', 'biddy'],
    certifications: [],
    experience: 'Advanced',
    relatedSkills: ['css', 'react', 'html']
  },
  { 
    id: 'framermotion', 
    name: 'Framer Motion', 
    icon: 'SiFramer', 
    category: 'Frontend',
    description: 'A production-ready motion library for React that makes building complex animations and physics interactions simple and intuitive.',
    utilization: 'Crafted smooth scroll animations, page transitions, and interactive floating interface gestures across portfolio layouts.',
    learning: 'Explored spring dynamics, layout animations, gestures, and staggered entry pipelines via official documentation.',
    projects: ['electron'],
    certifications: [],
    experience: 'Intermediate',
    relatedSkills: ['react', 'css']
  },
  { 
    id: 'nextjs', 
    name: 'Next.js', 
    icon: 'SiNextdotjs', 
    category: 'Frontend',
    description: 'A React framework that provides building blocks to create web applications with server-side rendering and static site generation.',
    utilization: 'Used Next.js for server-side rendered applications, optimized routing, and SEO-friendly architectures.',
    learning: 'Learned through reading official Next.js documentation and building full-stack React projects.',
    certifications: [],
    projects: ['vitalsync'],
    experience: 'Advanced',
    relatedSkills: ['react', 'typescript', 'nodejs']
  },

  // Backend
  { 
    id: 'nodejs', 
    name: 'Node.js', 
    icon: 'SiNodedotjs', 
    category: 'Backend',
    description: 'An open-source, cross-platform JavaScript runtime environment that executes JavaScript code outside a web browser, ideal for scalable servers.',
    utilization: 'Developed asynchronous REST APIs, middleware filters, and background tasks using Node.js for portfolio project backend servers.',
    learning: 'Mastered Node.js by developing backends for full-stack apps, studying the event loop architecture, and building package managers.',
    certifications: ['secretary-fsd'],
    projects: ['eclipse', 'auto-triage', 'seva', 'mystos', 'electron', 'biddy'],
    experience: 'Advanced',
    relatedSkills: ['express', 'javascript', 'mongodb', 'postgresql', 'rest']
  },
  { 
    id: 'express', 
    name: 'Express.js', 
    icon: 'SiExpress', 
    category: 'Backend',
    description: 'A minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications.',
    utilization: 'Built robust server routing systems, controller handlers, validation middlewares, and error-handling pipelines.',
    learning: 'Designed and deployed numerous REST APIs using Express, focusing on server modularity and security implementations.',
    projects: ['eclipse', 'auto-triage', 'seva', 'mystos', 'electron', 'biddy'],
    certifications: ['secretary-fsd'],
    experience: 'Advanced',
    relatedSkills: ['nodejs', 'rest', 'javascript']
  },
  { 
    id: 'springboot', 
    name: 'Spring Boot', 
    icon: 'SiSpringboot', 
    category: 'Backend',
    description: 'An open-source Java-based framework used to create microservices and stand-alone, production-ready Spring applications.',
    utilization: 'Architected robust and secure enterprise Java backends, integrating JWT authorization and entity relationship mappings.',
    learning: 'Learned through constructing structured backend microservices and studying Java enterprise design patterns.',
    projects: ['vitalsync'],
    certifications: ['oracle-java'],
    experience: 'Intermediate',
    relatedSkills: ['java', 'sql', 'postgresql', 'rest']
  },
  { 
    id: 'fastapi', 
    name: 'FastAPI', 
    icon: 'SiFastapi', 
    category: 'Backend',
    description: 'A modern, fast (high-performance), web framework for building APIs with Python 3.8+ based on standard Python type hints.',
    utilization: 'Used FastAPI to spin up lightweight machine learning model inference servers and clean REST endpoints.',
    learning: 'Explored Pydantic validation, asynchronous endpoints, and OpenAPI auto-generation guides.',
    projects: ['resume-ranker'],
    certifications: [],
    experience: 'Intermediate',
    relatedSkills: ['python', 'rest']
  },
  { 
    id: 'rest', 
    name: 'REST APIs', 
    icon: 'SiPostman', 
    category: 'Backend',
    description: 'An architectural style for an application programming interface (API) that uses HTTP requests to access and use data.',
    utilization: 'Designed, implemented, and optimized clean stateless HTTP resource endpoints across all portfolio backend systems.',
    learning: 'Studied API design best practices, HTTP response states, middleware authentication, and route organization schemes.',
    projects: ['eclipse', 'auto-triage', 'vitalsync', 'seva', 'mystos', 'electron', 'biddy'],
    certifications: [],
    experience: 'Advanced',
    relatedSkills: ['nodejs', 'express', 'springboot', 'fastapi', 'postman']
  },
  {
    id: 'socketio',
    name: 'Socket.IO',
    icon: 'SiSocketdotio',
    category: 'Backend',
    description: 'A library that enables low-latency, bidirectional and event-based communication between a client and a server.',
    utilization: 'Implemented real-time bidirectional event communication for chat, streaming state sync, and multiplayer game interactions.',
    learning: 'Learned by building real-time applications and studying WebSocket protocol concepts.',
    certifications: [],
    projects: ['eclipse', 'biddy'],
    experience: 'Advanced',
    relatedSkills: ['nodejs', 'express', 'react']
  },

  // Databases
  { 
    id: 'mysql', 
    name: 'MySQL', 
    icon: 'SiMysql', 
    category: 'Databases',
    description: 'An open-source relational database management system based on Structured Query Language (SQL).',
    utilization: 'Constructed local databases for testing schema definitions, indexing strategies, and practicing query logic.',
    learning: 'Explored database normalization rules, transactional integrity (ACID), and compose queries.',
    projects: [],
    certifications: [],
    experience: 'Intermediate',
    relatedSkills: ['sql', 'postgresql']
  },
  { 
    id: 'mongodb', 
    name: 'MongoDB', 
    icon: 'SiMongodb', 
    category: 'Databases',
    description: 'A source-available cross-platform document-oriented database program, classified as a NoSQL database.',
    utilization: 'Structured document schemas, aggregate pipelines, and configured cluster storage buckets for streaming platforms.',
    learning: 'Learned schema design patterns, document linking versus embedding, and index building.',
    projects: ['eclipse'],
    certifications: [],
    experience: 'Advanced',
    relatedSkills: ['nodejs', 'express']
  },
  { 
    id: 'postgresql', 
    name: 'PostgreSQL', 
    icon: 'SiPostgresql', 
    category: 'Databases',
    description: 'A free and open-source relational database management system emphasizing extensibility and SQL compliance.',
    utilization: 'Designed database tables, foreign-key relations, indexes, and connected PostgreSQL to Spring Boot instances.',
    learning: 'Practiced advanced SQL scripting, composite key structures, and transactional constraints.',
    projects: ['vitalsync'],
    certifications: [],
    experience: 'Advanced',
    relatedSkills: ['sql', 'springboot', 'supabase']
  },
  { 
    id: 'firebase', 
    name: 'Firebase', 
    icon: 'SiFirebase', 
    category: 'Databases',
    description: 'A platform developed by Google for creating mobile and web applications, featuring Realtime Database, Firestore, and Auth.',
    utilization: 'Utilized Firebase Firestore for real-time data sync and Firebase Auth for secure Google/Email sign-in.',
    learning: 'Explored non-relational document syncing, rule-based database authorization, and cloud function routes.',
    projects: ['seva', 'electron'],
    certifications: [],
    experience: 'Advanced',
    relatedSkills: ['react', 'gcp']
  },
  { 
    id: 'supabase', 
    name: 'Supabase', 
    icon: 'SiSupabase', 
    category: 'Databases',
    description: 'An open source Firebase alternative, providing database, authentication, instant APIs, Edge Functions, and Realtime subscriptions.',
    utilization: 'Leveraged Supabase PostgreSQL databases and secure asset storage buckets for medical report analysis platforms.',
    learning: 'Studied Supabase client integrations, row-level security (RLS), and database file storage.',
    projects: ['vitalsync'],
    certifications: [],
    experience: 'Advanced',
    relatedSkills: ['postgresql', 'react']
  },
  {
    id: 'redis',
    name: 'Redis',
    icon: 'SiRedis',
    category: 'Databases',
    description: 'An open source, in-memory data structure store, used as a database, cache, and message broker.',
    utilization: 'Integrated Redis to cache frequent database requests and manage active sessions for streaming systems.',
    learning: 'Explored in-memory caching techniques, publish/subscribe messaging paradigms, and key-value datastore management.',
    certifications: [],
    projects: ['eclipse'],
    experience: 'Intermediate',
    relatedSkills: ['nodejs', 'mongodb', 'postgresql']
  },

  // AI & Machine Learning
  { 
    id: 'tensorflow', 
    name: 'TensorFlow', 
    icon: 'SiTensorflow', 
    category: 'AI & Machine Learning',
    description: 'A free and open-source software library for machine learning and artificial intelligence.',
    utilization: 'Constructed, trained, and evaluated neural network models for predictive tasks.',
    learning: 'Learned deep learning principles, model fitting, and activation pipelines through practical projects.',
    projects: [],
    certifications: ['aws-certified', 'microsoft-badges'],
    experience: 'Intermediate',
    relatedSkills: ['python', 'scikitlearn', 'numpy']
  },
  { 
    id: 'scikitlearn', 
    name: 'Scikit-learn', 
    icon: 'SiScikitlearn', 
    category: 'AI & Machine Learning',
    description: 'A free software machine learning library for the Python programming language.',
    utilization: 'Applied traditional classification, regression, and clustering algorithms to structured datasets.',
    learning: 'Mastered preprocessing pipelines, feature engineering, and model validation techniques.',
    projects: [],
    certifications: ['aws-certified', 'microsoft-badges'],
    experience: 'Advanced',
    relatedSkills: ['python', 'tensorflow', 'pandas', 'numpy']
  },
  { 
    id: 'pandas', 
    name: 'Pandas', 
    icon: 'SiPandas', 
    category: 'AI & Machine Learning',
    description: 'A software library written for the Python programming language for data manipulation and analysis.',
    utilization: 'Conducted exploratory data analysis, handled missing values, and restructured tabular files.',
    learning: 'Refined data wrangling capabilities by implementing complex mapping and grouping scripts.',
    projects: [],
    certifications: ['forage-goldman', 'forage-jpmc'],
    experience: 'Advanced',
    relatedSkills: ['python', 'numpy', 'scikitlearn']
  },
  { 
    id: 'numpy', 
    name: 'NumPy', 
    icon: 'SiNumpy', 
    category: 'AI & Machine Learning',
    description: 'A library for the Python programming language, adding support for large, multi-dimensional arrays and matrices.',
    utilization: 'Performed matrix mathematics, vector operations, and array indexing inside machine learning pipelines.',
    learning: 'Acquired efficiency with vectorization techniques to avoid slow iterative loops.',
    projects: [],
    certifications: [],
    experience: 'Advanced',
    relatedSkills: ['python', 'pandas', 'tensorflow']
  },
  { 
    id: 'langchain', 
    name: 'LangChain', 
    icon: 'SiLangchain', 
    category: 'AI & Machine Learning',
    description: 'A framework designed to simplify the creation of applications using large language models (LLMs).',
    utilization: 'Constructed LLM application pipelines, prompt templates, and local execution pipelines.',
    learning: 'Studied LLM agent structures, memory contexts, and document loading extensions.',
    projects: [],
    certifications: [],
    experience: 'Intermediate',
    relatedSkills: ['python']
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    icon: 'SiGooglegemini',
    category: 'AI & Machine Learning',
    description: 'A family of multimodal large language models developed by Google, designed to understand and operate across text, code, audio, image, and video.',
    utilization: 'Integrated Gemini APIs for generative AI capabilities, context-aware chatting, and automated categorization.',
    learning: 'Learned API integration, prompt engineering, and multimodal processing via Google developer guides.',
    certifications: [],
    projects: ['vitalsync', 'seva', 'electron'],
    experience: 'Advanced',
    relatedSkills: ['python', 'nodejs', 'gcp']
  },
  {
    id: 'gradio',
    name: 'Gradio',
    icon: 'SiGradio',
    category: 'AI & Machine Learning',
    description: 'An open-source Python package that allows you to quickly build a demo or web application for your machine learning model.',
    utilization: 'Used Gradio to build interactive web interfaces for testing and demonstrating machine learning ranking models.',
    learning: 'Explored rapid UI prototyping for ML models using Python-based component definitions.',
    certifications: [],
    projects: ['resume-ranker'],
    experience: 'Intermediate',
    relatedSkills: ['python', 'fastapi', 'scikitlearn']
  },

  // Cloud
  { 
    id: 'aws', 
    name: 'AWS', 
    icon: 'SiAmazonwebservices', 
    category: 'Cloud',
    description: 'Amazon Web Services is a comprehensive, evolving cloud computing platform provided by Amazon that includes mixtures of infrastructure-as-a-service.',
    utilization: 'Deployed web applications, configured S3 storage buckets, and configured serverless lambda routes to host portfolio services.',
    learning: 'Studied cloud infrastructure components, IAM rules, and serverless compute pipelines via AWS Academy courses.',
    certifications: ['aws-certified', 'ai-ascend-2026'],
    projects: ['auto-triage'],
    experience: 'Intermediate',
    relatedSkills: ['gcp', 'docker', 'git']
  },
  { 
    id: 'gcp', 
    name: 'Google Cloud', 
    icon: 'SiGooglecloud', 
    category: 'Cloud',
    description: 'A suite of cloud computing services that runs on the same infrastructure that Google uses internally for its end-user products.',
    utilization: 'Leveraged Google Cloud platforms for text-to-speech rendering, AI model executions, and structured cloud container deployments.',
    learning: 'Learned cloud-native APIs, project authorization scopes, and serverless container deployments.',
    projects: ['electron'],
    certifications: ['google-student-ambassador'],
    experience: 'Intermediate',
    relatedSkills: ['aws', 'docker', 'firebase']
  },
  { 
    id: 'vercel', 
    name: 'Vercel', 
    icon: 'SiVercel', 
    category: 'Cloud',
    description: 'A cloud platform for static sites and Serverless Functions that fits perfectly with your workflow, especially React applications.',
    utilization: 'Deployed front-end builds, managed domain setups, serverless route bindings, and environments for web apps.',
    learning: 'Studied automated CI/CD pipelines, build configurations, and edge network delivery.',
    projects: ['eclipse', 'vitalsync', 'biddy'],
    certifications: [],
    experience: 'Advanced',
    relatedSkills: ['react', 'github']
  },
  { 
    id: 'netlify', 
    name: 'Netlify', 
    icon: 'SiNetlify', 
    category: 'Cloud',
    description: 'An intuitive web development platform that offers build internationalization, cloud deployment pipelines, and global delivery.',
    utilization: 'Deployed web projects, configured webhook integrations, and built preview triggers.',
    learning: 'Managed repository hooks, domain mappings, and build path optimization routes.',
    projects: [],
    certifications: [],
    experience: 'Advanced',
    relatedSkills: ['react', 'github']
  },
  { 
    id: 'cloudinary', 
    name: 'Cloudinary', 
    icon: 'SiCloudinary', 
    category: 'Cloud',
    description: 'An end-to-end image and video management solution for websites and mobile apps, covering everything from uploads to delivery.',
    utilization: 'Utilized Cloudinary for secure media storage, dynamic audio fetching, and optimized content delivery networks.',
    learning: 'Studied media delivery pipelines and SDK integration for storing large audio and image files.',
    certifications: [],
    projects: ['eclipse'],
    experience: 'Intermediate',
    relatedSkills: ['nodejs', 'react', 'aws']
  },

  // Developer Tools
  { 
    id: 'git', 
    name: 'Git', 
    icon: 'SiGit', 
    category: 'Developer Tools',
    description: 'A free and open source distributed version control system designed to handle everything from small to very large projects with speed and efficiency.',
    utilization: 'Used Git daily across all code repositories to manage branch merges, pull requests, version releases, and collaborative commit histories.',
    learning: 'Self-taught through code collaboration, resolving complex merge conflicts, and managing team commits on open-source repositories.',
    certifications: [],
    projects: ['eclipse', 'auto-triage', 'vitalsync', 'seva', 'mystos', 'electron', 'biddy'],
    experience: 'Advanced',
    relatedSkills: ['github', 'vscode', 'docker']
  },
  { 
    id: 'github', 
    name: 'GitHub', 
    icon: 'SiGithub', 
    category: 'Developer Tools',
    description: 'A provider of Internet hosting for software development and version control using Git, offering collaborative tools.',
    utilization: 'Hosted all portfolio source code, managed pull requests, automated webhooks, issues, and repository settings.',
    learning: 'Coordinated shared development repositories, structured branch rules, and implemented automated deployment integrations.',
    projects: ['eclipse', 'auto-triage', 'vitalsync', 'seva', 'mystos', 'electron', 'biddy'],
    certifications: [],
    experience: 'Advanced',
    relatedSkills: ['git', 'vscode']
  },
  { 
    id: 'vscode', 
    name: 'VS Code', 
    icon: 'SiVisualstudiocode', 
    category: 'Developer Tools',
    description: 'A streamlined code editor with support for development operations like debugging, task execution, and version control.',
    utilization: 'Used as the primary IDE for all software design, extension integrations, coding, debugging, and linting routines.',
    learning: 'Personalized development shortcuts, integrated extensions, workspace setups, and debug configurations.',
    projects: [],
    certifications: [],
    experience: 'Advanced',
    relatedSkills: ['git', 'github']
  },
  { 
    id: 'docker', 
    name: 'Docker', 
    icon: 'SiDocker', 
    category: 'Developer Tools',
    description: 'A set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.',
    utilization: 'Constructed docker files to containerize runtime services, ensuring development and staging env consistency.',
    learning: 'Studied container layers, volume bindings, network isolation, and composed container groups.',
    projects: [],
    certifications: ['aws-certified'],
    experience: 'Intermediate',
    relatedSkills: ['git', 'aws']
  },
  { 
    id: 'postman', 
    name: 'Postman', 
    icon: 'SiPostman', 
    category: 'Developer Tools',
    description: 'An API platform for building and using APIs, simplifying each step of the API lifecycle and streamlining collaboration.',
    utilization: 'Constructed API test requests, validated response schemas, authorized header contexts, and managed collection suites.',
    learning: 'Designed API testing sequences, environment variable setups, and automated mock testing paths.',
    projects: ['eclipse', 'vitalsync', 'seva', 'mystos', 'electron', 'biddy'],
    certifications: [],
    experience: 'Advanced',
    relatedSkills: ['rest', 'express', 'springboot']
  },
  { 
    id: 'figma', 
    name: 'Figma', 
    icon: 'SiFigma', 
    category: 'Developer Tools',
    description: 'A collaborative web application for interface design, with additional offline features enabled by desktop applications.',
    utilization: 'Drafted interactive wireframes, styled vector shapes, designed visual prototypes, and inspected component margins.',
    learning: 'Learned UI design methodologies, vector scaling, components, variants, and auto-layout spacing guides.',
    projects: [],
    certifications: [],
    experience: 'Intermediate',
    relatedSkills: ['html', 'css']
  }
];

export const skillsByCategory = skillCategories.reduce(
  (acc, category) => {
    acc[category] = skills.filter((s) => s.category === category);
    return acc;
  },
  {} as Record<SkillCategory, Skill[]>
);


