import { motion } from 'framer-motion';
import SectionWrapper, { SectionHeading } from '../ui/SectionWrapper';
import GlowingCard from '../ui/GlowingCard';

const technical = [
  { name: 'C', level: 70 },
  { name: 'Java (Basic)', level: 60 },
  { name: 'HTML', level: 85 },
  { name: 'CSS', level: 80 },
  { name: 'Python Basics', level: 55 },
  { name: 'React Basics', level: 60 },
  { name: 'MySQL', level: 65 },
  { name: 'MS Office', level: 80 },
  { name: 'Networking Basics', level: 55 },
  { name: 'Windows', level: 85 },
];

const soft = [
  { name: 'Communication', icon: '💬' },
  { name: 'Problem-solving', icon: '🧠' },
  { name: 'Teamwork', icon: '🤝' },
  { name: 'Customer Handling', icon: '🎯' },
  { name: 'Time Management', icon: '⏱️' },
];

function SkillBar({ name, level, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group"
    >
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-space text-sm text-white/80 group-hover:text-white transition-colors">{name}</span>
        <span className="font-orbitron text-xs text-neon-purple">{level}%</span>
      </div>
      <div className="w-full h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.07)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #b026ff, #00f0ff)' }}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.06 + 0.3, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <SectionHeading
        title="Skills & Expertise"
        subtitle="Technologies I work with and capabilities I bring to the table"
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Technical skills */}
        <GlowingCard className="lg:col-span-3">
          <div className="p-6 sm:p-8">
            <h3 className="font-orbitron text-sm text-neon-purple mb-6 tracking-widest uppercase">Technical Skills</h3>
            <div className="flex flex-col gap-5">
              {technical.map((skill, i) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} index={i} />
              ))}
            </div>
          </div>
        </GlowingCard>

        {/* Soft skills */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <GlowingCard glowColor="blue" className="flex-1">
            <div className="p-6 sm:p-8">
              <h3 className="font-orbitron text-sm text-neon-blue mb-6 tracking-widest uppercase">Soft Skills</h3>
              <div className="flex flex-col gap-3">
                {soft.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    whileHover={{ x: 6, scale: 1.02 }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all"
                    style={{
                      background: 'rgba(0,240,255,0.06)',
                      border: '1px solid rgba(0,240,255,0.12)',
                    }}
                  >
                    <span className="text-xl">{skill.icon}</span>
                    <span className="font-space text-sm text-white/80">{skill.name}</span>
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-neon-blue" style={{ boxShadow: '0 0 6px #00f0ff' }} />
                  </motion.div>
                ))}
              </div>
            </div>
          </GlowingCard>

          {/* Certification card */}
          <GlowingCard>
            <div className="p-6">
              <h3 className="font-orbitron text-sm text-neon-purple mb-4 tracking-widest uppercase">Certification</h3>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-4 rounded-xl"
                style={{ background: 'rgba(176,38,255,0.08)', border: '1px solid rgba(176,38,255,0.2)' }}
              >
                <div className="text-xl mb-2">🏆</div>
                <div className="font-space text-sm text-white/90 font-semibold">Java Assessment</div>
                <div className="font-inter text-xs text-neon-purple mt-1">Capgemini SHE ARISE 2.0</div>
              </motion.div>
            </div>
          </GlowingCard>
        </div>
      </div>
    </SectionWrapper>
  );
}
