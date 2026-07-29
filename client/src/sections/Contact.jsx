import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Loader2, ExternalLink } from 'lucide-react';
import ScrollReveal from '../components/animations/ScrollReveal';
import { useToast } from '../context/ToastContext';
import { submitContact } from '../services/api';
import { personalInfo } from '../data/fallbackData';

// GitHub SVG Icon
const GithubIcon = ({ className, style }) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const contactDetails = [
  {
    icon: Mail,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: '#7FA8C9',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    color: '#4E7A5C',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: personalInfo.location,
    href: null,
    color: '#C9A24B',
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'github.com/asadalirustam',
    href: personalInfo.github,
    color: '#9FC1DE',
  },
];

export default function Contact() {
  const { addToast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await submitContact(formData);
      addToast('Message sent successfully! I\'ll get back to you soon.', 'success');
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
    } catch (error) {
      addToast(error.message || 'Failed to send message. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      {/* Ambient glows */}
      <div className="ambient-glow ambient-glow-blue w-[500px] h-[500px] -top-20 -right-40 absolute" />
      <div className="ambient-glow ambient-glow-gold w-[300px] h-[300px] bottom-20 -left-20 absolute" />

      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-16 text-center">
            <span className="text-sm font-display font-semibold tracking-wider uppercase text-steel-blue mb-3 block">
              Let's Connect
            </span>
            <h2 className="section-title mx-auto">
              Get in <span className="gradient-text">Touch</span>
            </h2>
            <p className="section-subtitle mx-auto mt-4">
              Have a project in mind or just want to say hello? I'd love to hear from you.
            </p>
          </div>
        </ScrollReveal>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Contact Info */}
          <ScrollReveal variant="fadeLeft" delay={0.1}>
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-display-sm font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                  Let's build something <span className="text-warm-gold">amazing</span> together.
                </h3>
                <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  I'm currently open to freelance opportunities, internships, and collaborative projects. 
                  Whether you have a specific project in mind or just want to explore possibilities, 
                  feel free to reach out.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-4 pt-4">
                {contactDetails.map((detail, i) => (
                  <motion.div
                    key={detail.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                  >
                    {detail.href ? (
                      <a
                        href={detail.href}
                        target={detail.href.startsWith('http') ? '_blank' : undefined}
                        rel={detail.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="flex items-center gap-4 group p-3 -mx-3 rounded-xl transition-all duration-300 hover:bg-white/5"
                      >
                        <div
                          className="p-3 rounded-xl transition-all duration-300 group-hover:shadow-lg"
                          style={{
                            background: `${detail.color}15`,
                            border: `1px solid ${detail.color}30`,
                          }}
                        >
                          <detail.icon className="w-5 h-5" style={{ color: detail.color }} />
                        </div>
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                            {detail.label}
                          </p>
                          <p className="text-sm font-medium group-hover:text-steel-blue transition-colors" style={{ color: 'var(--text-primary)' }}>
                            {detail.value}
                          </p>
                        </div>
                        {detail.href.startsWith('http') && (
                          <ExternalLink className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-50 transition-opacity" style={{ color: 'var(--text-muted)' }} />
                        )}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-3 -mx-3">
                        <div
                          className="p-3 rounded-xl"
                          style={{
                            background: `${detail.color}15`,
                            border: `1px solid ${detail.color}30`,
                          }}
                        >
                          <detail.icon className="w-5 h-5" style={{ color: detail.color }} />
                        </div>
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                            {detail.label}
                          </p>
                          <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                            {detail.value}
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Contact Form */}
          <ScrollReveal variant="fadeRight" delay={0.2}>
            <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8">
              {/* Name Field */}
              <div className="mb-5">
                <label htmlFor="name" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full px-4 py-3 rounded-xl text-sm transition-all duration-300 outline-none ${
                    errors.name ? 'border-red-500/50' : ''
                  }`}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: `1px solid ${errors.name ? 'rgba(239,68,68,0.5)' : 'var(--glass-border)'}`,
                    color: 'var(--text-primary)',
                  }}
                  onFocus={(e) => { if (!errors.name) e.target.style.borderColor = 'rgba(127,168,201,0.5)'; }}
                  onBlur={(e) => { if (!errors.name) e.target.style.borderColor = 'var(--glass-border)'; }}
                />
                {errors.name && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-red-400 mt-1.5"
                  >
                    {errors.name}
                  </motion.p>
                )}
              </div>

              {/* Email Field */}
              <div className="mb-5">
                <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={`w-full px-4 py-3 rounded-xl text-sm transition-all duration-300 outline-none ${
                    errors.email ? 'border-red-500/50' : ''
                  }`}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: `1px solid ${errors.email ? 'rgba(239,68,68,0.5)' : 'var(--glass-border)'}`,
                    color: 'var(--text-primary)',
                  }}
                  onFocus={(e) => { if (!errors.email) e.target.style.borderColor = 'rgba(127,168,201,0.5)'; }}
                  onBlur={(e) => { if (!errors.email) e.target.style.borderColor = 'var(--glass-border)'; }}
                />
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-red-400 mt-1.5"
                  >
                    {errors.email}
                  </motion.p>
                )}
              </div>

              {/* Message Field */}
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or just say hello..."
                  rows={5}
                  className={`w-full px-4 py-3 rounded-xl text-sm transition-all duration-300 outline-none resize-none ${
                    errors.message ? 'border-red-500/50' : ''
                  }`}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: `1px solid ${errors.message ? 'rgba(239,68,68,0.5)' : 'var(--glass-border)'}`,
                    color: 'var(--text-primary)',
                  }}
                  onFocus={(e) => { if (!errors.message) e.target.style.borderColor = 'rgba(127,168,201,0.5)'; }}
                  onBlur={(e) => { if (!errors.message) e.target.style.borderColor = 'var(--glass-border)'; }}
                />
                {errors.message && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-red-400 mt-1.5"
                  >
                    {errors.message}
                  </motion.p>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                whileTap={!isSubmitting ? { scale: 0.98 } : {}}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
