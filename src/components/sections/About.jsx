import { motion } from 'framer-motion';
import SectionWrapper, { SectionHeading } from '../ui/SectionWrapper';
import GlowingCard from '../ui/GlowingCard';
import { FiCalendar, FiMapPin, FiAward } from 'react-icons/fi';

const education = [
  {
    degree: 'B.Tech – Computer Science Engineering',
    institution: 'Christu Jyothi Institute of Technology and Science',
    period: '2020 – 2024',
    score: 'CGPA: 6.9',
    color: '#b026ff',
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'Board of Intermediate Education, AP',
    period: '2018 – 2020',
    score: 'CGPA: 7.0',
    color: '#00f0ff',
  },
  {
    degree: 'SSC',
    institution: 'Board of Secondary Education, AP',
    period: '2017 – 2018',
    score: 'CGPA: 7.8',
    color: '#b026ff',
  },
];

const stats = [
  { label: 'Projects Built', value: '2+' },
  { label: 'Certifications', value: '1+' },
  { label: 'Skills Acquired', value: '10+' },
  { label: 'CGPA (B.Tech)', value: '6.9' },
];

export default function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        title="About Me"
        subtitle="A glimpse into who I am and where I'm heading"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Professional summary */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <GlowingCard className="p-6 sm:p-8 h-full">
            <div className="p-6 sm:p-8">
              <h3 className="font-orbitron text-lg text-neon-purple mb-4 tracking-wide">Professional Summary</h3>
              <p className="font-inter text-white/70 text-sm sm:text-base leading-relaxed mb-6">
                Motivated Computer Science graduate seeking opportunities in software development and IT roles. Passionate about AI, web technologies, and problem-solving with a strong willingness to learn and grow in the tech industry.
              </p>
              <p className="font-inter text-white/60 text-sm leading-relaxed mb-8">
                I enjoy bridging the gap between design and development, crafting intuitive interfaces and solid backends. From academic projects to real-world systems, I bring dedication, curiosity, and a growth mindset to every challenge.
              </p>

              {/* Quick info */}
              <div className="flex flex-col gap-3">
                {[
                  { icon: FiMapPin, text: 'Andhra Pradesh, India' },
                  { icon: FiAward, text: 'B.Tech Computer Science – 2024 Graduate' },
                  { icon: FiCalendar, text: 'Open to full-time & internship roles' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3 text-white/50 text-sm font-space">
                    <Icon size={15} className="text-neon-blue shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlowingCard>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="rounded-2xl p-4 text-center"
                style={{
                  background: 'rgba(176,38,255,0.08)',
                  border: '1px solid rgba(176,38,255,0.2)',
                }}
              >
                <div
                  className="font-orbitron text-3xl font-black mb-1"
                  style={{ background: 'linear-gradient(90deg, #b026ff, #00f0ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                >
                  {s.value}
                </div>
                <div className="font-space text-xs text-white/50 tracking-wide">{s.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Education timeline */}
          <GlowingCard glowColor="blue">
            <div className="p-6">
              <h3 className="font-orbitron text-sm text-neon-blue mb-5 tracking-widest uppercase">Education Timeline</h3>
              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-3.5 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(180deg, #b026ff, #00f0ff, transparent)' }} />

                <div className="flex flex-col gap-6">
                  {education.map((edu, i) => (
                    <motion.div
                      key={edu.degree}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.15 }}
                      className="relative pl-10"
                    >
                      {/* Dot */}
                      <div
                        className="absolute left-2 top-1.5 w-3 h-3 rounded-full border-2"
                        style={{ borderColor: edu.color, background: '#030014', boxShadow: `0 0 8px ${edu.color}` }}
                      />
                      <div className="font-space text-sm font-semibold text-white/90 leading-tight">{edu.degree}</div>
                      <div className="font-inter text-xs text-white/50 mt-0.5 mb-1">{edu.institution}</div>
                      <div className="flex items-center gap-3">
                        <span className="font-orbitron text-xs" style={{ color: edu.color }}>{edu.score}</span>
                        <span className="text-white/30 text-xs font-inter">{edu.period}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </GlowingCard>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
