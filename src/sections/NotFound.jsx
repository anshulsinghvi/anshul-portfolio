import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-4">
      <SEO
        title="Page Not Found | Anshul Singhvi"
        description="The page you are looking for could not be found."
        path="/404"
      />
      <motion.section
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="glass-panel gradient-border max-w-2xl rounded-2xl p-8 text-center sm:p-12"
      >
        <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-100">404</p>
        <h1 className="mt-4 text-4xl font-black text-white sm:text-6xl">
          Page Not Found
        </h1>
        <p className="mt-5 leading-8 text-slate-300">
          This route does not exist yet. Head back home to explore the portfolio.
        </p>
        <a href="/" className="btn-primary mt-8">
          <FiArrowLeft />
          <span>Back Home</span>
        </a>
      </motion.section>
    </main>
  );
}
