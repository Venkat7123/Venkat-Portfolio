import { useEffect, useState } from 'react';

interface UseTypewriterOptions {
  roles: string[];
  typingSpeed?: number;   // ms per character (typing)
  deletingSpeed?: number; // ms per character (deleting)
  pauseDuration?: number; // ms to pause on complete word
}

export function useTypewriter({
  roles,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseDuration = 1800,
}: UseTypewriterOptions) {
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting'>('typing');
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentRole = roles[roleIndex % roles.length];

    if (phase === 'typing') {
      if (charIndex < currentRole.length) {
        const timer = setTimeout(() => {
          setDisplayText(currentRole.slice(0, charIndex + 1));
          setCharIndex((i) => i + 1);
        }, typingSpeed);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => setPhase('deleting'), pauseDuration);
        return () => clearTimeout(timer);
      }
    }

    if (phase === 'deleting') {
      if (charIndex > 0) {
        const timer = setTimeout(() => {
          setDisplayText(currentRole.slice(0, charIndex - 1));
          setCharIndex((i) => i - 1);
        }, deletingSpeed);
        return () => clearTimeout(timer);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setPhase('typing');
      }
    }
  }, [phase, charIndex, roleIndex, roles, typingSpeed, deletingSpeed, pauseDuration]);

  return { displayText, isTyping: phase === 'typing' };
}
