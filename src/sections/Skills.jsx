import GlassCard from '../components/ui/GlassCard';
import SectionHeader from '../components/ui/SectionHeader';
import { softSkills, technicalSkills } from '../data/portfolio';

function SkillCard({ skill, delay }) {
  const Icon = skill.icon;

  return (
    <GlassCard className="group p-5" delay={delay}>
      <div className="flex items-center gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-xl text-cyan-100 transition group-hover:shadow-[0_0_36px_rgba(34,211,238,0.24)]">
          <Icon />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <h4 className="truncate font-bold text-white">{skill.name}</h4>
            
          
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

function SkillGroup({ title, skills }) {
  return (
    <div>
      <h3 className="mb-5 text-xl font-black text-white">{title}</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {skills.map((skill, index) => (
          <SkillCard key={skill.name} skill={skill} delay={index * 0.05} />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-shell container-responsive min-h-[70vh] scroll-mt-28">
      <SectionHeader
        eyebrow="Capabilities"
        title="Skills"
        copy="A practical mix of technical foundations, people skills, and business awareness."
      />

      <div className="grid gap-10 lg:grid-cols-2">
        <SkillGroup title="Technical Skills" skills={technicalSkills} />
        <SkillGroup title="Soft Skills" skills={softSkills} />
      </div>
    </section>
  );
}
