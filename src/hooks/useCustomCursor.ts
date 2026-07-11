import { useEffect, useRef } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

export function useCustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const isPointer = useRef(false);

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const dotX = useSpring(mouseX, { damping: 50, stiffness: 500 });
  const dotY = useSpring(mouseY, { damping: 50, stiffness: 500 });
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      isPointer.current = !!(
        target.closest('button') ||
        target.closest('a') ||
        target.closest('[data-cursor="pointer"]')
      );
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, [mouseX, mouseY]);

  return { dotX, dotY, ringX, ringY, isPointer };
}
