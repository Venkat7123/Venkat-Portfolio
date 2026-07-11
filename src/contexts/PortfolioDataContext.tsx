import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import {
  collection,
  doc,
  onSnapshot,
} from 'firebase/firestore';
import type { DocumentData } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/firebase/config';
import { getPortfolioService } from '@/services/serviceFactory';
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

// Unified snapshot of all customizable portfolio data for history tracking
export interface HistoryState {
  hero: HeroData | null;
  about: AboutData | null;
  contact: ContactData | null;
  socialLinks: SocialLink[];
  settings: SiteSettings | null;
  skills: Skill[];
  projects: Project[];
  achievements: Achievement[];
  assets: AssetConfig | null;
}

interface PortfolioDataContextValue {
  // Exposed values (either draft or db values depending on route context)
  hero: HeroData | null;
  about: AboutData | null;
  contact: ContactData | null;
  socialLinks: SocialLink[];
  settings: SiteSettings | null;
  skills: Skill[];
  projects: Project[];
  achievements: Achievement[];
  experiences: Experience[];
  assets: AssetConfig | null;
  isLoading: boolean;
  service: IPortfolioService;
  refetchAll: () => Promise<void>;

  // Visual CMS controls
  saveStatus: 'saved' | 'saving' | 'dirty' | 'error';
  hasChanges: boolean;
  saveChanges: () => Promise<void>;
  discardChanges: () => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  updateHero: (data: HeroData, immediate?: boolean) => void;
  updateAbout: (data: AboutData, immediate?: boolean) => void;
  updateContact: (data: ContactData, immediate?: boolean) => void;
  updateSocialLinks: (links: SocialLink[], immediate?: boolean) => void;
  updateSettings: (data: SiteSettings, immediate?: boolean) => void;
  updateSkills: (skills: Skill[], immediate?: boolean) => void;
  updateProjects: (projects: Project[], immediate?: boolean) => void;
  updateAchievements: (achievements: Achievement[], immediate?: boolean) => void;
  updateAssets: (assets: AssetConfig, immediate?: boolean) => void;
}

const PortfolioDataContext = createContext<PortfolioDataContextValue | null>(null);

// Helper function to sync drafts with Firestore DB collections
const syncCollection = async <T extends { id: string }>(
  draftList: T[],
  dbList: T[],
  addFn: (item: T) => Promise<void>,
  updateFn: (item: T) => Promise<void>,
  deleteFn: (id: string) => Promise<void>
) => {
  const dbMap = new Map(dbList.map(item => [item.id, item]));
  const draftMap = new Map(draftList.map(item => [item.id, item]));

  for (const draftItem of draftList) {
    const dbItem = dbMap.get(draftItem.id);
    if (!dbItem) {
      await addFn(draftItem);
    } else if (JSON.stringify(dbItem) !== JSON.stringify(draftItem)) {
      await updateFn(draftItem);
    }
  }

  for (const dbItem of dbList) {
    if (!draftMap.has(dbItem.id)) {
      await deleteFn(dbItem.id);
    }
  }
};

