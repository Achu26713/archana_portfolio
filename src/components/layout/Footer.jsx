import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';

const socials = [
  { icon: FiGithub, label: 'GitHub', href: 'https://github.com/', color: '#fff' },
  { icon: FiLinkedin, label: 'LinkedIn', href: 'https://linkedin.com/', color: '#00f0ff' },
  { icon: FiMail, label: 'Email', href: 'mailto:guduriarchana29@gmail.com', color: '#b026ff' },
  { icon: FiPhone, label: 'Phone', href: 'tel:9392698053', color: '#a0a0a0' },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="w-full mt-20 py-12 relative"
      style={{ borderTop: '1px solid rgba(176,38,255,0.15)' }}
    >
      {/* Top glow line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3"
        style={{ background: 'linear-gradient(90deg, transparent, #b026ff, #00f0ff, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col items-center gap-6">
        {/* Logo */}
        <span
          className="font-orbitron font-bold text-2xl tracking-widest"
          style={{ background: 'linear-gradient(90deg, #b026ff, #00f0ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          GUDURI ARCHANA
        </span>

        <p className="text-white/40 font-space text-sm text-center max-w-md">
          Aspiring Software Developer · Computer Science Graduate · Building the future one line of code at a time.
        </p>

        {/* Social links */}
        <div className="flex items-center gap-4">
          {socials.map(({ icon: Icon, label, href, color }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ scale: 1.2, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
                color,
              }}
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </div>

        <p className="text-white/20 font-inter text-xs">
          © {new Date().getFullYear()} Guduri Archana. Crafted with ❤️ and ambition.
        </p>
      </div>
    </motion.footer>
  );
}
