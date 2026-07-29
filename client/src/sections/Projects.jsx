import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye, Layers } from 'lucide-react';
import ScrollReveal from '../components/animations/ScrollReveal';
import ProjectModal from '../components/ui/ProjectModal';
import { getProjects } from '../services/api';
import { projectsData } from '../data/fallbackData';

function ProjectCard({ project, index, onViewDetails }) {
  const isEven = index % 2 === 0;
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <ScrollReveal
      variant={isEven ? 'fadeLeft' : 'fadeRight'}
      delay={index * 0.15}
    >
      <motion.div
        className="glass-card group overflow-hidden"
        whileHover={{ y: -5 }}
        transition={{ duration: 0.3 }}
      >
        {/* Thumbnail */}
        <div className="relative h-52 sm:h-60 overflow-hidden bg-charcoal-deep">
          {!imgFailed && project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${
                  index === 0 ? '#1a2a3a' :
                  index === 1 ? '#1a2a1a' :
                  index === 2 ? '#2a2a1a' :
                  '#1a1a2a'
                }, var(--bg-secondary))`,
              }}
            >
              <span className="font-display text-4xl font-bold opacity-20" style={{ color: 'var(--text-primary)' }}>
                {project.title}
              </span>
            </div>
          )}
          
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-navy via-charcoal-navy/40 to-transparent opacity-50 group-hover:opacity-75 transition-opacity duration-300 pointer-events-none" />

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span
              className="text-xs font-medium px-3 py-1 rounded-full backdrop-blur-md"
              style={{
                background: 'rgba(127, 168, 201, 0.15)',
                color: 'var(--accent-blue)',
                border: '1px solid rgba(127, 168, 201, 0.2)',
              }}
            >
              {project.category}
            </span>
          </div>

          {/* Quick action on hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex gap-3">
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass text-off-white hover:text-steel-blue transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="View live site"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink className="w-5 h-5" />
              </motion.a>
              <motion.button
                onClick={(e) => { e.stopPropagation(); onViewDetails(project); }}
                className="p-3 rounded-xl glass text-off-white hover:text-warm-gold transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="View details"
              >
                <Eye className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-display text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: 'var(--text-muted)' }}>
            {project.hook || project.description}
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-medium px-2.5 py-1 rounded-md"
                style={{
                  background: 'rgba(78, 122, 92, 0.12)',
                  color: '#4E7A5C',
                  border: '1px solid rgba(78, 122, 92, 0.2)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs py-2.5 px-5 flex-1 justify-center"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
            <button
              onClick={() => onViewDetails(project)}
              className="btn-outline text-xs py-2.5 px-5 flex-1 justify-center"
            >
              <Eye className="w-3.5 h-3.5" />
              Case Study
            </button>
          </div>
        </div>
      </motion.div>
    </ScrollReveal>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState(projectsData);
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    async function fetchProjects() {
      const data = await getProjects();
      if (data && data.length > 0) {
        setProjects(data);
      }
    }
    fetchProjects();
  }, []);

  const handleViewDetails = (project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  return (
    <section id="projects" className="relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      {/* Ambient glows */}
      <div className="ambient-glow ambient-glow-gold w-[400px] h-[400px] top-40 -right-20 absolute" />
      <div className="ambient-glow ambient-glow-blue w-[400px] h-[400px] bottom-20 -left-20 absolute" />

      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-16 text-center">
            <span className="text-sm font-display font-semibold tracking-wider uppercase text-steel-blue mb-3 block">
              What I've Built
            </span>
            <h2 className="section-title mx-auto">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="section-subtitle mx-auto mt-4">
              A curated selection of full-stack applications showcasing my expertise in the MERN stack.
            </p>
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project._id}
              project={project}
              index={index}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setTimeout(() => setSelectedProject(null), 300);
        }}
      />
    </section>
  );
}
