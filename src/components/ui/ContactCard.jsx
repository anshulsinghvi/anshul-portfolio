import { motion } from 'framer-motion';

export default function ContactCard({ icon: Icon, label, value, href, delay = 0 }) {
  const content = (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, scale: 1.01 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className="glass-panel gradient-border group flex items-center gap-4 rounded-2xl p-5"
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-xl text-cyan-100 transition group-hover:shadow-[0_0_34px_rgba(34,211,238,0.22)]">
        <Icon />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-bold uppercase tracking-[0.22em] text-slate-400">
          {label}
        </span>
        <span className="mt-1 block break-words font-bold text-white">{value}</span>
      </span>
    </motion.div>
  );

  if (!href) {
    return content;
  }

  return (
    <a href={href} aria-label={`${label}: ${value}`}>
      {content}
    </a>
  );
}
