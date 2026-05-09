import { motion } from 'framer-motion';
import SectionWrapper, { SectionHeading } from '../ui/SectionWrapper';

const milestones = [
  {
    year: '2020',
    title: 'Started Programming Journey',
    desc: 'Began B.Tech in Computer Science, learning C, Java fundamentals, and core CS concepts.',
    icon: '🚀',
    color: '#b026ff',
  },
  {
    year: '2021–22',
    title: 'Explored Web Technologies',
    desc: 'Dived into HTML, CSS, and MySQL — building static web pages and understanding databases.',
    icon: '🌐',
    color: '#00f0ff',
  },
  {
    year: '2023',
    title: 'Developed Academic Projects',
    desc: 'Built the Fire Detection Alert System using Python and the Courier Service System using Java Spring Boot + Angular.',
    icon: '⚙️',
    color: '#b026ff',
  },
  {
    year: '2024',
    title: 'Certification & Industry Exposure',
    desc: 'Earned Java Assessment certification under Capgemini SHE ARISE 2.0. Graduated with B.Tech in CSE.',
    icon: '🏆',
    color: '#00f0ff',
  },
  {
    year: 'Now',
    title: 'Exploring AI & Modern Dev',
    desc: 'Learning React, Python AI basics, and building modern web applications. Actively pursuing software industry opportunities.',
    icon: '🧠',
    color: '#b026ff',
  },
  {
    year: 'Future',
    title: 'Building the Future',
    desc: 'Aiming for full-stack and AI-powered development roles, contributing to impactful software products.',
    icon: '✨',
    color: '#00f0ff',
  },
];

export default function Journey() {
  return (
    <SectionWrapper id="journey">
      <SectionHeading
        title="Career Journey"
        subtitle="My roadmap through the world of technology"
      />

      <div className="relative max-w-3xl mx-auto">
        {/* Center line */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px hidden sm:block"
          style={{ background: 'linear-gradient(180deg, #b026ff, #00f0ff, transparent)' }}
        />

        <div className="flex flex-col gap-8">
          {milestones.map((m, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex items-center gap-4 sm:gap-0 ${
                  isLeft ? 'sm:flex-row-reverse sm:text-right' : 'sm:flex-row'
                }`}
              >
                {/* Card */}
                <div className={`flex-1 ${isLeft ? 'sm:pr-10 lg:pr-16' : 'sm:pl-10 lg:pl-16'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative rounded-2xl p-5"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: `1px solid ${m.color}25`,
                      backdropFilter: 'blur(12px)',
                    }}
                  >
                    {/* Top color line */}
                    <div
                      className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                      style={{ background: `linear-gradient(90deg, ${m.color}, transparent)` }}
                    />
                    <div className="flex items-center gap-2 mb-2 flex-row">
                      <span className="text-xl">{m.icon}</span>
                      <span
                        className="font-orbitron text-xs tracking-widest"
                        style={{ color: m.color }}
                      >
                        {m.year}
                      </span>
                    </div>
                    <h3 className="font-space font-bold text-white text-sm sm:text-base mb-1">{m.title}</h3>
                    <p className="font-inter text-xs text-white/50 leading-relaxed">{m.desc}</p>
                  </motion.div>
                </div>

                {/* Center dot */}
                <div
                  className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 items-center justify-center z-10"
                  style={{
                    borderColor: m.color,
                    background: '#030014',
                    boxShadow: `0 0 12px ${m.color}`,
                  }}
                >
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: m.color }} />
                </div>

                {/* Spacer on other side */}
                <div className="hidden sm:block flex-1" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
