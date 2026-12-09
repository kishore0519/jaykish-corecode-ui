import { usePortfolioData } from '../../../../context/PortfolioContext.jsx';
import PortfolioState from '../../../../components/portfolio/PortfolioState.jsx';
import SectionTitle from '../shared/SectionTitle.jsx';

export default function SkillsSection() {
  const { skills } = usePortfolioData();

  return (
    <section className="ap-section ap-skills" id="skills">
      <SectionTitle
        eyebrow="MY TOOLKIT"
        title="Technologies I Work With"
        detail="Skills returned by the portfolio API."
      />
      <PortfolioState
        loading={skills.loading}
        error={skills.error}
        empty={!skills.loading && !skills.error && skills.data.length === 0}
      >
        <div className="ap-skills-grid">
          {skills.data.map((group) => (
            <div className="ap-skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="ap-tag-list">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </PortfolioState>
    </section>
  );
}
