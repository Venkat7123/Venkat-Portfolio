// settings.ts — global site settings
// Future: replace with supabase.from('settings').select('*').single()

export interface SiteSettings {
  siteTitle: string;
  ownerName: string;
  totalScenes: number;
  videoOverlayOpacity: number; // 0-1
  loaderDurationMs: number;
}

export const settings: SiteSettings = {
  siteTitle: 'Venkatachalam S — Portfolio',
  ownerName: 'Venkatachalam S',
  totalScenes: 8,
  videoOverlayOpacity: 0.38,
  loaderDurationMs: 2000,
};

export const footerTechChips = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Framer Motion',
];
