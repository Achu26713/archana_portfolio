import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionWrapper, { SectionHeading } from '../ui/SectionWrapper';
import { FiExternalLink, FiGithub, FiCode } from 'react-icons/fi';

const projects = [
  {
    title: 'Courier Service System',
    description: 'A full-stack courier management system for tracking and managing courier services efficiently. Features real-time tracking, user authentication, and comprehensive admin dashboard.',
    tags: ['Java', 'Spring Boot', 'Angular', 'MySQL'],
    icon: '📦',
    color: '#b026ff',
    highlights: ['Full-stack architecture', 'RESTful API design', 'Database management', 'Angular frontend'],
  },
  {
    title: 'Fire Detection Alert System',
    description: 'A Python-based fire detection and alerting system designed to improve emergency response. Uses computer vision and sensor data to detect fire hazards and trigger real-time alerts.',
    tags: ['Python', 'Computer Vision', 'Automation'],
    icon: '🔥',
    color: '#00f0ff',
    highlights: ['Real-time detection', 'Automated alerting', 'Python scripting', 'Safety focused'],
  },
];

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative rounded-2xl overflow-hidden cursor-pointer h-full"
      whileHover={{ y: -8 }}
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: `1px solid ${hovered ? project.color + '60' : 'rgba(255,255,255,0.08)'}`,
        boxShadow: hovered ? `0 0 30px ${project.color}30, 0 20px 40px rgba(0,0,0,0.4)` : 'none',
        transition: 'border-color 0.3s, box-shadow 0.3s',
      }}
    >
      {/* Top glow line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-0.5"
        animate={{ opacity: hovered ? 1 : 0 }}
        style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
      />

      {/* Content */}
      <div className="p-6 sm:p-8 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <motion.div
            animate={{ scale: hovered ? 1.1 : 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="text-4xl"
          >
            {project.icon}
          </motion.div>
          <div className="flex gap-3">
            <motion.a
              whileHover={{ scale: 1.2, color: project.color }}
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 transition-colors"
            >
              <FiGithub size={18} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, color: project.color }}
              href="#"
              className="text-white/40 transition-colors"
            >
              <FiExternalLink size={18} />
            </motion.a>
          </div>
        </div>

        <h3
          className="font-orbitron text-lg font-bold mb-2"
          style={{ color: hovered ? project.color : 'white', transition: 'color 0.3s' }}
        >
          {project.title}
        </h3>

        <p className="font-inter text-sm text-white/55 leading-relaxed mb-5 flex-1">
          {project.description}
        </p>

        {/* Highlights */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-5 overflow-hidden"
            >
              <div className="grid grid-cols-2 gap-2">
                {project.highlights.map(h => (
                  <div key={h} className="flex items-center gap-1.5 text-xs text-white/60 font-space">
                    <FiCode size={10} style={{ color: project.color }} />
                    {h}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-space font-medium"
              style={{
                background: `${project.color}15`,
                border: `1px solid ${project.color}30`,
                color: project.color,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <SectionHeading
        title="Projects"
        subtitle="Real-world solutions built with passion and precision"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}
