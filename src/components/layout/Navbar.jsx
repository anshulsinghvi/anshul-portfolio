import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { navigationLinks, navigationSectionIds } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeSection = useActiveSection(navigationSectionIds);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6">
      <nav
        className={`container-responsive flex h-16 items-center justify-between rounded-2xl border px-4 transition-all duration-300 sm:px-5 ${
          isScrolled
            ? 'border-white/[0.12] bg-slate-950/[0.68] shadow-[0_18px_60px_rgba(8,12,32,0.38)] backdrop-blur-2xl'
            : 'border-white/[0.08] bg-white/[0.035] backdrop-blur-md'
        }`}
        aria-label="Primary navigation"
      >
        <a
          href="#hero"
          className="group flex items-center gap-3"
          onClick={closeMenu}
          aria-label="ANSHUL home"
        >
          <img
  src="anshul.jpeg"
  alt="Anshul Singhvi"
  className="h-12 w-12 rounded-xl object-cover border border-cyan-400/30"
/>
          <span className="text-sm font-black tracking-[0.28em] text-white transition-colors group-hover:text-cyan-100">
            ANSHUL
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navigationLinks.map((link) => {
            const isActive = activeSection === link.sectionId;

            return (
              <a
                key={link.sectionId}
                href={link.href}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="absolute inset-0 rounded-full border border-cyan-300/20 bg-white/10"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        <a
          href="#contact"
          className="hidden rounded-full border border-purple-300/25 bg-purple-400/10 px-5 py-2 text-sm font-semibold text-purple-100 transition hover:border-purple-200/40 hover:bg-purple-400/[0.18] xl:inline-flex"
        >
          Hire Me
        </a>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-xl text-white transition hover:bg-white/10 lg:hidden"
          onClick={() => setIsMenuOpen((current) => !current)}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="container-responsive mt-3 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/[0.82] p-2 shadow-[0_24px_80px_rgba(0,0,0,0.42)] backdrop-blur-2xl lg:hidden"
          >
            {navigationLinks.map((link) => (
              <a
                key={link.sectionId}
                href={link.href}
                onClick={closeMenu}
                className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                  activeSection === link.sectionId
                    ? 'bg-white/10 text-white'
                    : 'text-slate-300 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
