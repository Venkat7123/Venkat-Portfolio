// hero.ts — Scene 1 & 2 hero data
// Future: replace with supabase.from('hero').select('*').single()

export interface HeroData {
  name: string;
  greeting: string;
  roles: string[];
  bio: string;
  availability: string;
}

export const hero: HeroData = {
  name: 'Venkatachalam S',
  greeting: "Hey, I'm",
  roles: [
    'Full Stack Developer',
    'Aspiring Software Engineer',
    'Java Developer',
    'AI Enthusiast',
    'Cloud Enthusiast',
  ],
  bio: "I'm a passionate Computer Science student with a deep love for building meaningful digital experiences. From crafting elegant UIs to architecting robust backends, I thrive at the intersection of creativity and technology. I enjoy exploring AI, cloud computing, and full-stack development — always learning, always building something new.",
  availability: 'Open to Opportunities',
};