export function PortfolioDataProvider({
  children,
  isPreviewMode = false
}: {
  children: React.ReactNode;
  isPreviewMode?: boolean;
}) {
  const service = getPortfolioService();

  // Firestore DB states (ground truth)
  const [dbHero, setDbHero] = useState<HeroData | null>(null);
  const [dbAbout, setDbAbout] = useState<AboutData | null>(null);
  const [dbContact, setDbContact] = useState<ContactData | null>(null);
  const [dbSocialLinks, setDbSocialLinks] = useState<SocialLink[]>([]);
  const [dbSettings, setDbSettings] = useState<SiteSettings | null>(null);
  const [dbSkills, setDbSkills] = useState<Skill[]>([]);
  const [dbProjects, setDbProjects] = useState<Project[]>([]);
  const [dbAchievements, setDbAchievements] = useState<Achievement[]>([]);
  const [dbExperiences, setDbExperiences] = useState<Experience[]>([]);
  const [dbAssets, setDbAssets] = useState<AssetConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Draft states (active user modifications)
  const [draftHero, setDraftHero] = useState<HeroData | null>(null);
  const [draftAbout, setDraftAbout] = useState<AboutData | null>(null);
  const [draftContact, setDraftContact] = useState<ContactData | null>(null);
  const [draftSocialLinks, setDraftSocialLinks] = useState<SocialLink[]>([]);
  const [draftSettings, setDraftSettings] = useState<SiteSettings | null>(null);
  const [draftSkills, setDraftSkills] = useState<Skill[]>([]);
  const [draftProjects, setDraftProjects] = useState<Project[]>([]);
  const [draftAchievements, setDraftAchievements] = useState<Achievement[]>([]);
  const [draftAssets, setDraftAssets] = useState<AssetConfig | null>(null);

  // History states (Undo / Redo stack)
  const [history, setHistory] = useState<HistoryState[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const isUndoingRedoing = useRef(false);
  const lastCommittedState = useRef<string>('');
  const debounceTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // References to keep track of previous DB states to avoid overwriting edits
  const lastDbHero = useRef<HeroData | null>(null);
  const lastDbAbout = useRef<AboutData | null>(null);
  const lastDbContact = useRef<ContactData | null>(null);
  const lastDbSocialLinks = useRef<SocialLink[]>([]);
  const lastDbSettings = useRef<SiteSettings | null>(null);
  const lastDbSkills = useRef<Skill[]>([]);
  const lastDbProjects = useRef<Project[]>([]);
  const lastDbAchievements = useRef<Achievement[]>([]);
  const lastDbAssets = useRef<AssetConfig | null>(null);

  // Expose save status
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'dirty' | 'error'>('saved');

  // Load database items
  const loadAll = useCallback(async () => {
    setIsLoading(true);
    try {
      const [h, ab, ct, sl, st, sk, pr, ach, exp, ass] = await Promise.all([
        service.getHero(),
        service.getAbout(),
        service.getContact(),
        service.getSocialLinks(),
        service.getSettings(),
        service.getSkills(),
        service.getProjects(),
        service.getAchievements(),
        service.getExperiences(),
        service.getAssets(),
      ]);
      setDbHero(h);
      setDbAbout(ab);
      setDbContact(ct);
      setDbSocialLinks(sl);
      setDbSettings(st);
      setDbSkills(sk);
      setDbProjects(pr);
      setDbAchievements(ach);
      setDbExperiences(exp);
      setDbAssets(ass);
    } finally {
      setIsLoading(false);
    }
  }, [service]);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      loadAll();
      return;
    }

    const unsubs: (() => void)[] = [];
    const configUnsub = (docId: string, setter: (d: DocumentData) => void) =>
      onSnapshot(doc(db!, 'config', docId), (snap) => {
        if (snap.exists()) setter(snap.data());
      });

    unsubs.push(
      configUnsub('hero', (d) => setDbHero(d as HeroData)),
      configUnsub('about', (d) => setDbAbout(d as AboutData)),
      configUnsub('contact', (d) => setDbContact(d as ContactData)),
      configUnsub('social', (d) => setDbSocialLinks((d as { links: SocialLink[] }).links ?? [])),
      configUnsub('settings', (d) => setDbSettings(d as SiteSettings)),
      onSnapshot(collection(db!, 'skills'), (snap) => {
        setDbSkills(snap.docs.map(d => ({ id: d.id, ...d.data() } as Skill)));
      }),
      onSnapshot(collection(db!, 'projects'), (snap) => {
        const raw = snap.docs.map(d => ({ id: d.id, ...d.data() } as Project));
        setDbProjects([...raw].sort((a, b) => (a.order || 0) - (b.order || 0)));
      }),
      onSnapshot(collection(db!, 'achievements'), (snap) => {
        setDbAchievements(snap.docs.map(d => ({ id: d.id, ...d.data() } as Achievement)));
      }),
      onSnapshot(collection(db!, 'experiences'), (snap) => {
        const raw = snap.docs.map(d => ({ id: d.id, ...d.data() } as Experience));
        setDbExperiences([...raw].sort((a, b) => (a.order || 0) - (b.order || 0)));
      }),
      onSnapshot(doc(db!, 'assets', 'global'), (snap) => {
        if (snap.exists()) setDbAssets(snap.data() as AssetConfig);
      }),
    );

    setIsLoading(false);
    return () => unsubs.forEach(u => u());
  }, [loadAll]);

  // Sync draft states from DB initially and on DB updates (if not modified by user)
  useEffect(() => {
    setDraftHero(prev => (!prev || JSON.stringify(prev) === JSON.stringify(lastDbHero.current) ? dbHero : prev));
    lastDbHero.current = dbHero;
  }, [dbHero]);

  useEffect(() => {
    setDraftAbout(prev => (!prev || JSON.stringify(prev) === JSON.stringify(lastDbAbout.current) ? dbAbout : prev));
    lastDbAbout.current = dbAbout;
  }, [dbAbout]);

  useEffect(() => {
    setDraftContact(prev => (!prev || JSON.stringify(prev) === JSON.stringify(lastDbContact.current) ? dbContact : prev));
    lastDbContact.current = dbContact;
  }, [dbContact]);

  useEffect(() => {
    setDraftSocialLinks(prev => (prev.length === 0 || JSON.stringify(prev) === JSON.stringify(lastDbSocialLinks.current) ? dbSocialLinks : prev));
    lastDbSocialLinks.current = dbSocialLinks;
  }, [dbSocialLinks]);

  useEffect(() => {
    setDraftSettings(prev => (!prev || JSON.stringify(prev) === JSON.stringify(lastDbSettings.current) ? dbSettings : prev));
    lastDbSettings.current = dbSettings;
  }, [dbSettings]);

  useEffect(() => {
    setDraftSkills(prev => (prev.length === 0 || JSON.stringify(prev) === JSON.stringify(lastDbSkills.current) ? dbSkills : prev));
    lastDbSkills.current = dbSkills;
  }, [dbSkills]);

  useEffect(() => {
    setDraftProjects(prev => (prev.length === 0 || JSON.stringify(prev) === JSON.stringify(lastDbProjects.current) ? dbProjects : prev));
    lastDbProjects.current = dbProjects;
  }, [dbProjects]);

  useEffect(() => {
    setDraftAchievements(prev => (prev.length === 0 || JSON.stringify(prev) === JSON.stringify(lastDbAchievements.current) ? dbAchievements : prev));
    lastDbAchievements.current = dbAchievements;
  }, [dbAchievements]);

  useEffect(() => {
    setDraftAssets(prev => (!prev || JSON.stringify(prev) === JSON.stringify(lastDbAssets.current) ? dbAssets : prev));
    lastDbAssets.current = dbAssets;
  }, [dbAssets]);

  // Compute dirty flags
  const isHeroDirty = JSON.stringify(dbHero) !== JSON.stringify(draftHero);
  const isAboutDirty = JSON.stringify(dbAbout) !== JSON.stringify(draftAbout);
  const isContactDirty = JSON.stringify(dbContact) !== JSON.stringify(draftContact);
  const isSocialLinksDirty = JSON.stringify(dbSocialLinks) !== JSON.stringify(draftSocialLinks);
  const isSettingsDirty = JSON.stringify(dbSettings) !== JSON.stringify(draftSettings);
  const isSkillsDirty = JSON.stringify(dbSkills) !== JSON.stringify(draftSkills);
  const isProjectsDirty = JSON.stringify(dbProjects) !== JSON.stringify(draftProjects);
  const isAchievementsDirty = JSON.stringify(dbAchievements) !== JSON.stringify(draftAchievements);
  const isAssetsDirty = JSON.stringify(dbAssets) !== JSON.stringify(draftAssets);

  const hasChanges = isHeroDirty || isAboutDirty || isContactDirty || isSocialLinksDirty ||
                     isSettingsDirty || isSkillsDirty || isProjectsDirty || isAchievementsDirty || isAssetsDirty;

  useEffect(() => {
    if (saveStatus === 'saving') return;
    setSaveStatus(hasChanges ? 'dirty' : 'saved');
  }, [hasChanges]);

  // Snapshot draft state for history tracking
  const getDraftSnapshot = useCallback((): HistoryState => ({
    hero: draftHero,
    about: draftAbout,
    contact: draftContact,
    socialLinks: draftSocialLinks,
    settings: draftSettings,
    skills: draftSkills,
    projects: draftProjects,
    achievements: draftAchievements,
    assets: draftAssets
  }), [draftHero, draftAbout, draftContact, draftSocialLinks, draftSettings, draftSkills, draftProjects, draftAchievements, draftAssets]);

  // Initialize history stack
  useEffect(() => {
    if (!isLoading && dbHero && dbAbout && history.length === 0) {
      const initialSnap = getDraftSnapshot();
      setHistory([initialSnap]);
      setHistoryIndex(0);
      lastCommittedState.current = JSON.stringify(initialSnap);
    }
  }, [isLoading, dbHero, dbAbout, getDraftSnapshot, history.length]);

  // Broadcast draft state to the preview iframe
  const broadcastToPreview = useCallback((state: HistoryState) => {
    const iframe = document.getElementById('portfolio-preview-frame') as HTMLIFrameElement;
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.postMessage({
        type: 'DRAFT_UPDATE',
        data: state
      }, '*');
    }
  }, []);

  // Sync window dirty checking helper
  useEffect(() => {
    (window as any).adminFormIsDirty = hasChanges;
    return () => {
      (window as any).adminFormIsDirty = false;
    };
  }, [hasChanges]);

  // Push new state onto history stack
  const pushHistory = useCallback((state: HistoryState) => {
    const stateStr = JSON.stringify(state);
    if (stateStr === lastCommittedState.current) return;

    setHistory(prev => {
      const nextHistory = prev.slice(0, historyIndex + 1);
      nextHistory.push(JSON.parse(stateStr));
      if (nextHistory.length > 50) nextHistory.shift();
      return nextHistory;
    });
    setHistoryIndex(prev => {
      const nextIdx = prev + 1;
      return nextIdx > 49 ? 49 : nextIdx;
    });
    lastCommittedState.current = stateStr;
  }, [historyIndex]);

  // Debounced/immediate history commit trigger
  const triggerHistoryPush = useCallback((state: HistoryState, immediate = false) => {
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);

    if (immediate) {
      pushHistory(state);
    } else {
      debounceTimeout.current = setTimeout(() => {
        pushHistory(state);
      }, 400);
    }
  }, [pushHistory]);

  // Undo / Redo operations
  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const prevIdx = historyIndex - 1;
      const state = history[prevIdx];
      if (state) {
        isUndoingRedoing.current = true;
        setDraftHero(state.hero);
        setDraftAbout(state.about);
        setDraftContact(state.contact);
        setDraftSocialLinks(state.socialLinks);
        setDraftSettings(state.settings);
        setDraftSkills(state.skills);
        setDraftProjects(state.projects);
        setDraftAchievements(state.achievements);
        setDraftAssets(state.assets);
        setHistoryIndex(prevIdx);
        lastCommittedState.current = JSON.stringify(state);
        broadcastToPreview(state);
        setTimeout(() => { isUndoingRedoing.current = false; }, 50);
      }
    }
  }, [history, historyIndex, broadcastToPreview]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const nextIdx = historyIndex + 1;
      const state = history[nextIdx];
      if (state) {
        isUndoingRedoing.current = true;
        setDraftHero(state.hero);
        setDraftAbout(state.about);
        setDraftContact(state.contact);
        setDraftSocialLinks(state.socialLinks);
        setDraftSettings(state.settings);
        setDraftSkills(state.skills);
        setDraftProjects(state.projects);
        setDraftAchievements(state.achievements);
        setDraftAssets(state.assets);
        setHistoryIndex(nextIdx);
        lastCommittedState.current = JSON.stringify(state);
        broadcastToPreview(state);
        setTimeout(() => { isUndoingRedoing.current = false; }, 50);
      }
    }
  }, [history, historyIndex, broadcastToPreview]);

  // Keyboard shortcut listener (Ctrl+Z / Ctrl+Shift+Z)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore inside preview iframe
      if (window.location.pathname === '/admin/preview') return;

      const isZ = e.key.toLowerCase() === 'z';
      if (isZ && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (e.shiftKey) {
          redo();
        } else {
          undo();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  // Handle preview iframe ready message
  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.data && e.data.type === 'PREVIEW_READY') {
        broadcastToPreview(getDraftSnapshot());
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [getDraftSnapshot, broadcastToPreview]);

  // Listen to postMessage in preview mode to sync preview rendering
  useEffect(() => {
    if (!isPreviewMode) return;

    const handleMessage = (e: MessageEvent) => {
      if (e.data && e.data.type === 'DRAFT_UPDATE') {
        const state = e.data.data;
        setDbHero(state.hero);
        setDbAbout(state.about);
        setDbContact(state.contact);
        setDbSocialLinks(state.socialLinks);
        setDbSettings(state.settings);
        setDbSkills(state.skills);
        setDbProjects(state.projects);
        setDbAchievements(state.achievements);
        setDbAssets(state.assets);
      }
    };
    window.addEventListener('message', handleMessage);

    // Tell parent frame we are ready for initial data
    if (window.parent) {
      window.parent.postMessage({ type: 'PREVIEW_READY' }, '*');
    }

    return () => window.removeEventListener('message', handleMessage);
  }, [isPreviewMode]);

  // Update actions
  const updateHero = (val: HeroData, immediate = false) => {
    setDraftHero(val);
    const snap = { ...getDraftSnapshot(), hero: val };
    triggerHistoryPush(snap, immediate);
    broadcastToPreview(snap);
  };

  const updateAbout = (val: AboutData, immediate = false) => {
    setDraftAbout(val);
    const snap = { ...getDraftSnapshot(), about: val };
    triggerHistoryPush(snap, immediate);
    broadcastToPreview(snap);
  };

  const updateContact = (val: ContactData, immediate = false) => {
    setDraftContact(val);
    const snap = { ...getDraftSnapshot(), contact: val };
    triggerHistoryPush(snap, immediate);
    broadcastToPreview(snap);
  };

  const updateSocialLinks = (val: SocialLink[], immediate = false) => {
    setDraftSocialLinks(val);
    const snap = { ...getDraftSnapshot(), socialLinks: val };
    triggerHistoryPush(snap, immediate);
    broadcastToPreview(snap);
  };

  const updateSettings = (val: SiteSettings, immediate = false) => {
    setDraftSettings(val);
    const snap = { ...getDraftSnapshot(), settings: val };
    triggerHistoryPush(snap, immediate);
    broadcastToPreview(snap);
  };

  const updateSkills = (val: Skill[], immediate = false) => {
    setDraftSkills(val);
    const snap = { ...getDraftSnapshot(), skills: val };
    triggerHistoryPush(snap, immediate);
    broadcastToPreview(snap);
  };

  const updateProjects = (val: Project[], immediate = false) => {
    setDraftProjects(val);
    const snap = { ...getDraftSnapshot(), projects: val };
    triggerHistoryPush(snap, immediate);
    broadcastToPreview(snap);
  };

  const updateAchievements = (val: Achievement[], immediate = false) => {
    setDraftAchievements(val);
    const snap = { ...getDraftSnapshot(), achievements: val };
    triggerHistoryPush(snap, immediate);
    broadcastToPreview(snap);
  };

  const updateAssets = (val: AssetConfig, immediate = false) => {
    setDraftAssets(val);
    const snap = { ...getDraftSnapshot(), assets: val };
    triggerHistoryPush(snap, immediate);
    broadcastToPreview(snap);
  };

  // Discard all changes
  const discardChanges = () => {
    setDraftHero(dbHero);
    setDraftAbout(dbAbout);
    setDraftContact(dbContact);
    setDraftSocialLinks(dbSocialLinks);
    setDraftSettings(dbSettings);
    setDraftSkills(dbSkills);
    setDraftProjects(dbProjects);
    setDraftAchievements(dbAchievements);
    setDraftAssets(dbAssets);

    const initialSnap = {
      hero: dbHero,
      about: dbAbout,
      contact: dbContact,
      socialLinks: dbSocialLinks,
      settings: dbSettings,
      skills: dbSkills,
      projects: dbProjects,
      achievements: dbAchievements,
      assets: dbAssets
    };
    setHistory([initialSnap]);
    setHistoryIndex(0);
    lastCommittedState.current = JSON.stringify(initialSnap);
    broadcastToPreview(initialSnap);
    window.dispatchEvent(new CustomEvent('admin-message', { detail: 'All changes discarded.' }));
  };

  // Save changes to Firestore
  const saveChanges = async () => {
    setSaveStatus('saving');
    try {
      if (isHeroDirty && draftHero) await service.updateHero(draftHero);
      if (isAboutDirty && draftAbout) await service.updateAbout(draftAbout);
      if (isContactDirty && draftContact) await service.updateContact(draftContact);
      if (isSettingsDirty && draftSettings) await service.updateSettings(draftSettings);
      if (isAssetsDirty && draftAssets) await service.updateAssets(draftAssets);

      if (isSkillsDirty) {
        await syncCollection(
          draftSkills,
          dbSkills,
          service.addSkill.bind(service),
          service.updateSkill.bind(service),
          service.deleteSkill.bind(service)
        );
      }

      if (isProjectsDirty) {
        await syncCollection(
          draftProjects,
          dbProjects,
          service.addProject.bind(service),
          service.updateProject.bind(service),
          service.deleteProject.bind(service)
        );
      }

      if (isAchievementsDirty) {
        await syncCollection(
          draftAchievements,
          dbAchievements,
          service.addAchievement.bind(service),
          service.updateAchievement.bind(service),
          service.deleteAchievement.bind(service)
        );
      }

      setTimeout(() => {
        setSaveStatus('saved');
        window.dispatchEvent(new CustomEvent('admin-message', { detail: 'Changes synced to database!' }));
      }, 500);
    } catch (err: any) {
      console.error(err);
      setSaveStatus('error');
      window.dispatchEvent(new CustomEvent('admin-message', { detail: `Sync failed: ${err.message}` }));
      throw err;
    }
  };

  // Expose drafts when in admin/preview route, otherwise expose database ground truth
  const isAdminRoute = typeof window !== 'undefined' && window.location.pathname.startsWith('/admin');
  const showDraft = isPreviewMode || isAdminRoute;

  return (
    <PortfolioDataContext.Provider
      value={{
        hero: showDraft ? draftHero : dbHero,
        about: showDraft ? draftAbout : dbAbout,
        contact: showDraft ? draftContact : dbContact,
        socialLinks: showDraft ? draftSocialLinks : dbSocialLinks,
        settings: showDraft ? draftSettings : dbSettings,
        skills: showDraft ? draftSkills : dbSkills,
        projects: showDraft ? draftProjects : dbProjects,
        achievements: showDraft ? draftAchievements : dbAchievements,
        experiences: dbExperiences, // experiences not currently customized
        assets: showDraft ? draftAssets : dbAssets,
        isLoading,
        service,
        refetchAll: loadAll,

        // CMS state
        saveStatus,
        hasChanges,
        saveChanges,
        discardChanges,
        undo,
        redo,
        canUndo: historyIndex > 0,
        canRedo: historyIndex < history.length - 1,
        updateHero,
        updateAbout,
        updateContact,
        updateSocialLinks,
        updateSettings,
        updateSkills,
        updateProjects,
        updateAchievements,
        updateAssets,
      }}
    >
      {children}
    </PortfolioDataContext.Provider>
  );
}

export function usePortfolioData(): PortfolioDataContextValue {
  const ctx = useContext(PortfolioDataContext);
  if (!ctx) throw new Error('usePortfolioData must be used inside <PortfolioDataProvider>');
  return ctx;
}
