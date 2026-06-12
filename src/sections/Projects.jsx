import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import ProjectCard from '../components/ui/ProjectCard';
import ProjectFilter from '../components/ui/ProjectFilter';
import SectionHeader from '../components/ui/SectionHeader';
import { projectFilters, projects } from '../data/portfolio';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') {
      return projects;
    }

    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="section-shell container-responsive min-h-[80vh] scroll-mt-28">
      <div className="pointer-events-none absolute -left-16 top-32 h-72 w-72 rounded-full bg-cyan-300/[0.08] blur-[90px]"></div>
      <div className="pointer-events-none absolute -right-16 bottom-24 h-80 w-80 rounded-full bg-purple-500/[0.12] blur-[100px]"></div>

      <SectionHeader
        eyebrow="Selected Work"
        title="Featured Projects"
        copy="Projects that showcase my ability to solve real-world business and technology problems."
      />

      

      <motion.div layout className="grid gap-6 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
