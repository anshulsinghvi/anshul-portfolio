import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(cursorY, { stiffness: 180, damping: 24 });

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    setEnabled(canHover);

    if (!canHover) {
      return undefined;
    }

    const handleMouseMove = (event) => {
      cursorX.set(event.clientX - 96);
      cursorY.set(event.clientY - 96);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [cursorX, cursorY]);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] h-48 w-48 rounded-full bg-cyan-300/[0.12] blur-3xl mix-blend-screen"
      style={{ x: smoothX, y: smoothY }}
    ></motion.div>
  );
}
