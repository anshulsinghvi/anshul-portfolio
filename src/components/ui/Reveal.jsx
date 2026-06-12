import { motion } from 'framer-motion';

export default function Reveal({
  as: Component = motion.div,
  children,
  className = '',
  delay = 0,
  y = 34,
}) {
  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </Component>
  );
}
