import { ArrowUpRight, BookOpen, Compass, Layers3 } from 'lucide-react';

const SECTION_LABELS = {
  KNOWLEDGE: 'Core knowledge',
  ENGINEERING_CONCEPTS: 'Engineering concepts',
  PRACTICAL_APPLICATION: 'Practice & application',
  KEY_TAKEAWAYS: 'Key takeaways',
  CURRENTLY_EXPLORING: 'Currently exploring',
};

function sortByDisplayOrder(items) {
  if (!Array.isArray(items)) return [];
  return [...items].sort(
    (left, right) => (left.displayOrder ?? 0) - (right.displayOrder ?? 0),
  );
}

export default function LearningCategoryDetails({ category }) {
  const techStack = sortByDisplayOrder(category.techStack);
  const sections = sortByDisplayOrder(category.sections);

  return (
    <article
      className="ap-learning-detail"
      id="learning-category-details"
      aria-labelledby="learning-detail-title"
    >
      <div className="ap-learning-detail__heading">
        <div>
          <span className="ap-card-kicker">LEARNING AREA</span>
          <h3 id="learning-detail-title">{category.title}</h3>
          {category.description && <p>{category.description}</p>}
        </div>
        <span className="ap-learning-detail__mark" aria-hidden="true">
          <Layers3 size={22} />
        </span>
      </div>

      {techStack.length > 0 && (
        <section
          className="ap-learning-detail__stack"
          aria-labelledby="learning-stack-title"
        >
          <h4 id="learning-stack-title">
            <BookOpen size={15} /> Technologies & concepts
          </h4>
          <div className="ap-learning-tags">
            {techStack.map((technology) => (
              <span key={technology.id ?? technology.name}>
                {technology.name}
                {technology.category && (
                  <small>{technology.category.replace(/_/g, ' ').toLowerCase()}</small>
                )}
              </span>
            ))}
          </div>
        </section>
      )}

      {sections.length > 0 && (
        <div className="ap-learning-sections">
          {sections.map((section) => (
            <section className="ap-learning-topic" key={section.id ?? section.title}>
              <div className="ap-learning-topic__heading">
                <span>{SECTION_LABELS[section.type] || 'Learning focus'}</span>
                <h4>{section.title}</h4>
                {section.description && <p>{section.description}</p>}
              </div>
              {sortByDisplayOrder(section.content).length > 0 && (
                <ul>
                  {sortByDisplayOrder(section.content).map((item) => (
                    <li key={item.id ?? item.title}>
                      <span className="ap-learning-topic__bullet" aria-hidden="true">
                        <ArrowUpRight size={13} />
                      </span>
                      <span>
                        <strong>{item.title}</strong>
                        {item.description && <small>{item.description}</small>}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      )}

      {techStack.length === 0 && sections.length === 0 && (
        <p className="ap-learning-empty">
          <Compass size={16} /> More details will be added to this learning area.
        </p>
      )}
    </article>
  );
}
