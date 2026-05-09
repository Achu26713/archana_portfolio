import { motion } from 'framer-motion';

export default function NeonButton({ children, onClick, href, variant = 'primary', className = '' }) {
  const styles = variant === 'primary'
    ? {
        background: 'linear-gradient(135deg, #b026ff, #7700bb)',
        boxShadow: '0 0 15px rgba(176,38,255,0.4), 0 0 30px rgba(176,38,255,0.2)',
        hoverShadow: '0 0 25px rgba(176,38,255,0.6), 0 0 50px rgba(176,38,255,0.3)',
      }
    : variant === 'secondary'
    ? {
        background: 'transparent',
        border: '1px solid rgba(0,240,255,0.5)',
        boxShadow: '0 0 10px rgba(0,240,255,0.2)',
        hoverShadow: '0 0 20px rgba(0,240,255,0.4)',
      }
    : {
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.15)',
        boxShadow: 'none',
        hoverShadow: '0 0 15px rgba(176,38,255,0.3)',
      };

  const Tag = href ? 'a' : 'button';

  return (
    <motion.div
      whileHover={{ scale: 1.05, boxShadow: styles.hoverShadow }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <Tag
        href={href}
        onClick={onClick}
        target={href ? '_blank' : undefined}
        rel={href ? 'noopener noreferrer' : undefined}
        className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-space font-semibold text-sm tracking-wider cursor-pointer transition-colors duration-300 ${
          variant === 'primary' ? 'text-white' : 'text-neon-blue hover:text-white'
        } ${className}`}
        style={{
          background: styles.background,
          border: styles.border || 'none',
          boxShadow: styles.boxShadow,
        }}
      >
        {children}
      </Tag>
    </motion.div>
  );
}
