import { motion } from 'framer-motion';
import { Mail, Phone, ArrowUp, Heart } from 'lucide-react';
import { scrollToTop } from '../animations/SmoothScroll';
import { personalInfo } from '../../data/fallbackData';

// GitHub SVG Icon (lucide-react does not export brand icons)
const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const socialLinks = [
  {
    icon: GithubIcon,
    href: personalInfo.github,
    label: 'GitHub',
  },
  {
    icon: Mail,
    href: `mailto:${personalInfo.email}`,
    label: 'Email',
  },
  {
    icon: Phone,
    href: `tel:${personalInfo.phone}`,
    label: 'Phone',
  },
];

export default function Footer() {
  return (
    <footer
      className="relative py-12 px-6"
      style={{
        borderTop: '1px solid var(--glass-border)',
        background: 'var(--bg-secondary)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="font-display text-xl font-bold tracking-tight"
          >
            <span className="text-warm-gold">A</span>
            <span style={{ color: 'var(--text-primary)' }}>R</span>
          </motion.div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="p-3 rounded-xl glass transition-all duration-300 hover:shadow-glow-blue"
                style={{ color: 'var(--text-muted)' }}
                whileHover={{ scale: 1.1, color: '#7FA8C9' }}
                whileTap={{ scale: 0.9 }}
                aria-label={link.label}
              >
                <link.icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6" style={{ borderTop: '1px solid var(--glass-border)' }}>
          <p className="text-sm flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
            Designed & Built with{' '}
            <Heart className="w-3.5 h-3.5 text-warm-gold fill-warm-gold inline" />
            {' '}by{' '}
            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
              Asad Ali Rustam
            </span>
          </p>

          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>

      {/* Back to top button */}
      <motion.button
        onClick={scrollToTop}
        className="absolute right-6 -top-5 p-3 rounded-xl glass shadow-glow-blue"
        style={{ color: 'var(--accent-blue)' }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Back to top"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <ArrowUp className="w-4 h-4" />
      </motion.button>
    </footer>
  );
}
