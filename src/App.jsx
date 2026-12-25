import React, { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import ModuleView from './components/ModuleView';
import SpectrumQuizView from './components/SpectrumQuizView';
import ChatWidget from './components/ChatWidget';
import { MODULES } from './data/modules';

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: 'Hi there! Ask anything you\'re curious about. There are truly no silly questions here.',
};

const VIEW_THEME_CLASS = {
  home: 'theme-blended',
  spectrum: 'theme-blended',
  asexual: 'theme-asexual',
  aromantic: 'theme-aromantic',
  aroace: 'theme-aroace',
};

const VIEW_LABELS = {
  home: 'Home',
  asexual: 'Asexual 101',
  aromantic: 'Aromantic 101',
  aroace: 'AroAce 101',
  spectrum: 'Explore Your Spectrum',
};

const VIEW_PATHS = {
  home: '/',
  asexual: '/asexual-101',
  aromantic: '/aromantic-101',
  aroace: '/aroace-101',
  spectrum: '/explore',
};

const PATH_TO_VIEW = {
  '/': 'home',
  '/asexual-101': 'asexual',
  '/aromantic-101': 'aromantic',
  '/aroace-101': 'aroace',
  '/explore': 'spectrum',
};

const VIEW_TITLES = {
  home: 'AgentleSpace101: Asexual, Aromantic, & AroAce 101',
  asexual: 'Asexual 101 | AgentleSpace101',
  aromantic: 'Aromantic 101 | AgentleSpace101',
  aroace: 'AroAce 101 | AgentleSpace101',
  spectrum: 'Explore Your Spectrum | AgentleSpace101',
};

function getViewFromPath(pathname) {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return PATH_TO_VIEW[normalized] || 'home';
}

const SESSION_STORAGE_KEY = 'agentlespace101_completed';

export default function App() {
  const [activeView, setActiveView] = useState(() =>
    getViewFromPath(window.location.pathname)
  );
  const [completedModules, setCompletedModules] = useState(() => {
    try {
      const saved = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([WELCOME_MESSAGE]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(completedModules));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [completedModules]);

  useEffect(() => {
    document.title = VIEW_TITLES[activeView] || VIEW_TITLES.home;
  }, [activeView]);

  useEffect(() => {
    const handlePopState = () => {
      setActiveView(getViewFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((viewId) => {
    const nextView = VIEW_PATHS[viewId] ? viewId : 'home';
    const nextPath = VIEW_PATHS[nextView];
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setActiveView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleMarkCompleted = useCallback((moduleId) => {
    setCompletedModules((prev) => {
      if (prev[moduleId]) return prev;
      return { ...prev, [moduleId]: true };
    });
  }, []);

  const handleAddChatMessage = useCallback((message) => {
    setChatMessages((prev) => [...prev, message]);
  }, []);

  const handleClearChat = useCallback(() => {
    setChatMessages([WELCOME_MESSAGE]);
  }, []);

  const themeClass = VIEW_THEME_CLASS[activeView] || 'theme-blended';
  const activeModule = MODULES[activeView];

  return (
    <div className={`app-shell ${themeClass}`}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar activeView={activeView} onNavigate={handleNavigate} />

      <main id="main-content" className="main-content" tabIndex={-1}>
        {activeView === 'home' && (
          <HomeView completedModules={completedModules} onNavigate={handleNavigate} />
        )}

        {activeModule && (
          <ModuleView
            moduleData={activeModule}
            isCompleted={Boolean(completedModules[activeModule.id])}
            onMarkCompleted={handleMarkCompleted}
            onNavigate={handleNavigate}
            isChatOpen={chatOpen}
          />
        )}

        {activeView === 'spectrum' && <SpectrumQuizView onNavigate={handleNavigate} />}
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <p style={{ marginBottom: 6 }}>
            <strong>AgentleSpace101</strong> is a welcoming educational space designed for
            beginners, not a diagnostic tool or clinical resource.
          </p>
          <p style={{ margin: 0 }}>
            Want deeper community reading later? Explore{' '}
            <a href="https://www.asexuality.org" target="_blank" rel="noreferrer">
              AVEN
            </a>{' '}
            (the Asexual Visibility and Education Network) and{' '}
            <a href="https://www.arocalypse.com" target="_blank" rel="noreferrer">
              Arocalypse
            </a>
            .
          </p>
        </div>
      </footer>

      <ChatWidget
        isOpen={chatOpen}
        onToggle={setChatOpen}
        messages={chatMessages}
        onAddMessage={handleAddChatMessage}
        onClearChat={handleClearChat}
        activeViewLabel={VIEW_LABELS[activeView] || 'Home'}
      />
    </div>
  );
}