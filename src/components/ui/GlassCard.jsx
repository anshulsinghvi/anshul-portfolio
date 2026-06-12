import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, scale: 1.01 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
      className={`glass-panel gradient-border rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[0_28px_90px_rgba(34,211,238,0.16)] ${className}`}
    >
      {children}
    </motion.div>
  );
}
