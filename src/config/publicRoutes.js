// Route paths and navigation labels are presentation configuration.
// Portfolio content is fetched separately from the Spring Boot API.
export const PUBLIC_ROUTES = [
  {
    id: 'home',
    path: '/',
    label: 'Home',
    sectionId: 'home',
    enabled: true,
    showInNavigation: true,
    order: 1,
  },
  {
    id: 'about',
    path: '/about',
    label: 'About',
    sectionId: 'about',
    enabled: true,
    showInNavigation: true,
    order: 2,
  },
  {
    id: 'education',
    path: '/education',
    label: 'Learning Journey',
    sectionId: 'education',
    enabled: true,
    showInNavigation: true,
    order: 5,
  },
  {
    id: 'career',
    path: '/career',
    label: 'Experience',
    sectionId: 'career',
    enabled: true,
    showInNavigation: false,
    order: 3,
  },
  {
    id: 'projects',
    path: '/projects',
    label: 'Projects & Case Studies',
    sectionId: 'projects',
    enabled: true,
    showInNavigation: true,
    order: 4,
  },
  {
    id: 'contact',
    path: '/contact',
    label: 'Contact',
    sectionId: 'contact',
    enabled: true,
    showInNavigation: false,
    order: 7,
  },
  {
    id: 'experience',
    path: '/experience',
    label: 'Experience',
    sectionId: 'career',
    enabled: true,
    showInNavigation: false,
    order: 7,
  },
  {
    id: 'skills',
    path: '/skills',
    label: 'Technologies I Work With',
    sectionId: 'skills',
    enabled: true,
    showInNavigation: true,
    order: 6,
  },
];

export const NAVIGATION_CONFIG = {
  primary: ['home', 'about', 'projects', 'education', 'skills'],
  actions: ['contact'],
};

export function getPublicNavigation() {
  const routes = PUBLIC_ROUTES.filter((route) => route.enabled).sort(
    (left, right) => left.order - right.order,
  );
  const byId = new Map(routes.map((route) => [route.id, route]));

  return {
    primary: NAVIGATION_CONFIG.primary.map((id) => byId.get(id)).filter(Boolean),
    actions: NAVIGATION_CONFIG.actions.map((id) => byId.get(id)).filter(Boolean),
  };
}
