import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    let raf;
    const animate = () => {
      setTrail(prev => ({
        x: prev.x + (pos.x - prev.x) * 0.1,
        y: prev.y + (pos.y - prev.y) * 0.1,
      }));
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [pos]);

  return (
    <>
      {/* Glow aura */}
      <div
        className="fixed pointer-events-none z-50 rounded-full transition-transform duration-100"
        style={{
          width: 300,
          height: 300,
          background: 'radial-gradient(circle, rgba(176,38,255,0.08) 0%, transparent 70%)',
          transform: `translate(${trail.x - 150}px, ${trail.y - 150}px)`,
          top: 0,
          left: 0,
        }}
      />
      {/* Dot */}
      <div
        className="fixed pointer-events-none z-50 rounded-full"
        style={{
          width: 8,
          height: 8,
          background: '#b026ff',
          boxShadow: '0 0 10px #b026ff, 0 0 20px #b026ff',
          transform: `translate(${pos.x - 4}px, ${pos.y - 4}px)`,
          top: 0,
          left: 0,
          transition: 'transform 0.05s linear',
        }}
      />
    </>
  );
}
