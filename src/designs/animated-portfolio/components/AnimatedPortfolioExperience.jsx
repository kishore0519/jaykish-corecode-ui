import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useApp } from '../../../context/AppContext.jsx';
import { PUBLIC_ROUTES } from '../../../config/publicRoutes.js';
import ChatWidget from '../../../components/chat/ChatWidget.jsx';
import AnimatedHeader from './layout/AnimatedHeader.jsx';
import HeroSection from './sections/HeroSection.jsx';
import TechnologyTicker from './sections/TechnologyTicker.jsx';
import AboutSection from './sections/AboutSection.jsx';
import EducationSection from './sections/EducationSection.jsx';
import CareerSection from './sections/CareerSection.jsx';
import ProjectsSection from './sections/ProjectsSection.jsx';
import SkillsSection from './sections/SkillsSection.jsx';
import ContactSection from './sections/ContactSection.jsx';
import '../styles/animated-portfolio.css';

export default function AnimatedPortfolioExperience() {
  const { theme, setTheme } = useApp();
  const location = useLocation();

  useEffect(() => {
    const sectionId = PUBLIC_ROUTES.find(
      (route) => route.path === location.pathname,
    )?.sectionId;
    if (!sectionId) return undefined;

    const frameId = window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className={`animated-portfolio ${theme === 'dark' ? 'ap-dark' : 'ap-light'}`}>
        <AnimatedHeader theme={theme} setTheme={setTheme} />

        <main>
          <HeroSection />
          <TechnologyTicker />
          <AboutSection />
          <CareerSection theme={theme} />
          <ProjectsSection theme={theme} />
          <EducationSection />
          <SkillsSection />
        </main>

        <ContactSection />
        <ChatWidget />
      </div>
    </MotionConfig>
  );
}
