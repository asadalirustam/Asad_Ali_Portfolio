import { motion } from 'framer-motion';
import { User, Briefcase, Award } from 'lucide-react';
import ScrollReveal from '../components/animations/ScrollReveal';
import Counter from '../components/ui/Counter';
import { personalInfo } from '../data/fallbackData';

const stats = [
  { icon: Briefcase, value: 10, suffix: '+', label: 'Projects Built' },
  { icon: User, value: 1, suffix: '', label: 'MERN Stack', prefix: '' },
  { icon: Award, value: 2, suffix: '', label: 'Certifications' },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      {/* Ambient glow */}
      <div className="ambient-glow ambient-glow-blue w-[500px] h-[500px] top-20 -left-40 absolute" />

      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-16">
            <span className="text-sm font-display font-semibold tracking-wider uppercase text-steel-blue mb-3 block">
              Get to Know Me
            </span>
            <h2 className="section-title">
              About <span className="gradient-text">Me</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Photo Card */}
          <ScrollReveal variant="fadeLeft" delay={0.1}>
            <div className="relative mx-auto max-w-sm">
              {/* Decorative border */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-steel-blue via-forest-green-light to-warm-gold opacity-50 blur-sm" />
              
              <div className="relative rounded-2xl overflow-hidden" style={{ border: '2px solid var(--glass-border)' }}>
                {/* Photo placeholder — replace with actual photo */}
                <div
                  className="aspect-[3/4] relative"
                  style={{ background: 'linear-gradient(135deg, var(--bg-secondary), #1C2128)' }}
                >
                  <img
                    src="/assets/asad-photo.jpg"
                    alt="Asad Ali Rustam"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      // Fallback: hide the broken image and show initials
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  {/* Fallback initials (shown if image fails) */}
                  <div
                    className="absolute inset-0 items-center justify-center hidden"
                    style={{ background: 'linear-gradient(135deg, #161B22, #1C2128)' }}
                  >
                    <span className="font-display text-7xl font-bold gradient-text">AR</span>
                  </div>

                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-navy/80 via-transparent to-transparent" />
                  
                  {/* Name overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="font-display text-lg font-bold text-off-white">{personalInfo.name}</p>
                    <p className="text-sm text-steel-blue-light">MERN Stack Developer</p>
                  </div>
                </div>
              </div>

              {/* Floating accent shapes */}
              <motion.div
                className="absolute -top-4 -right-4 w-16 h-16 rounded-xl bg-warm-gold/10 border border-warm-gold/20"
                animate={{ rotate: [0, 10, 0], y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="absolute -bottom-3 -left-3 w-12 h-12 rounded-full bg-steel-blue/10 border border-steel-blue/20"
                animate={{ rotate: [0, -10, 0], y: [0, 5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </ScrollReveal>

          {/* Right: Text Content */}
          <div>
            <ScrollReveal variant="fadeRight" delay={0.2}>
              <p className="text-base sm:text-lg leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
                I'm an <span style={{ color: 'var(--text-primary)' }} className="font-semibold">aspiring Web Developer</span> with hands-on experience building responsive, 
                full-stack web applications using the <span className="text-steel-blue font-semibold">MERN stack</span>. 
                My journey in web development started with a deep curiosity about how things work on the internet, 
                and it has evolved into a passionate pursuit of creating elegant, functional digital solutions.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="fadeRight" delay={0.3}>
              <p className="text-base sm:text-lg leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
                Currently pursuing my <span style={{ color: 'var(--text-primary)' }} className="font-semibold">BS in Artificial Intelligence</span> at 
                The Islamia University Bahawalpur, I blend my academic foundation with practical development skills. 
                I specialize in building complete web applications — from crafting intuitive user interfaces with 
                <span className="text-steel-blue"> React.js</span> to architecting robust backend systems with 
                <span className="text-forest-green-light"> Node.js</span> and <span className="text-forest-green-light">MongoDB</span>.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="fadeRight" delay={0.4}>
              <p className="text-base sm:text-lg leading-relaxed mb-10" style={{ color: 'var(--text-muted)' }}>
                I believe in writing clean, efficient code and delivering seamless user experiences. 
                Every project I build is an opportunity to learn something new and push my skills further. 
                I'm always eager to take on new challenges and contribute to meaningful projects.
              </p>
            </ScrollReveal>

            {/* Stats */}
            <ScrollReveal variant="fadeUp" delay={0.5}>
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className="glass-card p-4 sm:p-5 text-center"
                  >
                    <stat.icon className="w-5 h-5 text-warm-gold mx-auto mb-2" />
                    <div className="font-display text-2xl sm:text-3xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                      <Counter
                        target={stat.value}
                        suffix={stat.suffix}
                        prefix={stat.prefix}
                        duration={1.5}
                      />
                    </div>
                    <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
