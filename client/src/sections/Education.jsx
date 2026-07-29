import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, BookOpen, Award, School } from 'lucide-react';
import ScrollReveal from '../components/animations/ScrollReveal';
import { educationData } from '../data/fallbackData';

const iconMap = {
  0: GraduationCap,
  1: BookOpen,
  2: Award,
  3: School,
};

function TimelineItem({ item, index, isLast }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const Icon = iconMap[index] || GraduationCap;
  const isCurrent = item.status === 'current';

  return (
    <div ref={ref} className="relative flex gap-6 sm:gap-8 pb-12 last:pb-0">
      {/* Timeline Line */}
      {!isLast && (
        <motion.div
          className="absolute left-5 sm:left-6 top-12 w-px bottom-0"
          style={{ background: 'var(--glass-border)' }}
          initial={{ scaleY: 0 }}
          animate={isInView ? { scaleY: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ transformOrigin: 'top', background: 'var(--glass-border)' }}
        />
      )}

      {/* Timeline Dot */}
      <motion.div
        className="relative z-10 flex-shrink-0"
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.1 }}
      >
        <div
          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${
            isCurrent ? 'shadow-glow-gold' : ''
          }`}
          style={{
            background: isCurrent
              ? 'linear-gradient(135deg, #C9A24B, #A88535)'
              : 'rgba(127, 168, 201, 0.1)',
            border: `1px solid ${isCurrent ? 'rgba(201, 162, 75, 0.3)' : 'rgba(127, 168, 201, 0.2)'}`,
          }}
        >
          <Icon
            className="w-4 h-4 sm:w-5 sm:h-5"
            style={{ color: isCurrent ? '#0B0F14' : '#7FA8C9' }}
          />
        </div>
        {isCurrent && (
          <motion.div
            className="absolute -inset-1 rounded-xl"
            style={{ border: '1px solid rgba(201, 162, 75, 0.3)' }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.div>

      {/* Content */}
      <motion.div
        className="flex-1 glass-card p-5 sm:p-6"
        initial={{ opacity: 0, x: 30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Period badge */}
        <span
          className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full mb-3 ${
            isCurrent ? 'text-warm-gold' : ''
          }`}
          style={{
            background: isCurrent ? 'rgba(201, 162, 75, 0.1)' : 'rgba(127, 168, 201, 0.1)',
            border: `1px solid ${isCurrent ? 'rgba(201, 162, 75, 0.2)' : 'rgba(127, 168, 201, 0.15)'}`,
            color: isCurrent ? '#C9A24B' : 'var(--accent-blue)',
          }}
        >
          {isCurrent && <span className="w-1.5 h-1.5 rounded-full bg-warm-gold animate-pulse" />}
          {item.period}
        </span>

        <h3 className="font-display text-lg font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
          {item.degree}
        </h3>
        <p className="text-sm font-medium mb-3 text-steel-blue">
          {item.institution}
        </p>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {item.description}
        </p>
      </motion.div>
    </div>
  );
}

export default function Education() {
  return (
    <section id="education" className="relative overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
      {/* Ambient glow */}
      <div className="ambient-glow ambient-glow-blue w-[400px] h-[400px] top-0 -left-20 absolute" />

      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-16 text-center">
            <span className="text-sm font-display font-semibold tracking-wider uppercase text-steel-blue mb-3 block">
              My Journey
            </span>
            <h2 className="section-title mx-auto">
              Education & <span className="gradient-text">Training</span>
            </h2>
            <p className="section-subtitle mx-auto mt-4">
              A timeline of my academic journey and professional development in technology.
            </p>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="max-w-2xl mx-auto">
          {educationData.map((item, index) => (
            <TimelineItem
              key={index}
              item={item}
              index={index}
              isLast={index === educationData.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
