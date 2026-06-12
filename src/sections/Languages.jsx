import { motion } from 'framer-motion';
import SectionHeader from '../components/ui/SectionHeader';
import { languages } from '../data/portfolio';

export default function Languages() {
  return (
    <section id="languages" className="section-shell container-responsive min-h-[60vh] scroll-mt-28">
      <SectionHeader eyebrow="Communication" title="Languages" />

      <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {languages.map((language, index) => (
          <motion.div
            key={language}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            animate={{ y: [0, -8, 0] }}
            whileHover={{ scale: 1.04, y: -10 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              opacity: { duration: 0.5, delay: index * 0.08 },
              y: { duration: 4 + index * 0.25, repeat: Infinity, ease: 'easeInOut' },
              scale: { duration: 0.18 },
            }}
            className="glass-panel gradient-border grid min-h-36 place-items-center rounded-2xl p-6 text-center"
          >
            <span className="text-xl font-black text-white">{language}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
