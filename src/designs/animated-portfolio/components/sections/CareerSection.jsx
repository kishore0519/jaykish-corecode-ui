import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react';
import CareerDetailsModal from '../../../../components/projects/CareerDetailsModal.jsx';
import { usePortfolioData } from '../../../../context/PortfolioContext.jsx';
import PortfolioState from '../../../../components/portfolio/PortfolioState.jsx';
import SectionTitle from '../shared/SectionTitle.jsx';

export default function CareerSection({ theme }) {
  const { experiences } = usePortfolioData();
  const [selectedExperience, setSelectedExperience] = useState(null);

  return (
    <section className="ap-section ap-career" id="career">
      <SectionTitle
        eyebrow="WHERE I'VE WORKED"
        title="Career Journey"
        detail="A closer look at my professional experience and engineering contributions."
      />
      <PortfolioState
        loading={experiences.loading}
        error={experiences.error}
        empty={!experiences.loading && !experiences.error && experiences.data.length === 0}
      >
        <div className="ap-timeline">
          {experiences.data.map((item, index) => {
            const companyLine = [item.company, item.clientName || item.client].filter(Boolean).join(' · ');
            const responsibilities = (item.responsibilities || item.highlights || []).slice(0, 3);
            const technologies = (item.technologies || item.stack || []).slice(0, 6);

            return (
              <motion.article
                className="ap-timeline-item"
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.07 }}
              >
                <div className="ap-timeline-marker" aria-hidden="true">
                  <BriefcaseBusiness size={16} />
                </div>
                <article
                  className="ap-career-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedExperience(item)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedExperience(item);
                    }
                  }}
                  aria-label={`Explore ${item.role} at ${item.company}`}
                >
                  <div className="ap-career-card-header">
                    <div className="ap-career-meta">
                      <span>{item.period}</span>
                      {item.current && <b>CURRENT</b>}
                    </div>
                    <h3>{item.role}</h3>
                    <h4>{companyLine}</h4>
                    <span className="ap-career-secondary">
                      {[item.location, item.employmentType].filter(Boolean).join(' · ')}
                    </span>
                  </div>
                  {item.summary && <p>{item.summary}</p>}
                  {responsibilities.length > 0 && (
                    <ul className="ap-career-responsibilities">
                      {responsibilities.map((entry, responsibilityIndex) => (
                        <li key={`${item.id}-responsibility-${responsibilityIndex}`}>{entry}</li>
                      ))}
                    </ul>
                  )}
                  {technologies.length > 0 && (
                    <div className="ap-tag-list" aria-label="Technologies">
                      {technologies.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  )}
                  <span className="ap-career-open">
                    <span>Explore Experience</span>
                    <ArrowUpRight size={15} />
                  </span>
                </article>
              </motion.article>
            );
          })}
        </div>
      </PortfolioState>
      <CareerDetailsModal
        experience={selectedExperience}
        theme={theme}
        onClose={() => setSelectedExperience(null)}
      />
    </section>
  );
}
