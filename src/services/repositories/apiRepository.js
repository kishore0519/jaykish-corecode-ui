import { api } from '../api.js';

const PORTFOLIO_API = '/api/portfolio';

export const apiRepository = {
  getProfile: () => api.get(`${PORTFOLIO_API}/profile`),
  getSkills: () => api.get(`${PORTFOLIO_API}/skills`),
  getLearningJourney: () => api.get(`${PORTFOLIO_API}/learning-journey`),
  getLearningCategoryDetails: (id) =>
    api.get(`${PORTFOLIO_API}/learning-journey/${encodeURIComponent(id)}`),
  getExperiences: () => api.get(`${PORTFOLIO_API}/experience`),
  getExperience: (id) =>
    api.get(`${PORTFOLIO_API}/experience/${encodeURIComponent(id)}`),
  getProjects: (page = 0, size = 10) =>
    api.get(`${PORTFOLIO_API}/projects?page=${page}&size=${size}`),
  getProject: (id) => api.get(`${PORTFOLIO_API}/projects/${encodeURIComponent(id)}`),
  getResume: () => api.get(`${PORTFOLIO_API}/resume`),
  downloadResume: () => api.download(`${PORTFOLIO_API}/resume/download`),
  sendContact: (contact) => api.post(`${PORTFOLIO_API}/contact`, contact),
};
