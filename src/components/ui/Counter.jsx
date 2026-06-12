import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';

export default function Counter({ value, suffix = '' }) {
  const ref = useRef(null);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => `${Math.round(latest)}${suffix}`);
  const isInView = useInView(ref, { once: true, amount: 0.55 });

  useEffect(() => {
    if (!isInView) {
      return undefined;
    }

    const controls = animate(count, value, { duration: 1.4, ease: 'easeOut' });

    return () => controls.stop();
  }, [count, isInView, value]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}
