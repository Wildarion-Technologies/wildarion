import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { getWhatsAppUrl, WildarionProject } from '../data/wildarion';
import { BITWIP_EASE, MagneticButton } from './MotionPrimitives';

interface ProjectModalProps {
  project: WildarionProject | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 250,
            background: 'rgba(18, 20, 20, 0.82)',
            backdropFilter: 'blur(12px)',
            display: 'grid',
            placeItems: 'center',
            padding: 'var(--m)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.35, ease: BITWIP_EASE }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(700px, 100%)',
              borderRadius: 'var(--r)',
              background: 'var(--ink)',
              border: '1px solid var(--line-2)',
              padding: 'clamp(24px, 4vw, 40px)',
              color: '#ffffff',
              display: 'grid',
              gap: '20px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="label" style={{ color: 'var(--papaye)' }}>
                {project.category} · {project.status}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  border: '1px solid var(--line-2)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                ✕
              </button>
            </div>

            {project.image && (
              <div
                style={{
                  aspectRatio: '16 / 9',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  background: 'var(--ink-2)',
                }}
              >
                <img
                  src={project.image}
                  alt={project.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            )}

            <div>
              <h3 style={{ fontSize: 'var(--t-h3)', fontWeight: 800, marginBottom: '10px' }}>
                {project.name}
              </h3>
              <p style={{ color: 'var(--txt-2)', lineHeight: 1.6 }}>{project.overview}</p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {project.url && (
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  <MagneticButton variant="papaye" size="sm" verbe="Open live">
                    Visit Live Site
                  </MagneticButton>
                </a>
              )}
              {project.playStoreUrl && (
                <a href={project.playStoreUrl} target="_blank" rel="noopener noreferrer">
                  <MagneticButton variant="ligne" size="sm" verbe="Play Store">
                    Get on Google Play
                  </MagneticButton>
                </a>
              )}
              <a
                href={getWhatsAppUrl(
                  `Hi Wildarion Team! I'm interested in a project similar to ${project.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MagneticButton variant="ligne" size="sm" verbe="WhatsApp">
                  Inquire on WhatsApp
                </MagneticButton>
              </a>
              <MagneticButton variant="ligne" size="sm" onClick={onClose}>
                Close
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
