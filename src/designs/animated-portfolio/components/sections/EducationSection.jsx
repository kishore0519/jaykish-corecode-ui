import { useRef, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { usePortfolioData } from '../../../../context/PortfolioContext.jsx';
import { useApp } from '../../../../context/AppContext.jsx';
import PortfolioState from '../../../../components/portfolio/PortfolioState.jsx';
import SectionTitle from '../shared/SectionTitle.jsx';
import LearningCategoryCard from './learning-journey/LearningCategoryCard.jsx';
import LearningCategoryModal from './learning-journey/LearningCategoryModal.jsx';
import './learning-journey/learning-journey.css';

export default function EducationSection() {
  const { theme } = useApp();
  const { learningJourney, getLearningCategoryDetails, reloadLearningJourney } =
    usePortfolioData();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [detail, setDetail] = useState({ data: null, loading: false, error: '' });
  const detailCache = useRef(new Map());
  const activeRequest = useRef(0);

  async function openCategory(category) {
    const requestId = ++activeRequest.current;
    setSelectedCategory(category);
    const cached = detailCache.current.get(category.id);
    if (cached) {
      setDetail({ data: cached, loading: false, error: '' });
      return;
    }

    setDetail({ data: null, loading: true, error: '' });
    try {
      const result = await getLearningCategoryDetails(category.id);
      detailCache.current.set(category.id, result);
      if (requestId === activeRequest.current) {
        setDetail({ data: result, loading: false, error: '' });
      }
    } catch (error) {
      if (requestId === activeRequest.current) {
        setDetail({
          data: null,
          loading: false,
          error: error.message || 'Unable to load this learning area.',
        });
      }
    }
  }

  function closeCategory() {
    activeRequest.current += 1;
    setSelectedCategory(null);
    setDetail({ data: null, loading: false, error: '' });
  }

  function retrySelectedCategory() {
    if (!selectedCategory) return;
    detailCache.current.delete(selectedCategory.id);
    openCategory(selectedCategory);
  }

  const categories = Array.isArray(learningJourney.data?.categories)
    ? learningJourney.data.categories
    : [];
  const education = learningJourney.data?.education;

  return (
    <section className="ap-section ap-education" id="education">
      <SectionTitle
        eyebrow="CONTINUOUS GROWTH"
        title="Learning Journey"
        detail="The foundations, engineering practices, and technologies I continue to build on."
      />

      <PortfolioState
        loading={learningJourney.loading}
        error={learningJourney.error}
        onRetry={reloadLearningJourney}
        empty={
          !learningJourney.loading && !learningJourney.error && categories.length === 0
        }
      >
        {education && (
          <div className="ap-education-record">
            <span className="ap-education-record__icon" aria-hidden="true">
              <GraduationCap size={20} />
            </span>
            <span>
              <small>EDUCATION</small>
              <strong>{education.degree}</strong>
              <span>
                {education.institution}
                {education.year ? ` · ${education.year}` : ''}
              </span>
            </span>
          </div>
        )}

        <div className="ap-learning-grid" aria-label="Learning categories">
          {categories.map((category) => (
            <LearningCategoryCard
              key={category.id}
              category={category}
              onSelect={openCategory}
            />
          ))}
        </div>
      </PortfolioState>

      <LearningCategoryModal
        category={selectedCategory}
        detail={detail}
        theme={theme}
        onClose={closeCategory}
        onRetry={retrySelectedCategory}
      />
    </section>
  );
}
