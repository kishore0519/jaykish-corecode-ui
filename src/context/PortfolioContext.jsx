import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { portfolioService } from '../services/portfolioService.js';

const PortfolioContext = createContext(null);
const PAGE_SIZE = 10;

const initialResource = (data = null) => ({ data, loading: true, error: '' });

export function PortfolioProvider({ children }) {
  const [profile, setProfile] = useState(initialResource());
  const [skills, setSkills] = useState(initialResource([]));
  const [learningJourney, setLearningJourney] = useState(initialResource());
  const [experiences, setExperiences] = useState(initialResource([]));
  const [projects, setProjects] = useState(
    initialResource({ content: [], page: 0, totalPages: 0, last: true }),
  );
  const [resume, setResume] = useState(initialResource());
  const hasLoadedInitialData = useRef(false);

  const loadResource = useCallback(async (loader, setter) => {
    setter((current) => ({ ...current, loading: true, error: '' }));
    try {
      const data = await loader();
      setter({ data, loading: false, error: '' });
      return data;
    } catch (error) {
      setter((current) => ({
        ...current,
        loading: false,
        error: error.message || 'Unable to load data.',
      }));
      return null;
    }
  }, []);

  useEffect(() => {
    if (hasLoadedInitialData.current) return;
    hasLoadedInitialData.current = true;
    loadResource(() => portfolioService.getProfile(), setProfile);
    loadResource(() => portfolioService.getSkills(), setSkills);
    loadResource(() => portfolioService.getLearningJourney(), setLearningJourney);
    loadResource(() => portfolioService.getExperiences(), setExperiences);
    loadResource(() => portfolioService.getProjects(0, PAGE_SIZE), setProjects);
    loadResource(() => portfolioService.getResume(), setResume);
  }, [loadResource]);

  const loadMoreProjects = useCallback(async () => {
    if (projects.loading || projects.data?.last) return;
    const nextPage = (projects.data?.page ?? 0) + 1;
    setProjects((current) => ({ ...current, loading: true, error: '' }));
    try {
      const next = await portfolioService.getProjects(nextPage, PAGE_SIZE);
      setProjects((current) => ({
        data: { ...next, content: [...(current.data?.content || []), ...next.content] },
        loading: false,
        error: '',
      }));
    } catch (error) {
      setProjects((current) => ({
        ...current,
        loading: false,
        error: error.message || 'Unable to load more projects.',
      }));
    }
  }, [projects.data, projects.loading]);

  const reloadLearningJourney = useCallback(
    () => loadResource(() => portfolioService.getLearningJourney(), setLearningJourney),
    [loadResource],
  );
  const getLearningCategoryDetails = useCallback(
    (id) => portfolioService.getLearningCategoryDetails(id),
    [],
  );
  const getExperience = useCallback((id) => portfolioService.getExperience(id), []);
  const getProject = useCallback((id) => portfolioService.getProject(id), []);
  const sendContact = useCallback((contact) => portfolioService.sendContact(contact), []);
  const downloadResume = useCallback(async () => {
    const result = await portfolioService.downloadResume();
    const objectUrl = URL.createObjectURL(result.blob);
    const dispositionName = result.contentDisposition.match(
      /filename\*=UTF-8''([^;]+)|filename="?([^";]+)"?/i,
    );
    const rawFileName =
      dispositionName?.[1] ||
      dispositionName?.[2] ||
      resume.data?.fileName ||
      'resume.pdf';
    let fileName = rawFileName;
    try {
      fileName = decodeURIComponent(rawFileName);
    } catch {
      // Keep the original server-provided filename if it is not URL encoded.
    }
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }, [resume.data]);

  const value = useMemo(
    () => ({
      profile,
      skills,
      learningJourney,
      experiences,
      projects,
      resume,
      loadMoreProjects,
      reloadLearningJourney,
      getLearningCategoryDetails,
      getExperience,
      getProject,
      sendContact,
      downloadResume,
    }),
    [
      profile,
      skills,
      learningJourney,
      experiences,
      projects,
      resume,
      loadMoreProjects,
      reloadLearningJourney,
      getLearningCategoryDetails,
      getExperience,
      getProject,
      sendContact,
      downloadResume,
    ],
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolioData() {
  const context = useContext(PortfolioContext);
  if (!context)
    throw new Error('usePortfolioData must be used inside PortfolioProvider.');
  return context;
}
