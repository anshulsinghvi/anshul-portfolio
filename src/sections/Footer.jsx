import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const footerLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { label: 'GitHub', href: '#', icon: FiGithub },
  { label: 'LinkedIn', href: '#', icon: FiLinkedin },
  { label: 'Email', href: 'mailto:anshulsinghvi13@gmail.com', icon: FiMail },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <section id="footer" className="container-responsive py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <a href="#hero" className="text-sm font-black tracking-[0.28em] text-white">
              ANSHUL
            </a>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
              Software developer portfolio built with React, Tailwind CSS, Framer Motion,
              and Three.js.
            </p>
          </div>

          <nav className="flex flex-wrap gap-4" aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-semibold text-slate-300 transition hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex gap-3">
            {socialLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.045] text-slate-200 transition hover:border-cyan-300/35 hover:text-white"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>

        <p className="mt-8 text-sm text-slate-500">
          © 2026 Anshul Singhvi. All rights reserved.
        </p>
      </section>
    </footer>
  );
}
