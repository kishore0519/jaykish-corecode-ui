import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ExternalLink, X } from 'lucide-react';
import { usePortfolioData } from '../../context/PortfolioContext.jsx';
import './ProjectModal.css';

export default function ProjectModal({
  project,
  onClose,
  theme = 'dark',
  bannerLabel = 'PROJECT CASE STUDY',
  fetchDetails = true,
}) {
  const { getProject } = usePortfolioData();
  const modalRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const [details, setDetails] = useState(project);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState('');

  useEffect(() => {
    setDetails(project);
    setDetailsError('');
    if (!project?.id || !fetchDetails) return undefined;
    let active = true;
    setDetailsLoading(true);
    getProject(project.id)
      .then((result) => {
        if (active) setDetails(result);
      })
      .catch((error) => {
        if (active) setDetailsError(error.message || 'Unable to load project details.');
      })
      .finally(() => {
        if (active) setDetailsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [project, fetchDetails, getProject]);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = 'hidden';
    modalRef.current?.querySelector('button')?.focus();

    function handleModalKeys(event) {
      if (event.key === 'Escape') {
        onCloseRef.current?.();
        return;
      }

      if (event.key !== 'Tab' || !modalRef.current) return;
      const focusable = modalRef.current.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener('keydown', handleModalKeys);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleModalKeys);
      previouslyFocused?.focus?.();
    };
  }, [project]);

  if (!project) return null;
  const displayedProject = details || project;

  return createPortal(
    <div className="project-modal-portal" data-theme={theme}>
      <AnimatePresence>
        <motion.div
          className="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.article
            ref={modalRef}
            className="project-modal"
            initial={{ opacity: 0, y: 35, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.98 }}
            transition={{ duration: 0.35 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${displayedProject.title} details`}
          >
            <button
              className="project-modal-close"
              type="button"
              onClick={onClose}
              aria-label="Close details"
            >
              <X size={20} />
            </button>

            <div
              className="project-modal-banner"
              style={{
                '--poster-a': project.palette?.from,
                '--poster-b': project.palette?.via,
                '--poster-c': project.palette?.to,
                '--poster-accent': project.palette?.accent,
              }}
            >
              <span>{displayedProject.category || bannerLabel}</span>
              <strong>{displayedProject.title}</strong>
              <small>{displayedProject.domain || ''}</small>
            </div>

            <div className="project-modal-content">
              {detailsLoading && (
                <p className="portfolio-state" role="status">Loading project details…</p>
              )}
              {detailsError && (
                <p className="portfolio-contact-form__error" role="alert">{detailsError}</p>
              )}

              <section className="project-modal-overview">
                <h2>Overview</h2>
                <p>{displayedProject.overview || displayedProject.description || displayedProject.logline}</p>
              </section>

              <div className="project-modal-columns">
                <section>
                  <h3>Project Highlights</h3>
                  {displayedProject.highlights?.length > 0 ? (
                    <ul>
                      {displayedProject.highlights.map((item, index) => (
                        <li key={`${index}-${item}`}><Check size={15} />{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>Project highlights have not been added yet.</p>
                  )}
                </section>

                <section>
                  <h3>Technology Stack</h3>
                  {displayedProject.stack?.length > 0 ? (
                    <div className="project-modal-chip-list">
                      {displayedProject.stack.map((item) => <span key={item}>{item}</span>)}
                    </div>
                  ) : (
                    <p>Technology details have not been added yet.</p>
                  )}
                </section>
              </div>

              <div className="project-modal-links">
                {displayedProject.links?.github && displayedProject.links.github !== '#' && (
                  <a href={displayedProject.links.github} target="_blank" rel="noreferrer">
                    View source <ExternalLink size={15} />
                  </a>
                )}
                {displayedProject.links?.demo && displayedProject.links.demo !== '#' && (
                  <a href={displayedProject.links.demo} target="_blank" rel="noreferrer">
                    Live experience <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        </motion.div>
      </AnimatePresence>
    </div>,
    document.body,
  );
}
