// Firebase implementation of IPortfolioService
// This service communicates directly with Firestore and Firebase Storage.
// All CRUD operations are performed on the remote database.

import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  query,
  orderBy,
} from 'firebase/firestore';
import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';
import { db, storage } from '@/firebase/config';
import type { IPortfolioService } from '@/services/portfolioService';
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
  AssetConfig,
} from '@/types/portfolio';

// ─── Firestore Path Helpers ─────────────────────────────────────────────────
const CONFIG_COL = 'config';
const SKILLS_COL = 'skills';
const PROJECTS_COL = 'projects';
const ACHIEVEMENTS_COL = 'achievements';
const EXPERIENCES_COL = 'experiences';
const ASSETS_COL = 'assets';
const ASSETS_GLOBAL_DOC = 'global';

function configRef(docId: string) {
  return doc(db!, CONFIG_COL, docId);
}

// ─── Firestore Service Implementation ───────────────────────────────────────
export class FirebasePortfolioService implements IPortfolioService {

  // ── Config documents (hero, about, contact, social, settings) ──────────

  async getHero(): Promise<HeroData> {
    const snap = await getDoc(configRef('hero'));
    return snap.data() as HeroData;
  }

  async updateHero(data: HeroData): Promise<void> {
    await setDoc(configRef('hero'), data);
  }

  async getAbout(): Promise<AboutData> {
    const snap = await getDoc(configRef('about'));
    return snap.data() as AboutData;
  }

  async updateAbout(data: AboutData): Promise<void> {
    await setDoc(configRef('about'), data);
  }

  async getContact(): Promise<ContactData> {
    const snap = await getDoc(configRef('contact'));
    return snap.data() as ContactData;
  }

  async updateContact(data: ContactData): Promise<void> {
    await setDoc(configRef('contact'), data);
  }

  async getSocialLinks(): Promise<SocialLink[]> {
    const snap = await getDoc(configRef('social'));
    const data = snap.data() as { links: SocialLink[] } | undefined;
    return data?.links ?? [];
  }

  async updateSocialLinks(links: SocialLink[]): Promise<void> {
    await setDoc(configRef('social'), { links });
  }

  async getSettings(): Promise<SiteSettings> {
    const snap = await getDoc(configRef('settings'));
    return snap.data() as SiteSettings;
  }

  async updateSettings(settings: SiteSettings): Promise<void> {
    await setDoc(configRef('settings'), settings);
  }

  // ── Skills collection ────────────────────────────────────────────────────

  async getSkills(): Promise<Skill[]> {
    const snap = await getDocs(collection(db!, SKILLS_COL));
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as Skill));
  }

  async addSkill(skill: Skill): Promise<void> {
    await setDoc(doc(db!, SKILLS_COL, skill.id), skill);
  }

  async updateSkill(skill: Skill): Promise<void> {
    await setDoc(doc(db!, SKILLS_COL, skill.id), skill);
  }

  async deleteSkill(id: string): Promise<void> {
    await deleteDoc(doc(db!, SKILLS_COL, id));
  }

  async reorderSkills(skills: Skill[]): Promise<void> {
    const batch = writeBatch(db!);
    skills.forEach((s) => batch.set(doc(db!, SKILLS_COL, s.id), s));
    await batch.commit();
  }

  // ── Projects collection ──────────────────────────────────────────────────

  async getProjects(): Promise<Project[]> {
    const q = query(collection(db!, PROJECTS_COL), orderBy('order'));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as Project));
  }

  async addProject(project: Project): Promise<void> {
    await setDoc(doc(db!, PROJECTS_COL, project.id), project);
  }

  async updateProject(project: Project): Promise<void> {
    await setDoc(doc(db!, PROJECTS_COL, project.id), project);
  }

  async deleteProject(id: string): Promise<void> {
    await deleteDoc(doc(db!, PROJECTS_COL, id));
  }

  async reorderProjects(projects: Project[]): Promise<void> {
    const batch = writeBatch(db!);
    projects.forEach((p, idx) =>
      batch.update(doc(db!, PROJECTS_COL, p.id), { order: idx + 1 })
    );
    await batch.commit();
  }

  // ── Achievements collection ──────────────────────────────────────────────

  async getAchievements(): Promise<Achievement[]> {
    const snap = await getDocs(collection(db!, ACHIEVEMENTS_COL));
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as Achievement));
  }

  async addAchievement(achievement: Achievement): Promise<void> {
    await setDoc(doc(db!, ACHIEVEMENTS_COL, achievement.id), achievement);
  }

  async updateAchievement(achievement: Achievement): Promise<void> {
    await setDoc(doc(db!, ACHIEVEMENTS_COL, achievement.id), achievement);
  }

  async deleteAchievement(id: string): Promise<void> {
    await deleteDoc(doc(db!, ACHIEVEMENTS_COL, id));
  }

  // ── Experiences collection ───────────────────────────────────────────────

  async getExperiences(): Promise<Experience[]> {
    const q = query(collection(db!, EXPERIENCES_COL), orderBy('order'));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as Experience));
  }

  async addExperience(exp: Experience): Promise<void> {
    const docRef = await addDoc(collection(db!, EXPERIENCES_COL), exp);
    await updateDoc(docRef, { id: docRef.id });
  }

  async updateExperience(exp: Experience): Promise<void> {
    await setDoc(doc(db!, EXPERIENCES_COL, exp.id), exp);
  }

  async deleteExperience(id: string): Promise<void> {
    await deleteDoc(doc(db!, EXPERIENCES_COL, id));
  }

  async reorderExperiences(exps: Experience[]): Promise<void> {
    const batch = writeBatch(db!);
    exps.forEach((e, idx) =>
      batch.update(doc(db!, EXPERIENCES_COL, e.id), { order: idx + 1 })
    );
    await batch.commit();
  }

  // ── Assets document ──────────────────────────────────────────────────────

  async getAssets(): Promise<AssetConfig> {
    const snap = await getDoc(doc(db!, ASSETS_COL, ASSETS_GLOBAL_DOC));
    return snap.data() as AssetConfig;
  }

  async updateAssets(assets: AssetConfig): Promise<void> {
    await setDoc(doc(db!, ASSETS_COL, ASSETS_GLOBAL_DOC), assets);
  }

  // ── Firebase Storage Upload Utility ─────────────────────────────────────

  uploadFile(
    path: string,
    file: File,
    onProgress?: (pct: number) => void
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      const storageRef = ref(storage!, path);
      const task = uploadBytesResumable(storageRef, file);
      task.on(
        'state_changed',
        (snap) => {
          if (onProgress) {
            onProgress((snap.bytesTransferred / snap.totalBytes) * 100);
          }
        },
        reject,
        async () => {
          const url = await getDownloadURL(task.snapshot.ref);
          resolve(url);
        }
      );
    });
  }

  async deleteFile(path: string): Promise<void> {
    const storageRef = ref(storage!, path);
    await deleteObject(storageRef);
  }
}
