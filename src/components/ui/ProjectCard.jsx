import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';;

export default function ProjectCard({ project, index }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, {
    stiffness: 180,
    damping: 18,
  });

  const rotateY = useSpring(rotateYRaw, {
    stiffness: 180,
    damping: 18,
  });

  const scale = useTransform(
    rotateY,
    [-8, 0, 8],
    [1.01, 1, 1.01]
  );

  const glow = useMotionTemplate`
    radial-gradient(
      420px circle at ${mouseX}px ${mouseY}px,
      rgba(34,211,238,0.18),
      transparent 42%
    )
  `;

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const percentX = x / rect.width - 0.5;
    const percentY = y / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);

    rotateXRaw.set(percentY * -8);
    rotateYRaw.set(percentX * 8);
  };

  const resetTilt = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        rotateX,
        rotateY,
        scale,
        transformStyle: 'preserve-3d',
      }}
      className="group relative h-full"
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-cyan-400/40 via-purple-500/40 to-blue-500/40 blur-sm" />

      <motion.div
        style={{ background: glow }}
        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="glass-panel relative flex h-full flex-col rounded-2xl p-6">
        {/* Category */}
        <div className="mb-4">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-200">
            {project.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-white">
          {project.title}
        </h3>

        {/* Description */}
        <p className="mt-4 flex-1 leading-7 text-slate-300">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies?.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-100"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Features */}
        <div className="mt-6 space-y-2">
          {project.features?.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-2 text-sm text-slate-300"
            >
              <FiCheckCircle className="text-cyan-300" />
              <span>{feature}</span>
            </div>
          ))}
        
        </div>
      </div>
    </motion.article>
  );
}