import { usePortfolioData } from '../../../../context/PortfolioContext.jsx';
import PortfolioState from '../../../../components/portfolio/PortfolioState.jsx';
import SectionTitle from '../shared/SectionTitle.jsx';

export default function AboutSection() {
  const { profile, experiences, skills } = usePortfolioData();
  const highlights = [
    [profile.data?.yearsOfExperience || '—', 'Years of experience'],
    [experiences.loading ? '—' : (experiences.data?.length ?? 0), 'Career experiences'],
    [
      skills.loading
        ? '—'
        : (skills.data?.reduce((total, group) => total + group.items.length, 0) ?? 0),
      'Skills in toolkit',
    ],
  ];

  return (
    <section className="ap-section ap-about" id="about">
      <SectionTitle
        eyebrow="A LITTLE INTRODUCTION"
        title="What I Do"
        detail="A professional introduction from the portfolio profile."
      />
      <PortfolioState loading={profile.loading} error={profile.error}>
        <div className="ap-about-layout">
          <div className="ap-about-copy">
            <p className="ap-about-lead">{profile.data?.summary}</p>
            {profile.data?.location && <p>{profile.data.location}</p>}
          </div>
          <div className="ap-highlight-grid">
            {highlights.map(([value, label]) => (
              <div className="ap-highlight-card" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </PortfolioState>
    </section>
  );
}
