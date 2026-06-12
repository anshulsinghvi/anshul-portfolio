import GlassCard from '../components/ui/GlassCard';
import Reveal from '../components/ui/Reveal';
import SectionHeader from '../components/ui/SectionHeader';
import { educationTimeline } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="section-shell container-responsive min-h-[70vh] scroll-mt-28">
      <SectionHeader eyebrow="Academic Track" title="Education" />

      <div className="mx-auto max-w-4xl">
        <div className="relative pl-8">
          <div className="absolute left-[0.45rem] top-2 h-full w-px bg-gradient-to-b from-purple-300 via-cyan-300 to-transparent"></div>

          {educationTimeline.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1} className="relative mb-8">
              <div className="absolute -left-[2rem] top-8 h-5 w-5 rounded-full border-4 border-slate-950 bg-purple-300 shadow-[0_0_34px_rgba(168,85,247,0.82)]"></div>
              <GlassCard>
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-2xl font-black text-white">{item.title}</h3>
                    <p className="mt-4 leading-8 text-slate-300">{item.detail}</p>
                  </div>
                  <span className="w-fit rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-cyan-100">
                    {item.status}
                  </span>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
