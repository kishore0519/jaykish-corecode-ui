import { ArrowDown } from 'lucide-react';
import HeroContent from '../hero/HeroContent.jsx';
import InteractiveIdCard from '../hero/InteractiveIdCard.jsx';

function HeroSection() {
  return (
    <section className="ap-hero ap-section" id="home">
      <div className="ap-hero-dots" />
      <HeroContent />
      <div className="ap-hero-visual">
        <InteractiveIdCard />
      </div>
      <div className="ap-scroll-cue">
        <span /> SCROLL TO EXPLORE <ArrowDown size={12} />
      </div>
    </section>
  );
}

export default HeroSection;
