import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Journey from './components/sections/Journey';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import StarsBackground from './components/ui/StarsBackground';
import CustomCursor from './components/ui/CustomCursor';
import BackToTop from './components/ui/BackToTop';

function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onDone, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [onDone]);

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ background: '#030014' }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-6"
      >
        {/* Logo mark */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 rounded-full border-2"
          style={{ borderColor: '#b026ff', boxShadow: '0 0 20px rgba(176,38,255,0.5)' }}
        />
        <div
          className="font-orbitron text-2xl font-black tracking-widest absolute"
          style={{ background: 'linear-gradient(90deg, #b026ff, #00f0ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          GA/
        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="w-48 h-0.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
            <motion.div
              className="h-full rounded-full"
              style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #b026ff, #00f0ff)' }}
            />
          </div>
          <div className="font-orbitron text-xs text-white/30 tracking-widest">{progress}%</div>
        </div>

        <p className="font-space text-xs text-white/20 tracking-widest uppercase mt-2">
          Initializing Portfolio...
        </p>
      </motion.div>
    </motion.div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative w-full min-h-screen bg-background font-inter selection:bg-neon-purple/30 selection:text-white">
      <AnimatePresence>{loading && <LoadingScreen onDone={() => setLoading(false)} />}</AnimatePresence>

      {!loading && (
        <>
          <StarsBackground />
          <CustomCursor />
          <BackToTop />

          <div className="relative z-10 flex flex-col items-center w-full">
            <Navbar />

            <main className="w-full mx-auto flex flex-col gap-32 pb-20">
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Journey />
              <Contact />
            </main>

            <Footer />
          </div>
        </>
      )}
    </div>
  );
}

export default App;
