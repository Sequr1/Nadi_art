import { HashRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import LenisProvider from './components/LenisProvider';
import HomePage from './pages/HomePage';
import WorksPage from './pages/WorksPage';
import ArtworkPage from './pages/ArtworkPage';
import AboutPage from './pages/AboutPage';
import JournalPage from './pages/JournalPage';
import ContactPage from './pages/ContactPage';
import PracticesPage from './pages/PracticesPage';
import PracticePage from './pages/PracticePage';

export function App() {
  return (
    <HashRouter>
      <LenisProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/works" element={<WorksPage />} />
          <Route path="/works/:slug" element={<ArtworkPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/practices" element={<PracticesPage />} />
          <Route path="/practices/:slug" element={<PracticePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </LenisProvider>
    </HashRouter>
  );
}
