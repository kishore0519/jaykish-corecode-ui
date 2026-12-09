import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import scrollToSection from '../../utils/scrollToSection.js';
import { getPublicNavigation } from '../../../../config/publicRoutes.js';

function AnimatedHeader({ theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { primary, actions } = getPublicNavigation();
  const contactRoute = actions[0];
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function closeOnEscape(event) {
      if (event.key === 'Escape') setMenuOpen(false);
    }

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  function handleNavigation(sectionId) {
    const route = [...primary, ...actions].find((item) => item.sectionId === sectionId);
    if (!route) return;

    if (location.pathname !== route.path) {
      navigate(route.path);
    }

    window.requestAnimationFrame(() => scrollToSection(sectionId));
    setMenuOpen(false);
  }

  return (
    <header className="ap-header">
      <a
        className="ap-brand"
        href="/"
        onClick={(event) => {
          event.preventDefault();
          handleNavigation('home');
        }}
        aria-label="JAYKISH CORECODE home"
      >
        <span className="ap-brand-mark">JK</span>
        <span className="ap-brand-copy">
          <strong>JAYKISH</strong>
          <small>PORTFOLIO</small>
        </span>
      </a>

      <button
        className="ap-menu-toggle"
        type="button"
        onClick={() => setMenuOpen((value) => !value)}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="portfolio-navigation"
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <nav
        id="portfolio-navigation"
        className={`ap-nav ${menuOpen ? 'ap-nav--open' : ''}`}
        aria-label="Portfolio navigation"
      >
        {primary.map((item) => (
          <span className="ap-nav-item" key={item.id}>
            <button type="button" onClick={() => handleNavigation(item.sectionId)}>
              {item.label}
            </button>
          </span>
        ))}

        {contactRoute && (
          <button
            className="ap-nav-contact"
            type="button"
            onClick={() => handleNavigation(contactRoute.sectionId)}
          >
            {contactRoute.label === 'Contact' ? "Let's talk" : contactRoute.label}
            <ArrowUpRight size={14} />
          </button>
        )}
      </nav>

      <div className="ap-header-actions">
        <button
          className="ap-theme-toggle"
          type="button"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>
      </div>
    </header>
  );
}

export default AnimatedHeader;
