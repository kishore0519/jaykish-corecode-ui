import { ArrowUpRight, Mail } from 'lucide-react';
import { usePortfolioData } from '../../../../context/PortfolioContext.jsx';
import PortfolioContactForm from '../../../../components/portfolio/PortfolioContactForm.jsx';
import scrollToSection from '../../utils/scrollToSection.js';
import './contact.css';

export default function ContactSection() {
  const { profile } = usePortfolioData();

  return (
    <footer className="ap-footer" id="contact">
      <div className="ap-footer-main">
        <div className="ap-footer-intro">
          <span className="ap-footer-eyebrow">HAVE A PROJECT IN MIND?</span>
          <h2>
            Let&apos;s build something
            <br />
            <em>meaningful.</em>
          </h2>
          <p>Have an opportunity, an idea, or just want to connect? Send a message.</p>
          {profile.data?.email && (
            <a className="ap-contact-email" href={`mailto:${profile.data.email}`}>
              <Mail size={16} /> {profile.data.email} <ArrowUpRight size={15} />
            </a>
          )}
        </div>
        <PortfolioContactForm className="ap-contact-form" />
      </div>
      <div className="ap-footer-bottom">
        <span>© {new Date().getFullYear()} JAYKISH CORECODE</span>
        <span>Designed & built with care.</span>
        <button type="button" onClick={() => scrollToSection('home')}>
          BACK TO TOP ↑
        </button>
      </div>
    </footer>
  );
}
