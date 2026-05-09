import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper, { SectionHeading } from '../ui/SectionWrapper';
import GlowingCard from '../ui/GlowingCard';
import NeonButton from '../ui/NeonButton';
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiSend, FiUser, FiMessageSquare } from 'react-icons/fi';

const contactInfo = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'guduriarchana29@gmail.com',
    href: 'mailto:guduriarchana29@gmail.com',
    color: '#b026ff',
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: '+91 9392698053',
    href: 'tel:9392698053',
    color: '#00f0ff',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/guduri-archana',
    href: 'https://linkedin.com/',
    color: '#b026ff',
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: 'github.com/guduriarchana',
    href: 'https://github.com/',
    color: '#00f0ff',
  },
];

function InputField({ label, id, type = 'text', placeholder, rows, value, onChange }) {
  const isTextarea = type === 'textarea';
  const Tag = isTextarea ? 'textarea' : 'input';

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-space text-xs text-white/50 tracking-widest uppercase">
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        type={isTextarea ? undefined : type}
        rows={isTextarea ? rows : undefined}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
        className="w-full px-4 py-3 rounded-xl font-inter text-sm text-white placeholder-white/20 outline-none transition-all duration-200 resize-none"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.1)',
        }}
        onFocus={e => {
          e.target.style.border = '1px solid rgba(176,38,255,0.5)';
          e.target.style.boxShadow = '0 0 15px rgba(176,38,255,0.15)';
        }}
        onBlur={e => {
          e.target.style.border = '1px solid rgba(255,255,255,0.1)';
          e.target.style.boxShadow = 'none';
        }}
      />
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <SectionWrapper id="contact">
      <SectionHeading
        title="Get In Touch"
        subtitle="Have an opportunity or just want to say hi? My inbox is always open."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Contact info cards */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-inter text-sm text-white/55 leading-relaxed mb-2"
          >
            I'm actively looking for new opportunities in software development. Whether you have a project, a role, or just want to connect — feel free to reach out!
          </motion.p>

          {contactInfo.map((info, i) => (
            <motion.a
              key={info.label}
              href={info.href}
              target={info.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ x: 6, scale: 1.02 }}
              className="flex items-center gap-4 p-4 rounded-2xl transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: `1px solid ${info.color}20`,
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: `${info.color}15`, color: info.color }}
              >
                <info.icon size={18} />
              </div>
              <div className="min-w-0">
                <div className="font-space text-xs text-white/40 tracking-widest uppercase mb-0.5">{info.label}</div>
                <div className="font-inter text-sm text-white/80 truncate">{info.value}</div>
              </div>
            </motion.a>
          ))}

          {/* Floating availability badge */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-2 p-4 rounded-2xl flex items-center gap-3"
            style={{
              background: 'rgba(176,38,255,0.08)',
              border: '1px solid rgba(176,38,255,0.25)',
            }}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 shrink-0 animate-pulse" style={{ boxShadow: '0 0 8px #4ade80' }} />
            <div>
              <div className="font-space text-xs text-white/80 font-semibold">Currently Available</div>
              <div className="font-inter text-xs text-white/40 mt-0.5">Open to full-time & internship roles</div>
            </div>
          </motion.div>
        </div>

        {/* Contact form */}
        <GlowingCard className="lg:col-span-3">
          <div className="p-6 sm:p-8">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 gap-4 text-center"
              >
                <div className="text-5xl">🚀</div>
                <h3 className="font-orbitron text-xl font-bold text-neon-purple">Message Sent!</h3>
                <p className="font-inter text-sm text-white/50 max-w-xs">
                  Thank you for reaching out. I'll get back to you as soon as possible.
                </p>
                <NeonButton variant="secondary" onClick={() => setSubmitted(false)}>
                  Send Another
                </NeonButton>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3 className="font-orbitron text-sm text-neon-purple tracking-widest uppercase mb-1">Send a Message</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <InputField
                    label="Your Name"
                    id="name"
                    placeholder="Archana Guduri"
                    value={form.name}
                    onChange={handleChange}
                  />
                  <InputField
                    label="Your Email"
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <InputField
                  label="Subject"
                  id="subject"
                  placeholder="Job Opportunity / Collaboration"
                  value={form.subject}
                  onChange={handleChange}
                />

                <InputField
                  label="Message"
                  id="message"
                  type="textarea"
                  rows={5}
                  placeholder="Hi Archana, I'd like to discuss..."
                  value={form.message}
                  onChange={handleChange}
                />

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(176,38,255,0.5)' }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-space font-semibold text-sm tracking-wider text-white transition-all duration-200 disabled:opacity-70"
                  style={{
                    background: 'linear-gradient(135deg, #b026ff, #7700bb)',
                    boxShadow: '0 0 15px rgba(176,38,255,0.3)',
                  }}
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend size={16} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </div>
        </GlowingCard>
      </div>
    </SectionWrapper>
  );
}
