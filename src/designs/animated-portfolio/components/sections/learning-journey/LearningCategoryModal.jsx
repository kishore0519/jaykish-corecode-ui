import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import LearningCategoryDetails from './LearningCategoryDetails.jsx';
import './learning-category-modal.css';

export default function LearningCategoryModal({
  category,
  detail,
  theme = 'dark',
  onClose,
  onRetry,
}) {
  const dialogRef = useRef(null);
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!category) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector('button')?.focus();

    function handleKeys(event) {
      if (event.key === 'Escape') {
        closeRef.current?.();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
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
  }, [category]);

  return createPortal(
    <div
      className="ap-learning-modal-portal"
      data-theme={theme}
      data-open={Boolean(category)}
    >
      <AnimatePresence>
        {category && (
          <motion.div
            className="ap-learning-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            <motion.section
              ref={dialogRef}
              className="ap-learning-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="ap-learning-modal-title"
              initial={{ opacity: 0, y: 24, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.985 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <header className="ap-learning-modal__header">
                <div>
                  <span>LEARNING AREA</span>
                  <h2 id="ap-learning-modal-title">{category.title}</h2>
                  {category.subtitle && <p>{category.subtitle}</p>}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close learning details"
                >
                  <X size={19} />
                </button>
              </header>

              <div className="ap-learning-modal__body">
                {detail.loading && (
                  <div className="ap-learning-modal__state" role="status">
                    <span className="ap-learning-modal__spinner" />
                    <p>Loading {category.title} details…</p>
                  </div>
                )}
                {detail.error && (
                  <div className="ap-learning-modal__state" role="alert">
                    <p>{detail.error}</p>
                    <button type="button" onClick={onRetry}>
                      Try again
                    </button>
                  </div>
                )}
                {detail.data && <LearningCategoryDetails category={detail.data} />}
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body,
  );
}
