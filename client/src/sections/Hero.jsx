import { lazy, Suspense, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, MessageSquare } from 'lucide-react';
import TypeWriter from '../components/ui/TypeWriter';
import ScrollReveal from '../components/animations/ScrollReveal';
import { scrollToSection } from '../components/animations/SmoothScroll';
import { personalInfo } from '../data/fallbackData';

const HeroScene = lazy(() => import('../components/three/HeroScene'));

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Background ambient glows */}
      <div className="ambient-glow ambient-glow-blue w-[500px] h-[500px] -top-20 -right-20 absolute" />
      <div className="ambient-glow ambient-glow-green w-[400px] h-[400px] bottom-0 -left-20 absolute" />
      <div className="ambient-glow ambient-glow-gold w-[300px] h-[300px] top-1/3 right-1/4 absolute" />

      {/* 3D Scene (desktop only) */}
      <div className="hidden lg:block">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      {/* Mobile gradient orb fallback */}
      <div className="lg:hidden absolute right-0 top-1/4 w-72 h-72 opacity-20">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-steel-blue via-forest-green to-warm-gold blur-3xl animate-pulse-glow" />
      </div>

      {/* Content */}
      <div className="section-container relative z-10 pt-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            {/* Greeting */}
            <motion.div variants={childVariants} className="mb-4">
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                style={{
                  background: 'rgba(127, 168, 201, 0.1)',
                  border: '1px solid rgba(127, 168, 201, 0.2)',
                  color: 'var(--accent-blue)',
                }}
              >
                <span className="w-2 h-2 rounded-full bg-forest-green-light animate-pulse" />
                Available for opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.p variants={childVariants} className="text-lg mb-2 font-medium" style={{ color: 'var(--text-muted)' }}>
              Hi, I'm
            </motion.p>
            <motion.h1 variants={childVariants} className="font-display text-display-xl font-bold mb-4">
              <span className="gradient-text">Asad Ali</span>
              <br />
              <span style={{ color: 'var(--text-primary)' }}>Rustam</span>
            </motion.h1>

            {/* Rotating Role */}
            <motion.div variants={childVariants} className="mb-6">
              <div className="font-display text-display-sm font-semibold" style={{ color: 'var(--accent-gold)' }}>
                <TypeWriter
                  words={personalInfo.roles}
                  speed={80}
                  deleteSpeed={40}
                  pause={2200}
                />
              </div>
            </motion.div>

            {/* Profile tagline */}
            <motion.p
              variants={childVariants}
              className="text-base sm:text-lg leading-relaxed max-w-xl mb-8"
              style={{ color: 'var(--text-muted)' }}
            >
              {personalInfo.profileSummary}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={childVariants} className="flex flex-wrap gap-4">
              <motion.button
                onClick={() => scrollToSection('projects')}
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                onClick={() => scrollToSection('contact')}
                className="btn-outline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageSquare className="w-4 h-4" />
                Contact Me
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right: placeholder for 3D scene alignment */}
          <div className="hidden lg:block" />
        </div>
      </div>

      {/* Scroll-down indicator */}
      <motion.button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        aria-label="Scroll down"
      >
        <span className="text-xs font-medium tracking-wider uppercase" style={{ color: 'var(--text-muted)' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-steel-blue" />
        </motion.div>
      </motion.button>
    </section>
  );
}
