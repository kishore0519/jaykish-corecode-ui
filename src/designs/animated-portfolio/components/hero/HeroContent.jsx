import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import scrollToSection from '../../utils/scrollToSection.js';
import ResumeDownloadButton from '../../../../components/portfolio/ResumeDownloadButton.jsx';
import HeroSocialLinks from './HeroSocialLinks.jsx';
import { usePortfolioData } from '../../../../context/PortfolioContext.jsx';
import PortfolioState from '../../../../components/portfolio/PortfolioState.jsx';

export default function HeroContent() {
  const { profile } = usePortfolioData();
  const data = profile.data;

  return (
    <div className="ap-hero-copy">
      <motion.div
        className="ap-eyebrow"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <span className="ap-status-dot" /> PORTFOLIO PROFILE
      </motion.div>
      <PortfolioState loading={profile.loading} error={profile.error}>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
        >
          Hi, I&apos;m <span className="ap-gradient-name">{data?.name}</span>
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
        >
          {data?.role}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          {data?.summary}
        </motion.p>
        <motion.div
          className="ap-hero-actions"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
        >
          <button
            className="ap-primary-button"
            type="button"
            onClick={() => scrollToSection('projects')}
          >
            View work <ArrowRight size={15} />
          </button>
          <ResumeDownloadButton buttonClassName="ap-resume-button" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <HeroSocialLinks profile={data} />
        </motion.div>
      </PortfolioState>
    </div>
  );
}
