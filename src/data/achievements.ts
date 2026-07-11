// achievements.ts — Scene 6 data
// Future: replace with supabase.from('achievements').select('*')

export type AchievementType = 'Certificate' | 'Badge' | 'Award' | 'Leadership' | 'Hackathon';

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  description: string;
  type: AchievementType;
  date: string;
  icon: string;
  credentialId?: string; // e.g. "Cert ID: 123456"
  credentialUrl?: string; // Credential verification web address
}

export const achievements: Achievement[] = [
  {
    id: 'google-student-ambassador',
    title: 'Google Student Ambassador',
    issuer: 'Google',
    description: 'Chosen as campus ambassador to coordinate Google Gemini product adoption events for over 100 university participants.',
    type: 'Leadership',
    date: 'Apr 2026 – Present',
    icon: '👑',
  },
  {
    id: 'secretary-fsd',
    title: 'Secretary of Full Stack Development',
    issuer: 'Microsoft Club SEC',
    description: 'Mentored over 30 aspiring developers in full-stack technologies including React.js, Node.js, REST APIs.',
    type: 'Leadership',
    date: 'Jan 2026 – Present',
    icon: '🧑‍🏫',
  },
  {
    id: 'oracle-java',
    title: 'Oracle Java SE 21 Developer Professional Certification',
    issuer: 'Oracle',
    description: 'Industry-recognized certification; completed as a second-year undergraduate.',
    type: 'Certificate',
    date: 'Nov 2025',
    icon: '☕',
    credentialId: '103290297JSE21OCP',
    credentialUrl: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=AC2E84679EBA290DE5C2615B179EB6B9C11BDFA769DEF6C2EF691D1C8392794B'
  },
  {
    id: 'react-gfg',
    title: 'React JS Development - Self Paced',
    issuer: 'GeeksforGeeks',
    description: 'Comprehensive self-paced course covering core React concepts, modern hooks, and component architecture.',
    type: 'Certificate',
    date: 'Feb 2026',
    icon: '⚛️',
    credentialId: 'b10d7ccd63cf3b9bc045146b693a08e0',
    credentialUrl: 'https://media.geeksforgeeks.org/courses/certificates/b10d7ccd63cf3b9bc045146b693a08e0.pdf'
  },
  {
    id: 'cardano-hackathon',
    title: 'Cardano Asia Hackathon Finalist',
    issuer: 'Cardano',
    description: 'Selected as finalist among international teams for Mystos, a privacy-focused Web3 AI wallet.',
    type: 'Hackathon',
    date: 'Dec 2025',
    icon: '⚡',
  },
  {
    id: 'leetcode',
    title: 'LeetCode 350+ Problems Solved',
    issuer: 'LeetCode',
    description: 'Earned 50 Days Badge (2025 & 2026) and 100 Days Badge (2026), with a contest rating of 1646.',
    type: 'Badge',
    date: 'Sep 2024 – Present',
    icon: '🧩',
  },
  {
    id: 'aws-certified',
    title: 'AWS Certified',
    issuer: 'AWS',
    description: 'Introduction to Cloud, Generative AI Foundations, Machine Learning Foundations.',
    type: 'Certificate',
    date: 'Jan 2026',
    icon: '☁️',
    credentialUrl: 'https://www.credly.com/users/venkat7123/badges/credly'
  },
  {
    id: 'microsoft-badges',
    title: 'Microsoft Skill Badges',
    issuer: 'Microsoft',
    description: 'Azure Cloud, Generative AI, Applied AI Challenges.',
    type: 'Badge',
    date: 'Oct 2025',
    icon: '🎖️',
    credentialUrl: 'https://www.credly.com/users/venkat7123/badges/credly'
  },
  {
    id: 'ai-ascend-2026',
    title: 'AI Ascend 2026',
    issuer: 'Saveetha Engineering College',
    description: 'Completed AI Ascend 2026 program focusing on Amazon Web Services (AWS) deployment and AI integrations.',
    type: 'Certificate',
    date: 'May 2026',
    icon: '🏅',
    credentialId: 'NWOA2Q-CE007225',
    credentialUrl: 'https://media.licdn.com/dms/image/v2/D562DAQELs_Ti__9zpw/profile-treasury-image-shrink_1280_1280/B56Z4MVyrLIQAY-/0/1778323499994?e=1784379600&v=beta&t=txepDm1xsQIy7P0pNIsPJZDTO60I8gyu7QF6SkQRX5I'
  },
  {
    id: 'forage-goldman',
    title: 'Goldman Sachs - Operations Job Simulation',
    issuer: 'Forage',
    description: 'Completed practical tasks in Data Analysis, Risk Management, and operational workflows.',
    type: 'Certificate',
    date: 'Apr 2025',
    icon: '💼',
    credentialId: '9Ybr8RJQgCwsPzyaY',
    credentialUrl: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/MBA4MnZTNFEoJZGnk/wNge9cjzNTXD2acrv_MBA4MnZTNFEoJZGnk_9Ybr8RJQgCwsPzyaY_1744871287799_completion_certificate.pdf'
  },
  {
    id: 'forage-jpmc',
    title: 'JPMorgan Chase & Co - Quantitative Research Job Simulation',
    issuer: 'Forage',
    description: 'Conducted quantitative research, data analysis, and utilized financial models.',
    type: 'Certificate',
    date: 'Mar 2025',
    icon: '📈',
    credentialId: 'ZanWM6cbcAAqfeTqu',
    credentialUrl: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Sj7temL583QAYpHXD/bWqaecPDbYAwSDqJy_Sj7temL583QAYpHXD_ZanWM6cbcAAqfeTqu_1743048926692_completion_certificate.pdf'
  }
];

