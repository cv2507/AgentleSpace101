import React, { useEffect, useRef, useState } from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'asexual', label: 'Asexual 101' },
  { id: 'aromantic', label: 'Aromantic 101' },
  { id: 'aroace', label: 'AroAce 101' },
  { id: 'spectrum', label: 'Explore Your Spectrum', isSpectrum: true },
];

function BrandLogoMark({ gradientId, size = 38 }) {
  return (
    <svg
      className="brand-logo-svg"
      width={size}
      height={size}
      viewBox="0 0 38 38"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="38%" stopColor="#EC4899" />
          <stop offset="70%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      {/* Geometric rounded "A" monogram with a gentle arched crossbar */}
      <path
        d="M8.5 32.5L17.1 7.6C17.8 5.4 20.2 5.4 20.9 7.6L29.5 32.5"
        stroke={`url(#${gradientId})`}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.6 24.8Q19 21.4 25.4 24.8"
        stroke={`url(#${gradientId})`}
        strokeWidth="4.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar({ activeView, onNavigate }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeBtnRef = useRef(null);
  const hamburgerRef = useRef(null);

  useEffect(() => {
    if (!drawerOpen) return undefined;

    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        hamburgerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const handleSelect = (viewId) => {
    onNavigate(viewId);
    setDrawerOpen(false);
  };

  return (
    <>
      <div className="navbar-float-wrap">
        <header className="navbar">
          <div className="navbar-inner">
            <button
              type="button"
              className="brand-button"
              onClick={() => handleSelect('home')}
              aria-label="AgentleSpace101 Home"
            >
              <BrandLogoMark gradientId="navBrandAGradient" size={38} />
              <span className="brand-text-stack">
                <span className="brand-title">gentleSpace 101</span>
                <span className="brand-tagline">
                  A welcoming 101 space for Asexual, Aromantic, &amp; AroAce identities
                </span>
              </span>
            </button>

            <nav className="nav-links-desktop" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`nav-item ${item.isSpectrum ? 'nav-item-spectrum' : ''} ${
                      isActive ? 'is-active' : ''
                    }`}
                  >
                    {item.isSpectrum && (
                      <span className="nav-sparkle" aria-hidden="true">
                        ✨
                      </span>
                    )}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <button
              ref={hamburgerRef}
              type="button"
              className="hamburger-btn"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </header>
      </div>

      {drawerOpen && (
        <>
          <div
            className="drawer-backdrop"
            onClick={() => {
              setDrawerOpen(false);
              hamburgerRef.current?.focus();
            }}
            aria-hidden="true"
          />
          <aside
            id="mobile-nav-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="drawer-header">
              <div className="brand-button" style={{ marginLeft: 0, cursor: 'default' }}>
                <BrandLogoMark gradientId="drawerBrandAGradient" size={30} />
                <span className="brand-text-stack">
                  <span className="brand-title">gentleSpace 101</span>
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="drawer-close-btn"
                aria-label="Close navigation menu"
                onClick={() => {
                  setDrawerOpen(false);
                  hamburgerRef.current?.focus();
                }}
              >
                ✕
              </button>
            </div>

            <nav className="drawer-nav-list" aria-label="Mobile navigation links">
              {NAV_ITEMS.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`drawer-nav-item ${item.isSpectrum ? 'is-spectrum' : ''} ${
                      isActive ? 'is-active' : ''
                    }`}
                  >
                    {item.isSpectrum ? `✨ ${item.label}` : item.label}
                  </button>
                );
              })}
            </nav>
          </aside>
        </>
      )}
    </>
  );
}
