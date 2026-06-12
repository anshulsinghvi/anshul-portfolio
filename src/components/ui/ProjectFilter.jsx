import { motion } from 'framer-motion';

export default function ProjectFilter({ filters, activeFilter, onChange }) {
  return (
    <div className="mx-auto mb-10 flex w-fit max-w-full flex-wrap justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.045] p-2 backdrop-blur-2xl">
      {filters.map((filter) => {
        const isActive = activeFilter === filter.value;

        return (
          <button
            key={filter.value}
            type="button"
            onClick={() => onChange(filter.value)}
            className={`relative min-h-11 rounded-xl px-4 text-sm font-bold transition-colors ${
              isActive ? 'text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="projectFilter"
                className="absolute inset-0 rounded-xl border border-cyan-300/25 bg-cyan-300/10 shadow-[0_0_28px_rgba(34,211,238,0.16)]"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span className="relative z-10">{filter.label}</span>
          </button>
        );
      })}
    </div>
  );
}
