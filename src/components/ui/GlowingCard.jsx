import { motion } from 'framer-motion';

export default function GlowingCard({ children, className = '', glowColor = 'purple' }) {
  const glow = glowColor === 'blue'
    ? 'rgba(0,240,255,0.15)'
    : 'rgba(176,38,255,0.15)';
  const border = glowColor === 'blue'
    ? 'rgba(0,240,255,0.25)'
    : 'rgba(176,38,255,0.25)';

  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: `0 0 30px ${glow}, 0 0 60px ${glow}` }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className={`relative rounded-2xl p-px overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, ${border}, rgba(255,255,255,0.05))`,
      }}
    >
      <div
        className="relative rounded-2xl h-full w-full"
        style={{
          background: 'rgba(3,0,20,0.7)',
          backdropFilter: 'blur(16px)',
        }}
      >
        {children}
      </div>
    </motion.div>
  );
}
