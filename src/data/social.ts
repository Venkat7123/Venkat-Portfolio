// social.ts — Scene 8 social links
// Future: replace with supabase.from('social').select('*')

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  icon: string; // react-icons component name
}

export const socialLinks: SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/venkatachalam-subramanian',
    icon: 'FaLinkedin',
  },
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/Venkat7123',
    icon: 'FaGithub',
  },
  {
    id: 'email',
    label: 'Email',
    url: 'mailto:venkatachalamsubramanian23@gmail.com',
    icon: 'MdEmail',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    url: 'https://leetcode.com/u/Venkat7123/',
    icon: 'SiLeetcode',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://instagram.com/_venkatx7_',
    icon: 'FaInstagram',
  },
];
