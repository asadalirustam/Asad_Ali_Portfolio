import { motion } from 'framer-motion';
import {
  Code2, Server, Database, GitBranch, Users,
  Layout, Cpu, Globe, MessageCircle, Zap, Brain, Sparkles
} from 'lucide-react';
import ScrollReveal from '../components/animations/ScrollReveal';
import { skillsData } from '../data/fallbackData';

const categoryConfig = {
  frontend: {
    label: 'Frontend',
    icon: Layout,
    color: '#7FA8C9',
    bgColor: 'rgba(127, 168, 201, 0.1)',
    borderColor: 'rgba(127, 168, 201, 0.2)',
  },
  backend: {
    label: 'Backend',
    icon: Server,
    color: '#4E7A5C',
    bgColor: 'rgba(78, 122, 92, 0.1)',
    borderColor: 'rgba(78, 122, 92, 0.2)',
  },
  database: {
    label: 'Database',
    icon: Database,
    color: '#C9A24B',
    bgColor: 'rgba(201, 162, 75, 0.1)',
    borderColor: 'rgba(201, 162, 75, 0.2)',
  },
  tools: {
    label: 'Tools',
    icon: GitBranch,
    color: '#9FC1DE',
    bgColor: 'rgba(159, 193, 222, 0.1)',
    borderColor: 'rgba(159, 193, 222, 0.2)',
  },
  softSkills: {
    label: 'Soft Skills',
    icon: Users,
    color: '#D4B86A',
    bgColor: 'rgba(212, 184, 106, 0.1)',
    borderColor: 'rgba(212, 184, 106, 0.2)',
  },
};

function SkillBar({ name, level, color, delay = 0 }) {
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{name}</span>
        <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{level}%</span>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: delay * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>
    </div>
  );
}

function SkillCategory({ categoryKey, skills, index }) {
  const config = categoryConfig[categoryKey];
  if (!config) return null;
  const Icon = config.icon;

  return (
    <ScrollReveal variant="fadeUp" delay={index * 0.1}>
      <div className="glass-card p-6 h-full">
        {/* Category Header */}
        <div className="flex items-center gap-3 mb-6">
          <div
            className="p-2.5 rounded-xl"
            style={{ background: config.bgColor, border: `1px solid ${config.borderColor}` }}
          >
            <Icon className="w-5 h-5" style={{ color: config.color }} />
          </div>
          <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
            {config.label}
          </h3>
        </div>

        {/* Skills */}
        {skills.map((skill, i) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            color={config.color}
            delay={i}
          />
        ))}
      </div>
    </ScrollReveal>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
      {/* Ambient glow */}
      <div className="ambient-glow ambient-glow-green w-[500px] h-[500px] -top-20 -right-40 absolute" />
      <div className="ambient-glow ambient-glow-gold w-[300px] h-[300px] bottom-0 left-20 absolute" />

      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-16 text-center">
            <span className="text-sm font-display font-semibold tracking-wider uppercase text-steel-blue mb-3 block">
              What I Work With
            </span>
            <h2 className="section-title mx-auto">
              Skills & <span className="gradient-text">Technologies</span>
            </h2>
            <p className="section-subtitle mx-auto mt-4">
              A comprehensive toolkit for building modern, full-stack web applications from concept to deployment.
            </p>
          </div>
        </ScrollReveal>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skillsData).map(([key, skills], index) => (
            <SkillCategory
              key={key}
              categoryKey={key}
              skills={skills}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
