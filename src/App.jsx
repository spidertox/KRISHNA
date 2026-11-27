import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection.jsx';
import { AmbientGrid } from './components/AmbientGrid.jsx';
import { ConnectSection } from './components/ConnectSection.jsx';
import { Footer } from './components/Footer.jsx';
import { HeroSection } from './components/HeroSection.jsx';
import { IdentitySection } from './components/IdentitySection.jsx';
import { Navbar } from './components/Navbar.jsx';
import { ProjectsSection } from './components/ProjectsSection.jsx';
import { StackSection } from './components/StackSection.jsx';
import { TerminalModal } from './components/TerminalModal.jsx';
import { getPortfolioCopy, normalizeLang } from './data/portfolio.js';

function getInitialLang() {
  try {
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    if (urlLang === 'en' || urlLang === 'hi') return urlLang;
    const saved = window.localStorage.getItem('vansh-portfolio-lang');
    return normalizeLang(saved);
  } catch {
    return 'en';
  }
}

export function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [viewMode, setViewMode] = useState('interactive');
  const [terminalOpen, setTerminalOpen] = useState(false);

  const copy = getPortfolioCopy(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = copy.pageTitle;
    try {
      window.localStorage.setItem('vansh-portfolio-lang', lang);
    } catch {
      // Ignore storage access failures in strict privacy environments.
    }
  }, [lang, copy.pageTitle]);

  useEffect(() => {
    const onGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas text-ink">
        <AmbientGrid />

        <Navbar
          lang={lang}
          copy={copy}
          viewMode={viewMode}
          onToggleLang={() => setLang((prev) => (prev === 'en' ? 'hi' : 'en'))}
          onToggleMode={() =>
            setViewMode((prev) => (prev === 'interactive' ? 'svg' : 'interactive'))
          }
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <main className="relative z-10 mx-auto max-w-6xl px-4 pb-8 sm:px-6">
          <HeroSection
            lang={lang}
            copy={copy}
            viewMode={viewMode}
            onOpenTerminal={() => setTerminalOpen(true)}
          />
          <AboutSection lang={lang} copy={copy} viewMode={viewMode} />
          <StackSection lang={lang} copy={copy} viewMode={viewMode} />
          <ProjectsSection lang={lang} copy={copy} />
          <IdentitySection lang={lang} copy={copy} viewMode={viewMode} />
          <ConnectSection lang={lang} copy={copy} viewMode={viewMode} />
        </main>

        <Footer copy={copy} />

        <TerminalModal
          open={terminalOpen}
          lang={lang}
          copy={copy}
          onClose={() => setTerminalOpen(false)}
          onSetLang={(nextLang) => setLang(normalizeLang(nextLang))}
          onSetMode={setViewMode}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
