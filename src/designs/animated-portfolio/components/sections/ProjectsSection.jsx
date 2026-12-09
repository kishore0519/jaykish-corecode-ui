import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ProjectModal from '../../../../components/projects/ProjectModal.jsx';
import { usePortfolioData } from '../../../../context/PortfolioContext.jsx';
import PortfolioState from '../../../../components/portfolio/PortfolioState.jsx';
import SectionTitle from '../shared/SectionTitle.jsx';

export default function ProjectsSection({ theme }) {
  const { projects, loadMoreProjects } = usePortfolioData();
  const [selectedProject, setSelectedProject] = useState(null);
  const portfolioProjects = projects.data?.content || [];

  return (
    <section className="ap-section ap-projects" id="projects">
      <SectionTitle
        eyebrow="SELECTED WORK"
        title="Projects & Case Studies"
        detail="Selected engineering work, product domains and technical highlights."
      />
      <PortfolioState
        loading={projects.loading && !portfolioProjects.length}
        error={projects.error && !portfolioProjects.length ? projects.error : ''}
        empty={!projects.loading && !projects.error && !portfolioProjects.length}
      >
        <div className="ap-project-grid">
          {portfolioProjects.map((project, index) => (
            <motion.article
              className={`ap-project-card ap-project-card--${index % 3}`}
              key={project.id}
              role="button"
              tabIndex={0}
              aria-label={`Open ${project.title} project insights`}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelectedProject(project);
                }
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.07 }}
            >
              <div className="ap-project-card-meta">
                <span className="ap-project-type">{project.category || 'PROJECT'}</span>
                {project.featured && <span className="ap-project-featured">FEATURED</span>}
              </div>
              <h3>{project.title}</h3>
              {project.domain && <span className="ap-project-domain">{project.domain}</span>}
              <p>{project.shortDescription || project.description}</p>
              <div className="ap-tag-list">
                {(project.stack || []).slice(0, 5).map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <div className="ap-project-bottom">
                <span>PROJECT INSIGHTS</span>
                <ArrowUpRight size={18} />
              </div>
            </motion.article>
          ))}
        </div>
        {!projects.data?.last && (
          <button
            className="ap-primary-button"
            type="button"
            onClick={loadMoreProjects}
            disabled={projects.loading}
          >
            {projects.loading ? 'Loading…' : 'Load more projects'}
          </button>
        )}
        {projects.error && portfolioProjects.length > 0 && (
          <p className="portfolio-state portfolio-state--error" role="alert">{projects.error}</p>
        )}
      </PortfolioState>
      <ProjectModal
        project={selectedProject}
        theme={theme}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
