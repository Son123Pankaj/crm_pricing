import React, { useState, useEffect, useRef } from 'react';
import { CONTACTS } from '../data/contacts';

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'promotions', label: 'Promotions' },
  { id: 'crm', label: 'CRM' },
  { id: 'platforms', label: 'Platforms' },
  { id: 'module-estimate', label: 'Calculator' },
  { id: 'plans', label: 'Pricing' },
  { id: 'features', label: 'Features' },
  { id: 'voice-samples', label: 'AI Voice' },
  { id: 'faq', label: 'FAQs' },
  { id: 'contact', label: 'Contact' }
];

const MOBILE_DRAWER_BREAKPOINT = 1100;

function getScrollBehavior() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

function ChevronRightIcon() {
  return (
    <svg
      className="mobile-menu-chevron"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export default function Navbar({ theme, onToggleTheme, cartCount }) {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    const updateActiveSectionFromScroll = () => {
      try {
        const scrollY = window.scrollY;
        const headerEl = headerRef.current;
        const navHeight = headerEl ? headerEl.offsetHeight : 74;
        const triggerOffset = navHeight + 48;

        const elements = SECTIONS
          .map(sec => ({
            id: sec.id,
            el: document.getElementById(sec.id)
          }))
          .filter(s => s.el !== null);

        if (!elements.length) return;

        // If near the very top of the page
        if (scrollY < 40 || elements[0].el.getBoundingClientRect().top > triggerOffset) {
          setActiveSection('hero');
          return;
        }

        // If scrolled to the bottom of the document
        if ((window.innerHeight + scrollY) >= (document.documentElement.scrollHeight - 60)) {
          setActiveSection(elements[elements.length - 1].id);
          return;
        }

        // Select the last section whose viewport top has crossed the trigger line
        let current = elements[0].id;
        for (let i = 0; i < elements.length; i++) {
          const rect = elements[i].el.getBoundingClientRect();
          if (rect.top <= triggerOffset) {
            current = elements[i].id;
          } else {
            break;
          }
        }
        setActiveSection(current);
      } finally {
        ticking = false;
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveSectionFromScroll);
      }
    };

    const syncFromHash = () => {
      const hashId = window.location.hash.replace(/^#/, '');
      if (hashId && SECTIONS.some(s => s.id === hashId)) {
        setActiveSection(hashId);
      }
    };

    const restoreFromHistory = () => {
      const hashId = window.location.hash.replace(/^#/, '');
      if (!hashId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
        setActiveSection('hero');
        return;
      }
      if (!SECTIONS.some(s => s.id === hashId)) return;
      document.getElementById(hashId)?.scrollIntoView({ behavior: 'auto' });
      setActiveSection(hashId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', restoreFromHistory);
    syncFromHash();
    updateActiveSectionFromScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', restoreFromHistory);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        document.getElementById('mobile-menu-toggle')?.focus();
        setMobileMenuOpen(false);
      }
    };
    const handleOutsidePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handleOutsidePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleOutsidePointerDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const closeMenuOnDesktop = () => {
      if (window.innerWidth > MOBILE_DRAWER_BREAKPOINT) setMobileMenuOpen(false);
    };
    window.addEventListener('resize', closeMenuOnDesktop);
    closeMenuOnDesktop();
    return () => window.removeEventListener('resize', closeMenuOnDesktop);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: getScrollBehavior() });
      if (window.history.pushState && window.location.hash !== `#${id}`) {
        window.history.pushState({ section: id }, '', `#${id}`);
      }
      setActiveSection(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header ref={headerRef} className="top" data-html2canvas-ignore>
      <div className="container nav">
        {/* Brand Logo */}
        <a
          className="logo"
          href="#hero"
          onClick={(e) => { e.preventDefault(); scrollTo('hero'); }}
          aria-label="Avyukta IntelliCall home"
        >
          <img
            src="/images/crm/avyukta-logo-dark.webp"
            alt="Avyukta IntelliCall"
            className="site-logo logo-dark"
            width="170"
            height="42"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/avyukta_logo_original.png';
            }}
          />
          <img
            src="/images/crm/avyukta-logo-light.webp"
            alt="Avyukta IntelliCall"
            className="site-logo logo-light"
            width="170"
            height="42"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/avyukta_logo_original.png';
            }}
          />
        </a>

        {/* Desktop Single-Line Menubar Track */}
        <nav className="nav-menu-bar" aria-label="Sections Navigation">
          {SECTIONS.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className={`nav-item-btn ${activeSection === sec.id ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(sec.id);
              }}
              aria-current={activeSection === sec.id ? 'location' : undefined}
            >
              {sec.label}
            </a>
          ))}
        </nav>

        {/* Action Controls in the Same Line */}
        <div className="navright">
          <a className="navbtn cart-link" href="#module-summary" onClick={() => setMobileMenuOpen(false)}
            aria-label={`View estimate cart, ${cartCount} selected ${cartCount === 1 ? 'module' : 'modules'}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 3h3l3 12h11l3-9H6" /><circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" />
            </svg>
            <span className="btn-text">Cart</span><span>{cartCount}</span>
          </a>
          <a
            className="navbtn wa nav-action-btn"
            href={CONTACTS.aiBot.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="AI Chat on WhatsApp"
          >
            <span className="btn-icon" aria-hidden="true">💬</span>
            <span className="btn-text">AI Chat</span>
          </a>
          <a
            className="navbtn nav-action-btn"
            href={CONTACTS.main.call}
            aria-label="Call Avyukta Support"
          >
            <span className="btn-icon" aria-hidden="true">📞</span>
            <span className="btn-text">Call</span>
          </a>
          <button
            type="button"
            className="navbtn icon-only"
            id="theme"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title="Toggle theme"
          >
            {theme === 'light' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>
          <button
            type="button"
            id="mobile-menu-toggle"
            className={`navbtn mobile-menu-toggle ${mobileMenuOpen ? 'is-open' : ''}`}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-section-menu"
            aria-label={mobileMenuOpen ? 'Close section menu' : 'Open section menu'}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? (
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className="mobile-menu-backdrop"
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Full-Width Slide-Down Mobile/Tablet Menubar Drawer */}
      <div
        id="mobile-section-menu"
        className={`mobile-menu-panel ${mobileMenuOpen ? 'is-open' : ''}`}
        hidden={!mobileMenuOpen}
      >
        <div className="mobile-menu-inner">
          <nav className="mobile-menu-list" aria-label="Mobile Sections Navigation">
            {SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`mobile-menu-link ${isActive ? 'active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(sec.id);
                  }}
                >
                  <span>{sec.label}</span>
                  <ChevronRightIcon />
                </a>
              );
            })}
          </nav>

          <div className="mobile-menu-cta-wrap">
            <a
              className="btn primary mobile-menu-cta-btn"
              href="#module-estimate"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('module-estimate');
              }}
            >
              <span>Calculate Stack</span>
              <ChevronRightIcon />
            </a>
            <div className="mobile-menu-cta-row">
              <a
                className="btn wa mobile-menu-cta-sub"
                href={CONTACTS.aiBot.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span aria-hidden="true">💬</span>
                <span>AI Chat</span>
              </a>
              <a
                className="btn mobile-menu-cta-sub"
                href={CONTACTS.main.call}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span aria-hidden="true">📞</span>
                <span>Call Support</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
