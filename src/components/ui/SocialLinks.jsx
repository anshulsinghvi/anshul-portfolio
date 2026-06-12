import { motion } from 'framer-motion';
import { FiGithub, FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/anshulsinghvi', icon: FiGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anshul-singhvi-6b677a1ab/', icon: FiLinkedin },
  { label: 'Instagram', href: 'https://www.instagram.com/anshulljain._?igsh=c2drMTBodXFva28=', icon: FiInstagram },
  { label: 'Email', href: 'mailto:anshulsinghvi13@gmail.com', icon: FiMail },
];

export default function SocialLinks() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {socialLinks.map((social, index) => {
        const Icon = social.icon;

        return (
          <motion.a
            key={social.label}
            href={social.href}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6, scale: 1.02 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
            className="glass-panel gradient-border group flex min-h-24 items-center gap-4 rounded-2xl p-5"
            aria-label={`Open ${social.label}`}
          >
            <motion.span
              whileHover={{ rotate: -8 }}
              className="grid h-12 w-12 place-items-center rounded-xl border border-purple-300/25 bg-purple-400/10 text-xl text-purple-100 transition group-hover:shadow-[0_0_34px_rgba(168,85,247,0.24)]"
            >
              <Icon />
            </motion.span>
            <span className="font-black text-white">{social.label}</span>
          </motion.a>
        );
      })}
    </div>
  );
}
