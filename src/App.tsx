import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CompetitionsSection from './components/Competitionssection';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isThemeInitialized, setIsThemeInitialized] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode');
    setIsDarkMode(
      savedMode !== null
        ? savedMode === 'true'
        : window.matchMedia('(prefers-color-scheme: dark)').matches,
    );
    setIsThemeInitialized(true);
  }, []);

  useEffect(() => {
    if (!isThemeInitialized) return;

    localStorage.setItem('darkMode', isDarkMode.toString());
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode, isThemeInitialized]);

  useEffect(() => {
    if (!window.location.hash) return;

    const targetId = decodeURIComponent(window.location.hash.slice(1));
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView();
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className={isDarkMode ? 'site-shell dark' : 'site-shell'}>
      <a className="skip-link" href="#main-content">Aller au contenu</a>
      <Navbar
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode((current) => !current)}
      />
      <main id="main-content">
        <HeroSection isDarkMode={isDarkMode} />
        <AboutSection isDarkMode={isDarkMode} />
        <ProjectsSection isDarkMode={isDarkMode} />
        <CompetitionsSection isDarkMode={isDarkMode} />
        <SkillsSection isDarkMode={isDarkMode} />
        <ContactSection isDarkMode={isDarkMode} />
      </main>
      <Footer isDarkMode={isDarkMode} />
    </div>
  );
}

export default App;
