import { BookOpen, Cloud, Code2, Database, Layers3, Network, Server } from 'lucide-react';

const CATEGORY_ICONS = {
  code: Code2,
  server: Server,
  network: Network,
  database: Database,
  cloud: Cloud,
  layers: Layers3,
};

const STATUS_LABELS = {
  ESTABLISHED: 'Established',
  MIXED: 'Building & exploring',
  CURRENTLY_EXPLORING: 'Exploring',
};

export default function LearningCategoryCard({ category, onSelect }) {
  const Icon = CATEGORY_ICONS[category.icon] || BookOpen;

  return (
    <button
      className="ap-learning-category"
      type="button"
      onClick={() => onSelect(category)}
      aria-label={`View ${category.title} learning details`}
    >
      <span className="ap-learning-category__icon" aria-hidden="true">
        <Icon size={19} />
      </span>
      <span className="ap-learning-category__body">
        <span className="ap-learning-category__meta">
          <span>
            {category.displayOrder != null
              ? String(category.displayOrder).padStart(2, '0')
              : '•'}
          </span>
          <span className="ap-learning-status">
            {STATUS_LABELS[category.learningStatus] || 'Learning'}
          </span>
        </span>
        <strong>{category.title}</strong>
        {category.subtitle && (
          <span className="ap-learning-category__subtitle">{category.subtitle}</span>
        )}
        {category.summary && (
          <span className="ap-learning-category__summary">{category.summary}</span>
        )}
      </span>
      <span className="ap-learning-category__arrow" aria-hidden="true">
        ↗
      </span>
    </button>
  );
}
