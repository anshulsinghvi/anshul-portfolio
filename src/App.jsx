import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';

import SEO from './components/SEO';
import Navbar from './components/layout/Navbar';
import CustomCursor from './components/ui/CustomCursor';
import LoadingScreen from './components/ui/LoadingScreen';
import ScrollProgress from './components/ui/ScrollProgress';

import Hero from './sections/Hero';

const About = lazy(() => import('./sections/About'));
const Skills = lazy(() => import('./sections/Skills'));
const Projects = lazy(() => import('./sections/Projects'));
const Experience = lazy(() => import('./sections/Experience'));
const Education = lazy(() => import('./sections/Education'));
const Languages = lazy(() => import('./sections/Languages'));
const Contact = lazy(() => import('./sections/Contact'));
const Footer = lazy(() => import('./sections/Footer'));
const NotFound = lazy(() => import('./sections/NotFound'));

function SectionSkeleton() {
  return (
    <section className="section-shell container-responsive min-h-[45vh]">
      <div className="glass-panel rounded-2xl p-6">
        <div className="h-6 w-40 animate-pulse rounded-full bg-white/10"></div>
        <div className="mt-5 h-28 animate-pulse rounded-xl bg-white/[0.045]"></div>
      </div>
    </section>
  );
}

export default function App() {
  const isHomeRoute = window.location.pathname === '/';

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-app text-slate-100 antialiased">
      <SEO />
      <LoadingScreen />
      <ScrollProgress />
      <CustomCursor />

      <div className="pointer-events-none fixed inset-0 -z-10 bg-radial-depth"></div>
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-fade"></div>

      {isHomeRoute && <Navbar />}

      <Suspense fallback={<SectionSkeleton />}>
        {isHomeRoute ? (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.65,
              delay: 0.25,
              ease: 'easeOut',
            }}
          >
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Languages />
            <Contact />
          </motion.main>
        ) : (
          <NotFound />
        )}
      </Suspense>

      {isHomeRoute && (
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      )}
    </div>
  );
}