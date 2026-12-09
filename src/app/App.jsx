import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import PublicLayout from '../components/layout/PublicLayout.jsx';

export default function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        <Route path="*" element={<PublicLayout />} />
      </Routes>
    </AnimatePresence>
  );
}
