import { motion } from 'framer-motion';

export default function SectionWrapper({ children, id, className = '' }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 ${className}`}
    >
      {children}
    </motion.section>
  );
}

export function SectionHeading({ title, subtitle }) {
  return (
    <div className="text-center mb-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-orbitron text-3xl sm:text-4xl font-bold text-glow mb-3"
        style={{ background: 'linear-gradient(90deg, #b026ff, #00f0ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/50 font-space text-base sm:text-lg max-w-xl mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
      {/* Divider line */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-neon-purple" />
        <div className="w-2 h-2 rounded-full bg-neon-purple" style={{ boxShadow: '0 0 8px #b026ff' }} />
        <div className="h-px w-32 bg-gradient-to-r from-neon-purple to-neon-blue" />
        <div className="w-2 h-2 rounded-full bg-neon-blue" style={{ boxShadow: '0 0 8px #00f0ff' }} />
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-neon-blue" />
      </div>
    </div>
  );
}
