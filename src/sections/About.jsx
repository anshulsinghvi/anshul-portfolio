import { motion } from 'framer-motion';
import { aboutHighlights, businessStats } from '../data/portfolio';
import GlassCard from '../components/ui/GlassCard';
import Reveal from '../components/ui/Reveal';
import SectionHeader from '../components/ui/SectionHeader';

export default function About() {
  return (
    <section id="about" className="section-shell container-responsive min-h-[70vh] scroll-mt-28">
      <div className="pointer-events-none absolute left-0 top-28 h-56 w-56 rounded-full bg-cyan-300/10 blur-3xl"></div>
      <div className="pointer-events-none absolute bottom-20 right-4 h-72 w-72 rounded-full bg-purple-500/[0.12] blur-[90px]"></div>

      <SectionHeader eyebrow="Introduction" title="About Me" />

      <div className="grid items-center gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <Reveal>
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel gradient-border relative overflow-hidden rounded-2xl p-7"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.18),transparent_18rem)]"></div>
            <div className="relative">
              <div className="mb-8">
  <img
    src="anshul.jpeg"
    alt="Anshul Singhvi"
    className="h-28 w-28 rounded-2xl border-2 border-cyan-400/40 object-cover shadow-[0_0_35px_rgba(34,211,238,0.35)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_50px_rgba(34,211,238,0.55)]"
  />
</div>
              <h3 className="text-2xl font-black text-white">Anshul Singhvi</h3>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-100">
                B.Sc IT Graduate
              </p>

              
            </div>
          </motion.div>
        </Reveal>

        <div className="space-y-5">
          <Reveal delay={0.08} className="space-y-5 text-base leading-8 text-slate-300 sm:text-lg">
            <p>
              I am a B.Sc Information Technology graduate with foundational knowledge in
              Python, Java, HTML, CSS, and JavaScript.
            </p>
            <p>
              Alongside technology, I have practical business experience through my
              family-owned gold jewellery business where I learned customer handling,
              inventory management, and business operations.
            </p>
            <p>
              I enjoy solving real-world problems through technology and aspire to build
              innovative software solutions that create value.
            </p>
          </Reveal>

          
        </div>
      </div>
    </section>
  );
}
