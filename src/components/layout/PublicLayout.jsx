import { PortfolioProvider } from '../../context/PortfolioContext.jsx';
import NotFound from '../../pages/NotFound.jsx';
import { PUBLIC_ROUTES } from '../../config/publicRoutes.js';
import AnimatedPortfolioExperience from '../../designs/animated-portfolio/components/AnimatedPortfolioExperience.jsx';
import { useLocation } from 'react-router-dom';

export default function PublicLayout() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const isKnownRoute = PUBLIC_ROUTES.some((route) => route.path === normalizedPath);

  if (!isKnownRoute) {
    return <NotFound />;
  }

  return (
    <PortfolioProvider>
      <AnimatedPortfolioExperience />
    </PortfolioProvider>
  );
}
