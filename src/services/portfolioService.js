import { apiRepository } from './repositories/apiRepository.js';

function formatDate(value) {
  if (!value) return '';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(date);
}

export function normalizeProfile(profile) {
  const fullName = profile?.fullName || '';
  const social = [
    profile?.githubUrl && { label: 'GitHub', url: profile.githubUrl },
    profile?.linkedInUrl && { label: 'LinkedIn', url: profile.linkedInUrl },
  ].filter(Boolean);

  return {
    ...profile,
    name: fullName,
    firstName: fullName.trim().split(/\s+/)[0] || '',
    shortName: fullName.trim().split(/\s+/)[0] || '',
    role: profile?.headline || '',
    avatar: profile?.profileImageUrl || '',
    social,
  };
}

export function normalizeSkills(skills = []) {
  const groups = new Map();
  [...skills]
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
    .forEach((skill) => {
      const category = skill.category || 'Other';
      if (!groups.has(category)) groups.set(category, []);
      groups.get(category).push(skill);
    });

  return [...groups.entries()].map(([title, items]) => ({
    title,
    description: title,
    items: items.map((item) => item.name),
    skills: items.map((item) => [item.name, item.proficiency || '']),
  }));
}

export function normalizeExperienceItem(item = {}) {
  const start = formatDate(item.startDate);
  const end = item.current ? 'Present' : formatDate(item.endDate);

  return {
    ...item,
    period: [start, end].filter(Boolean).join(' — '),
    highlights: item.responsibilities || [],
    stack: item.technologies || [],
    client: item.clientName || '',
    contributions: item.technicalContributions || [],
    achievements: item.achievements || [],
    overview: item.overview || item.summary || '',
  };
}

export function normalizeExperience(experiences = []) {
  return Array.isArray(experiences) ? experiences.map(normalizeExperienceItem) : [];
}

export function normalizeProject(project) {
  return {
    ...project,
    type: project.category || 'Project',
    genre: project.category || 'Project',
    description: project.shortDescription || project.description || '',
    logline: project.shortDescription || project.description || '',
    solution: project.description || project.shortDescription || '',
    stack: project.technologies || [],
    highlights: project.highlights || [],
    overview: project.description || project.shortDescription || '',
    links: {
      github: project.githubUrl || '',
      demo: project.liveUrl || '',
    },
  };
}

export const portfolioService = {
  async getProfile() {
    return normalizeProfile(await apiRepository.getProfile());
  },
  async getSkills() {
    return normalizeSkills(await apiRepository.getSkills());
  },
  getLearningJourney: () => apiRepository.getLearningJourney(),
  getLearningCategoryDetails: (id) => apiRepository.getLearningCategoryDetails(id),
  async getExperiences() {
    return normalizeExperience(await apiRepository.getExperiences());
  },
  async getExperience(id) {
    return normalizeExperienceItem(await apiRepository.getExperience(id));
  },
  async getProjects(page = 0, size = 10) {
    const result = await apiRepository.getProjects(page, size);
    return { ...result, content: (result?.content || []).map(normalizeProject) };
  },
  async getProject(id) {
    return normalizeProject(await apiRepository.getProject(id));
  },
  getResume: () => apiRepository.getResume(),
  downloadResume: () => apiRepository.downloadResume(),
  sendContact: (contact) => apiRepository.sendContact(contact),
};
