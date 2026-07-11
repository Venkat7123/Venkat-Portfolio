import type { 
  HeroData, 
  AboutData, 
  ContactData, 
  SocialLink, 
  SiteSettings, 
  Skill, 
  Project, 
  Achievement, 
  Experience, 
  AssetConfig 
} from '@/types/portfolio';

export interface IPortfolioService {
  getHero(): Promise<HeroData>;
  updateHero(data: HeroData): Promise<void>;

  getAbout(): Promise<AboutData>;
  updateAbout(data: AboutData): Promise<void>;

  getContact(): Promise<ContactData>;
  updateContact(data: ContactData): Promise<void>;

  getSocialLinks(): Promise<SocialLink[]>;
  updateSocialLinks(links: SocialLink[]): Promise<void>;

  getSettings(): Promise<SiteSettings>;
  updateSettings(settings: SiteSettings): Promise<void>;

  getSkills(): Promise<Skill[]>;
  addSkill(skill: Skill): Promise<void>;
  updateSkill(skill: Skill): Promise<void>;
  deleteSkill(id: string): Promise<void>;
  reorderSkills(skills: Skill[]): Promise<void>;

  getProjects(): Promise<Project[]>;
  addProject(project: Project): Promise<void>;
  updateProject(project: Project): Promise<void>;
  deleteProject(id: string): Promise<void>;
  reorderProjects(projects: Project[]): Promise<void>;

  getAchievements(): Promise<Achievement[]>;
  addAchievement(achievement: Achievement): Promise<void>;
  updateAchievement(achievement: Achievement): Promise<void>;
  deleteAchievement(id: string): Promise<void>;

  getExperiences(): Promise<Experience[]>;
  addExperience(exp: Experience): Promise<void>;
  updateExperience(exp: Experience): Promise<void>;
  deleteExperience(id: string): Promise<void>;
  reorderExperiences(exps: Experience[]): Promise<void>;

  getAssets(): Promise<AssetConfig>;
  updateAssets(assets: AssetConfig): Promise<void>;
}

// Initial imports for the MockService fallback
import { hero as initialHero } from '@/data/hero';
import { about as initialAbout } from '@/data/about';
import { contact as initialContact } from '@/data/contact';
import { socialLinks as initialSocialLinks } from '@/data/social';
import { settings as initialSettings } from '@/data/settings';
import { skills as initialSkills } from '@/data/skills';
import { projects as initialProjects } from '@/data/projects';
import { achievements as initialAchievements } from '@/data/achievements';
import { ASSETS as initialAssets } from '@/data/assets';

export class MockPortfolioService implements IPortfolioService {
  private hero = { ...initialHero };
  private about = { ...initialAbout };
  private contact = { ...initialContact };
  private socialLinks = [...initialSocialLinks];
  private settings = { 
    ...initialSettings,
    footerTechChips: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion']
  };
  private skills = [...initialSkills];
  private projects = [...initialProjects];
  private achievements = [...initialAchievements];
  private experiences: Experience[] = [
    {
      id: 'exp1',
      company: 'Freelance / Open Source',
      role: 'Full Stack Contributor',
      location: 'Remote',
      period: '2024 - Present',
      description: 'Building interactive modern web platforms and integrating generative AI APIs. Contributing to community tools.',
      order: 1
    }
  ];
  private assets: AssetConfig = {
    videoBackgroundUrl: initialAssets.video.background,
    resumeUrl: initialAssets.resume,
    avatarUrls: { ...initialAssets.avatars }
  };

  async getHero(): Promise<HeroData> {
    return { ...this.hero };
  }

  async updateHero(data: HeroData): Promise<void> {
    this.hero = { ...data };
  }

  async getAbout(): Promise<AboutData> {
    return { ...this.about };
  }

  async updateAbout(data: AboutData): Promise<void> {
    this.about = { ...data };
  }

  async getContact(): Promise<ContactData> {
    return { ...this.contact };
  }

  async updateContact(data: ContactData): Promise<void> {
    this.contact = { ...data };
  }

  async getSocialLinks(): Promise<SocialLink[]> {
    return [...this.socialLinks];
  }

  async updateSocialLinks(links: SocialLink[]): Promise<void> {
    this.socialLinks = [...links];
  }

  async getSettings(): Promise<SiteSettings> {
    return { ...this.settings };
  }

  async updateSettings(settings: SiteSettings): Promise<void> {
    this.settings = { ...settings };
  }

  async getSkills(): Promise<Skill[]> {
    return [...this.skills];
  }

  async addSkill(skill: Skill): Promise<void> {
    this.skills.push(skill);
  }

  async updateSkill(skill: Skill): Promise<void> {
    this.skills = this.skills.map(s => s.id === skill.id ? skill : s);
  }

  async deleteSkill(id: string): Promise<void> {
    this.skills = this.skills.filter(s => s.id !== id);
  }

  async reorderSkills(skills: Skill[]): Promise<void> {
    this.skills = [...skills];
  }

  async getProjects(): Promise<Project[]> {
    return [...this.projects].sort((a, b) => a.order - b.order);
  }

  async addProject(project: Project): Promise<void> {
    this.projects.push(project);
  }

  async updateProject(project: Project): Promise<void> {
    this.projects = this.projects.map(p => p.id === project.id ? project : p);
  }

  async deleteProject(id: string): Promise<void> {
    this.projects = this.projects.filter(p => p.id !== id);
  }

  async reorderProjects(projects: Project[]): Promise<void> {
    this.projects = [...projects].map((p, idx) => ({ ...p, order: idx + 1 }));
  }

  async getAchievements(): Promise<Achievement[]> {
    return [...this.achievements];
  }

  async addAchievement(achievement: Achievement): Promise<void> {
    this.achievements.push(achievement);
  }

  async updateAchievement(achievement: Achievement): Promise<void> {
    this.achievements = this.achievements.map(a => a.id === achievement.id ? achievement : a);
  }

  async deleteAchievement(id: string): Promise<void> {
    this.achievements = this.achievements.filter(a => a.id !== id);
  }

  async getExperiences(): Promise<Experience[]> {
    return [...this.experiences].sort((a, b) => a.order - b.order);
  }

  async addExperience(exp: Experience): Promise<void> {
    this.experiences.push(exp);
  }

  async updateExperience(exp: Experience): Promise<void> {
    this.experiences = this.experiences.map(e => e.id === exp.id ? exp : e);
  }

  async deleteExperience(id: string): Promise<void> {
    this.experiences = this.experiences.filter(e => e.id !== id);
  }

  async reorderExperiences(exps: Experience[]): Promise<void> {
    this.experiences = [...exps].map((e, idx) => ({ ...e, order: idx + 1 }));
  }

  async getAssets(): Promise<AssetConfig> {
    return { ...this.assets };
  }

  async updateAssets(assets: AssetConfig): Promise<void> {
    this.assets = { ...assets };
  }
}
