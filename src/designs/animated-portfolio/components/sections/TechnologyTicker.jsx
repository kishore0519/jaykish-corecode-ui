import { usePortfolioData } from '../../../../context/PortfolioContext.jsx';
import PortfolioState from '../../../../components/portfolio/PortfolioState.jsx';

export default function TechnologyTicker() {
  const { skills } = usePortfolioData();
  const technologies = skills.data.flatMap((group) => group.items);

  return (
    <div className="ap-ticker" aria-label="Technologies">
      <PortfolioState
        loading={skills.loading}
        error={skills.error}
        empty={!skills.loading && !skills.error && technologies.length === 0}
      >
        <div className="ap-ticker-track">
          {[...technologies, ...technologies].map((technology, index) => (
            <span key={`${technology}-${index}`}>
              <i />
              {technology}
            </span>
          ))}
        </div>
      </PortfolioState>
    </div>
  );
}
