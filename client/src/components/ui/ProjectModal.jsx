import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Layers } from 'lucide-react';
import { useEffect } from 'react';

export default function ProjectModal({ project, isOpen, onClose }) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative glass-card max-w-3xl w-full max-h-[85vh] overflow-y-auto no-scrollbar p-0"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Image */}
            <div className="relative h-48 sm:h-64 overflow-hidden rounded-t-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${project.thumbnail})`,
                  backgroundSize: 'cover',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-secondary)] via-transparent to-transparent" />
              
              {/* Close button */}
              <motion.button
                onClick={onClose}
                className="absolute top-4 right-4 p-2.5 rounded-xl glass"
                style={{ color: 'var(--text-primary)' }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 -mt-8 relative">
              {/* Category badge */}
              <span
                className="inline-block text-xs font-medium px-3 py-1 rounded-full mb-4"
                style={{
                  background: 'rgba(127, 168, 201, 0.15)',
                  color: 'var(--accent-blue)',
                  border: '1px solid rgba(127, 168, 201, 0.2)',
                }}
              >
                {project.category}
              </span>

              {/* Title */}
              <h2 className="font-display text-display-md font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                {project.title}
              </h2>

              {/* Description */}
              <div
                className="text-base leading-relaxed mb-6 whitespace-pre-line"
                style={{ color: 'var(--text-muted)' }}
              >
                {project.longDescription || project.description}
              </div>

              {/* Tech Stack */}
              <div className="mb-6">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                  <Layers className="w-4 h-4 text-steel-blue" />
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium px-3 py-1.5 rounded-lg"
                      style={{
                        background: 'rgba(78, 122, 92, 0.15)',
                        color: 'var(--accent-green-light, #4E7A5C)',
                        border: '1px solid rgba(78, 122, 92, 0.2)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <ExternalLink className="w-4 h-4" />
                  View Live Site
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
