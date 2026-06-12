import { FiCheckCircle } from 'react-icons/fi';
import GlassCard from '../components/ui/GlassCard';
import Reveal from '../components/ui/Reveal';
import SectionHeader from '../components/ui/SectionHeader';
import { experienceResponsibilities } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="section-shell container-responsive min-h-[70vh] scroll-mt-28">
      <SectionHeader eyebrow="Business Foundation" title="Experience" />

      <div className="mx-auto max-w-4xl">
        <Reveal className="relative pl-8">
          <div className="absolute left-2 top-0 h-full w-px bg-gradient-to-b from-cyan-300 via-purple-400 to-transparent"></div>
          <div className="absolute left-0 top-8 h-4 w-4 rounded-full bg-cyan-200 shadow-[0_0_32px_rgba(34,211,238,0.8)]"></div>

          <GlassCard className="surface-gradient">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-cyan-100">
              Practical Experience
            </p>
            <h3 className="mt-4 text-3xl font-black text-white">Family Gold Jewellery Business</h3>
            <p className="mt-4 max-w-2xl leading-8 text-slate-300">
              Hands-on exposure to customer-facing business operations, pricing decisions,
              stock awareness, and day-to-day sales support.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {experienceResponsibilities.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.045] p-4 transition hover:border-cyan-300/30 hover:bg-cyan-300/[0.06]"
                >
                  <FiCheckCircle className="shrink-0 text-xl text-cyan-200" />
                  <span className="font-semibold text-slate-100">{item}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
