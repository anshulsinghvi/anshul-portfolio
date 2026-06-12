import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { FiArrowDownRight, FiDownload, FiMail } from 'react-icons/fi';

const ThreeScene = lazy(() => import('../components/three/ThreeScene'));



export default function Hero() {
  return (
    <section id="hero" className="section-shell container-responsive min-h-screen scroll-mt-28 pt-36">
      <div className="grid min-h-[calc(100vh-9rem)] items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.30, ease: 'easeOut' }}
          className="relative z-10 max-w-3xl"
        >
          <div className="mb-6 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/[0.08] px-4 py-2 text-sm font-medium text-cyan-100 backdrop-blur-xl">
            Portfolio / 2026
          </div>

          <h1 className="text-balance text-5xl font-black leading-[0.98] text-white sm:text-6xl lg:text-7xl">
            Anshul <span className="text-gradient-primary">Singhvi</span>
          </h1>

          

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            B.Sc IT graduate shaping practical technology ideas with clean interfaces,
            business awareness, and a steady eye for detail.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#projects" className="btn-primary">
              <span>Projects</span>
              <FiArrowDownRight />
            </a>
            <a href="#contact" className="btn-secondary">
              <span>Contact</span>
              <FiMail />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
          className="relative"
        >
          <div className="pointer-events-none absolute inset-8 rounded-full bg-cyan-300/[0.12] blur-3xl"></div>
          <div className="pointer-events-none absolute inset-0 rounded-full bg-purple-500/[0.15] blur-[90px]"></div>
          <Suspense
            fallback={
              <div className="grid h-[22rem] w-full place-items-center sm:h-[27rem] lg:h-[35rem]">
                <div className="h-16 w-16 animate-pulse rounded-full border border-cyan-300/25 bg-cyan-300/10"></div>
              </div>
            }
          >
            <ThreeScene />
          </Suspense>
        </motion.div>
      </div>
    </section>
  );
}
