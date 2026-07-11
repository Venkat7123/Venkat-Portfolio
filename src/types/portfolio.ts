export type ProjectStatus = 'Completed' | 'In Progress' | 'Research';

export interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  techStack: string[];
  githubUrl: string;
  demoUrl: string;
  status: ProjectStatus;
  order: number;
  problemSolved?: string;
  contribution?: string;
  demoVideoUrl?: string;
  gallery?: string[];
}

export type SkillCategory =
  | 'Programming Languages'
  | 'Frontend'
  | 'Backend'
  | 'Databases'
  | 'AI & Machine Learning'
  | 'Cloud'
  | 'Developer Tools';

export interface Skill {
  id: string;
  name: string;
  icon: string; // React Icons identifier (e.g. 'SiJava')
  category: SkillCategory;
  description?: string;
  utilization?: string;
  learning?: string;
  certifications?: string[];
  projects?: string[];
  experience?: string;
  relatedSkills?: string[];
  order?: number;
}

export type AchievementType = 'Certificate' | 'Badge' | 'Award' | 'Leadership' | 'Hackathon';

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  description: string;
  type: AchievementType;
  date: string;
  icon: string;
  url?: string;
  credentialId?: string; // e.g. "Cert ID: 123456"
  credentialUrl?: string; // Credential verification web address

}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  description: string;
  skills?: string[];
  order: number;
}

export interface HeroData {
  name: string;
  greeting: string;
  roles: string[];
  bio: string;
  availability: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  icon: string;
}

export interface AboutData {
  description: string;
  stats: Stat[];
}

export interface ContactData {
  email: string;
  phone: string;
  location: string;
  availability: string;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  icon: string;
}

export interface SiteSettings {
  siteTitle: string;
  ownerName: string;
  totalScenes: number;
  videoOverlayOpacity: number;
  loaderDurationMs: number;
  footerTechChips: string[];
}

export interface AssetConfig {
  videoBackgroundUrl: string;
  resumeUrl: string;
  avatarUrls: {
    scene1: string;
    scene2: string;
    scene3: string;
    scene4: string;
    scene5: string;
    scene6: string;
    scene7: string;
    scene8: string;
    [key: string]: string;
  };
}

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  contact: ContactData;
  socialLinks: SocialLink[];
  settings: SiteSettings;
  skills: Skill[];
  projects: Project[];
  achievements: Achievement[];
  experiences: Experience[];
  assets: AssetConfig;
}
