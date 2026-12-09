import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { usePortfolioData } from '../../context/PortfolioContext.jsx';
import './ProjectModal.css';

export default function CareerDetailsModal({ experience, onClose, theme = 'dark' }) {
  const { getExperience } = usePortfolioData();
  const modalRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const [details, setDetails] = useState(experience);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setDetails(experience);
    setError('');
    if (!experience?.id) return undefined;

    let active = true;
    setLoading(true);
    getExperience(experience.id)
      .then((result) => {
        if (active) setDetails(result);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || 'Unable to load experience details.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [experience, getExperience]);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!experience) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = 'hidden';
    modalRef.current?.querySelector('button')?.focus();

    function handleKeys(event) {
      if (event.key === 'Escape') {
        onCloseRef.current?.();
        return;
      }

      if (event.key !== 'Tab' || !modalRef.current) return;
      const focusable = modalRef.current.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) {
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

    window.addEventListener('keydown', handleKeys);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeys);
      previouslyFocused?.focus?.();
    };
  }, [experience]);

  if (!experience) return null;
  const item = details || experience;
  const responsibilities = item.responsibilities || item.highlights || [];
  const contributions = item.technicalContributions || item.contributions || [];
  const technologies = item.technologies || item.stack || [];
  const achievements = Array.isArray(item.achievements)
    ? item.achievements
    : item.achievements
      ? [item.achievements]
      : [];
  const companyLine = [item.company, item.clientName || item.client].filter(Boolean).join(' · ');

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
            className="project-modal career-modal"
            initial={{ opacity: 0, y: 35, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.98 }}
            transition={{ duration: 0.35 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${item.role || 'Career'} details`}
          >
            <button className="project-modal-close" type="button" onClick={onClose} aria-label="Close details">
              <X size={20} />
            </button>

            <header className="project-modal-banner career-modal-banner">
              <span>CAREER EXPERIENCE</span>
              <strong>{item.role}</strong>
              <small>{companyLine}</small>
              <p>{[item.period, item.location, item.employmentType].filter(Boolean).join(' · ')}</p>
            </header>

            <div className="project-modal-content career-modal-content">
              {loading && <p className="portfolio-state" role="status">Loading experience details…</p>}
              {error && <p className="portfolio-contact-form__error" role="alert">{error}</p>}

              <section className="career-detail-section">
                <h2>Overview</h2>
                <p>{item.overview || item.summary || 'No overview has been provided yet.'}</p>
              </section>

              <section className="career-detail-section">
                <h3>Key Responsibilities</h3>
                {responsibilities.length ? (
                  <ul>{responsibilities.map((entry, index) => <li key={`${index}-${entry}`}>{entry}</li>)}</ul>
                ) : <p>Responsibilities have not been added yet.</p>}
              </section>

              <section className="career-detail-section">
                <h3>Technical Contributions</h3>
                {contributions.length ? (
                  <ul>{contributions.map((entry, index) => <li key={`${index}-${entry}`}>{entry}</li>)}</ul>
                ) : <p>Technical contributions have not been added yet.</p>}
              </section>

              <section className="career-detail-section">
                <h3>Technologies &amp; Tools</h3>
                {technologies.length ? (
                  <div className="project-modal-chip-list">{technologies.map((entry) => <span key={entry}>{entry}</span>)}</div>
                ) : <p>Technologies have not been added yet.</p>}
              </section>

              <section className="career-detail-section">
                <h3>Achievements &amp; Impact</h3>
                {achievements.length ? (
                  <ul>{achievements.map((entry, index) => <li key={`${index}-${entry}`}>{entry}</li>)}</ul>
                ) : <p>Achievements have not been added yet.</p>}
              </section>
            </div>
          </motion.article>
        </motion.div>
      </AnimatePresence>
    </div>,
    document.body,
  );
}
