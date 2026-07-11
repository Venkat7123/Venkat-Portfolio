// Centralized asset configuration
// All paths resolve to /public directory
// To migrate to Supabase Storage: replace string values with supabase.storage.from('...').getPublicUrl('...').data.publicUrl

export const ASSETS = {
  video: {
    background: '/videobg.mp4',
  },
  avatars: {
    scene1: '/images/avatar1.png',
    scene2: '/images/avatar2.png',
    scene3: '/images/avatar3.png',
    scene4: '/images/avatar4.png',
    scene5: '/images/avatar5.png',
    scene6: '/images/avatar6.png',
    scene7: '/images/avatar7.png',
    scene8: '/images/avatar8.png',
  },
  resume: '/Venkatachalam_S-Resume.pdf',
  logos: {} as Record<string, string>,
} as const;

export type AvatarScene = keyof typeof ASSETS.avatars;
