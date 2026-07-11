// about.ts — Scene 3 about data
// Future: replace with supabase.from('about').select('*').single()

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

export const about: AboutData = {
  description:
    "I'm Venkatachalam S, a dedicated Computer Science student at Saveetha Engineering College, Chennai (B.Tech in Information Technology). My journey in tech began with a curiosity about how things work - and quickly grew into a passion for building them. I have experience building full-stack applications, AI-powered systems, and cloud-native solutions. I'm skilled in designing scalable REST APIs, integrating AI into real-world applications, and developing automation-driven software. I believe great software is born at the crossroads of empathy, engineering, and innovation.",
  stats: [
    { id: 'problems', label: 'LeetCode Problems', value: 350, suffix: '+', icon: '🧩' },
    { id: 'cgpa', label: 'CGPA', value: 8.3, suffix: '/10', icon: '🎓' },
    { id: 'projects', label: 'Projects Built', value: 5, suffix: '+', icon: '🚀' },
    { id: 'certifications', label: 'Certifications', value: 5, suffix: '+', icon: '🏅' },
    { id: 'leetcode', label: 'LeetCode Badges', value: 7, suffix: '+', icon: '🎯' },
  ],
};
