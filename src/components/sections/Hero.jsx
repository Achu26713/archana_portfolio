import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiDownload, FiMail, FiFolder } from 'react-icons/fi';
import NeonButton from '../ui/NeonButton';
import BackToTop from '../ui/BackToTop';

const roles = [
  'Aspiring Software Developer',
  'AI Enthusiast',
  'React Developer',
  'Problem Solver',
  'CS Graduate',
];

function useTypingEffect(words, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx % words.length];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause);
        } else {
          setCharIdx(c => c + 1);
        }
      } else {
        setDisplay(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setWordIdx(w => w + 1);
          setCharIdx(0);
        } else {
          setCharIdx(c => c - 1);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [display, wordIdx, charIdx, deleting, words, speed, pause]);

  return display;
}

// Orbit ring component
function OrbitRing({ size, duration, color, reverse = false }) {
  return (
    <motion.div
      className="absolute rounded-full border"
      style={{
        width: size,
        height: size,
        borderColor: color,
        top: '50%',
        left: '50%',
        marginLeft: -size / 2,
        marginTop: -size / 2,
        opacity: 0.25,
      }}
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
    >
      {/* Dot on the ring */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ width: 6, height: 6, background: color, boxShadow: `0 0 8px ${color}` }}
      />
    </motion.div>
  );
}

export default function Hero() {
  const typedText = useTypingEffect(roles);

  const handleScrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <BackToTop />
      <section
        id="home"
        className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16"
      >
        {/* Background radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(176,38,255,0.12) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 w-full max-w-7xl mx-auto px-4 sm:px-8">
          {/* Text side */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-space tracking-widest uppercase"
              style={{ background: 'rgba(176,38,255,0.1)', border: '1px solid rgba(176,38,255,0.3)', color: '#b026ff' }}
            >
              <span className="w-2 h-2 rounded-full bg-neon-purple animate-pulse inline-block" />
              Available for opportunities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-orbitron text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-2"
            >
              <span className="text-white">Hi, I'm </span>
              <br />
              <span
                style={{ background: 'linear-gradient(135deg, #b026ff, #00f0ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >
                Guduri Archana
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-space text-lg sm:text-xl text-neon-blue mb-6 h-8 flex items-center gap-1"
            >
              <span>{typedText}</span>
              <span className="w-0.5 h-6 bg-neon-blue animate-pulse inline-block rounded-full" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-white/50 font-inter text-sm sm:text-base leading-relaxed mb-8 max-w-md"
            >
              Motivated Computer Science graduate passionate about AI, web technologies, and building elegant software solutions. Based in Andhra Pradesh, India.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start"
            >
              <NeonButton variant="primary" onClick={handleViewProjects}>
                <FiFolder size={16} /> View Projects
              </NeonButton>
              <NeonButton variant="secondary" href="/resume.pdf">
                <FiDownload size={16} /> Download Resume
              </NeonButton>
              <NeonButton variant="ghost" onClick={handleContact}>
                <FiMail size={16} /> Contact Me
              </NeonButton>
            </motion.div>
          </div>

          {/* Profile image side with orbits */}
          <div className="relative flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80">
            {/* Orbit rings */}
            <OrbitRing size={290} duration={10} color="#b026ff" />
            <OrbitRing size={230} duration={7} color="#00f0ff" reverse />
            <OrbitRing size={170} duration={5} color="#b026ff" />

            {/* Glow background */}
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(176,38,255,0.3) 0%, transparent 70%)' }}
            />

            {/* Avatar circle */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, rgba(176,38,255,0.3), rgba(0,240,255,0.2))',
                border: '2px solid rgba(176,38,255,0.5)',
                boxShadow: '0 0 30px rgba(176,38,255,0.4), 0 0 60px rgba(176,38,255,0.2)',
              }}
            >
              <span
                className="font-orbitron text-5xl sm:text-6xl font-black"
                style={{ background: 'linear-gradient(135deg, #b026ff, #00f0ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >
                GA
              </span>
            </motion.div>
          </div>
        </div>

        {/* Scroll down cue */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          onClick={handleScrollDown}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-white/70 transition-colors"
        >
          <span className="font-space text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FiArrowDown size={18} />
          </motion.div>
        </motion.button>
      </section>
    </>
  );
}
