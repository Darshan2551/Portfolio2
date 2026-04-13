import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import { profile, sectionLinks } from './data/portfolio';
import { useTheme } from './hooks/useTheme';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { JourneyPage } from './pages/JourneyPage';
import { ProjectsPage } from './pages/ProjectsPage';

function App() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [showLoader, setShowLoader] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setShowLoader(false);
    }, 1350);

    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = scrollHeight > 0 ? (currentScroll / scrollHeight) * 100 : 0;

      setScrolled(currentScroll > 24);
      setScrollProgress(nextProgress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.title = `${profile.name} | ${profile.shortRole}`;
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--text-primary)]">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(90deg,transparent_0%,color-mix(in_oklab,var(--accent)_10%,transparent)_50%,transparent_100%)] opacity-20" />
      <div className="ambient-grid pointer-events-none fixed inset-0 bg-[size:100%_80px] opacity-40" />

      <div
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-[linear-gradient(90deg,var(--accent),var(--accent-2),var(--accent-3))]"
        style={{ width: `${scrollProgress}%` }}
      />

      <AnimatePresence>{showLoader ? <LoadingScreen /> : null}</AnimatePresence>
      <ScrollToTop />

      <Navbar
        links={sectionLinks}
        activePath={location.pathname}
        theme={theme}
        scrolled={scrolled}
        onToggleTheme={toggleTheme}
      />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.38, ease: 'easeOut' }}
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/journey" element={<JourneyPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </motion.main>
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default App;
