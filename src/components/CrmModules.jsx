import React, { useEffect, useRef, useState } from 'react';
import { crmModules } from '../data/pricingData';
import { CRM_WORKSPACE_CATEGORIES } from '../data/showcaseImages';
import ImageLightbox from './ImageLightbox';

export default function CrmModules() {
  const [selectedCatId, setSelectedCatId] = useState(CRM_WORKSPACE_CATEGORIES[0].id);
  const [selectedViewIdx, setSelectedViewIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState(false);
  const lightboxTriggerRef = useRef(null);
  const categoryDropdownRef = useRef(null);
  const categoryTabRefs = useRef({});
  const viewTabRefs = useRef({});

  const activeCategoryIdx = Math.max(0, CRM_WORKSPACE_CATEGORIES.findIndex(c => c.id === selectedCatId));
  const activeCategory = CRM_WORKSPACE_CATEGORIES[activeCategoryIdx] || CRM_WORKSPACE_CATEGORIES[0];
  const activeItems = activeCategory.items || [];
  const activeView = activeItems[selectedViewIdx] || activeItems[0];

  const handleCategorySelect = (catId) => {
    setSelectedCatId(catId);
    setSelectedViewIdx(0);
    setMobileCategoryOpen(false);
  };

  useEffect(() => {
    if (!mobileCategoryOpen) return undefined;
    const handlePointerDown = (event) => {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target)) {
        setMobileCategoryOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileCategoryOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileCategoryOpen]);

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth > 1024) setMobileCategoryOpen(false);
    };
    window.addEventListener('resize', closeOnDesktop);
    return () => window.removeEventListener('resize', closeOnDesktop);
  }, []);

  const openLightbox = (event) => {
    lightboxTriggerRef.current = event.currentTarget;
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    window.requestAnimationFrame(() => lightboxTriggerRef.current?.focus());
  };

  const handleCategoryKeyDown = (event, currentIndex) => {
    let nextIndex = currentIndex;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % CRM_WORKSPACE_CATEGORIES.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + CRM_WORKSPACE_CATEGORIES.length) % CRM_WORKSPACE_CATEGORIES.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = CRM_WORKSPACE_CATEGORIES.length - 1;
    else return;
    event.preventDefault();
    const nextCategory = CRM_WORKSPACE_CATEGORIES[nextIndex];
    handleCategorySelect(nextCategory.id);
    categoryTabRefs.current[nextCategory.id]?.focus();
  };

  const handleViewKeyDown = (event, currentIndex) => {
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % activeItems.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + activeItems.length) % activeItems.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = activeItems.length - 1;
    else return;
    event.preventDefault();
    setSelectedViewIdx(nextIndex);
    viewTabRefs.current[activeItems[nextIndex]?.id]?.focus();
  };

  return (
    <section className="section" id="crm" data-html2canvas-ignore>
      <div className="container">
        <div className="kicker">One Platform. Not Ten Subscriptions.</div>
        <h2>Everything your business needs — connected.</h2>
        <p className="lead">
          Avyukta CRM brings your front office, workforce, communications, AI and back office into one operating environment. The public Avyukta architecture supports hosted/cloud and on-premise deployments, while the commercial portal supports rental and one-time purchase models.
        </p>

        {/* Core Modules Grid */}
        <div className="modules">
          {crmModules.map((mod, idx) => (
            <div key={idx} className="module">
              <b>{mod.title}</b>
              <span>{mod.desc}</span>
            </div>
          ))}
        </div>

        {/* Unified CRM & Product Visual Workspace (All Images Consolidated Here) */}
        <div className="dynamic-workspace-shell" style={{ marginTop: '36px' }}>
          {/* Left Sidebar: All Categories (Desktop) / Dropdown (Mobile & Tablet) */}
          <aside ref={categoryDropdownRef} className="dynamic-category-sidebar">
            <div className="dynamic-sidebar-header">
              <span>EXPLORE PLATFORM</span>
              <h3>Categories</h3>
            </div>
            <button
              type="button"
              id="crm-category-dropdown-trigger"
              className={`dynamic-category-dropdown-trigger ${mobileCategoryOpen ? 'is-open' : ''}`}
              aria-expanded={mobileCategoryOpen}
              aria-controls="crm-category-nav-list"
              aria-label={`Select platform category, current: ${activeCategory.label}`}
              onClick={() => setMobileCategoryOpen((open) => !open)}
            >
              <span className="cat-tab-num">{String(activeCategoryIdx + 1).padStart(2, '0')}</span>
              <div className="cat-tab-text">
                <div className="cat-tab-label-row">
                  <span className="cat-tab-label">{activeCategory.label}</span>
                  <span className="cat-tab-count">{activeItems.length} views</span>
                </div>
                <span className="cat-tab-sub">{activeCategory.subtitle}</span>
              </div>
              <svg
                className="dynamic-dropdown-chevron"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <nav
              id="crm-category-nav-list"
              className={`dynamic-category-nav-list ${mobileCategoryOpen ? 'is-open' : ''}`}
              role="tablist"
              aria-label="CRM and Feature Categories"
            >
              {CRM_WORKSPACE_CATEGORIES.map((cat, idx) => (
                <button
                  key={cat.id}
                  ref={(node) => { categoryTabRefs.current[cat.id] = node; }}
                  type="button"
                  role="tab"
                  id={`crm-category-tab-${cat.id}`}
                  aria-controls="crm-showcase-panel"
                  aria-selected={selectedCatId === cat.id}
                  tabIndex={selectedCatId === cat.id ? 0 : -1}
                  className={`dynamic-category-tab ${selectedCatId === cat.id ? 'active' : ''}`}
                  onClick={() => handleCategorySelect(cat.id)}
                  onKeyDown={(event) => handleCategoryKeyDown(event, idx)}
                >
                  <span className="cat-tab-num">{String(idx + 1).padStart(2, '0')}</span>
                  <div className="cat-tab-text">
                    <div className="cat-tab-label-row">
                      <span className="cat-tab-label">{cat.label}</span>
                      <span className="cat-tab-count">{cat.items.length} views</span>
                    </div>
                    <span className="cat-tab-sub">{cat.subtitle}</span>
                  </div>
                </button>
              ))}
            </nav>
            <div className="dynamic-sidebar-more">
              <span className="dynamic-sidebar-more-label">MORE TO EXPLORE</span>
              <nav className="dynamic-sidebar-more-nav" aria-label="More platform categories">
                <a href="#industry-use-cases">Built for Multiple Industries</a>
                <a href="#web-digital-ai">Web, Digital &amp; AI</a>
              </nav>
            </div>
            <div className="dynamic-sidebar-badge">
              <span className="sidebar-badge-dot" aria-hidden="true" />
              <span>Select category in sidebar &amp; filter views at top</span>
            </div>
          </aside>

          {/* Right Panel: Top Filter Bar + Features + Clickable Large Image Stage */}
          <div className="dynamic-content-panel" id="crm-showcase-panel" role="tabpanel" aria-labelledby={`crm-category-tab-${activeCategory.id}`}>
            <div className="dynamic-view-title-row">
              <h3 className="dynamic-view-title">{activeCategory.fullForm}</h3>

              {/* Top Filter Tabs */}
              <div className="product-snapshot-bar" role="tablist" aria-label={`${activeCategory.label} snapshots`}>
                {activeItems.map((item, idx) => (
                  <button
                    key={item.id}
                    ref={(node) => { viewTabRefs.current[item.id] = node; }}
                    type="button"
                    role="tab"
                    id={`crm-view-tab-${item.id}`}
                    aria-controls="crm-image-preview"
                    aria-selected={selectedViewIdx === idx}
                    tabIndex={selectedViewIdx === idx ? 0 : -1}
                    className={`snapshot-tab-btn ${selectedViewIdx === idx ? 'active' : ''}`}
                    onClick={() => setSelectedViewIdx(idx)}
                    onKeyDown={(event) => handleViewKeyDown(event, idx)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Key Features for Active Category / View */}
              <div className="workspace-features-strip" aria-label={`${activeCategory.label} key features`}>
                {(activeView.features || activeCategory.features).map((feat) => (
                  <span key={feat} className="workspace-feature-pill">
                    ✓ {feat}
                  </span>
                ))}
              </div>
            </div>

            <div className="dynamic-media-frame">
              <button
                type="button"
                className="snapshot-zoom-trigger"
                onClick={openLightbox}
                aria-label={`Inspect Fullscreen: ${activeView.label}`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
                <span>Inspect Fullscreen</span>
              </button>

              <div
                id="crm-image-preview"
                className="dynamic-image-viewer-container"
                onClick={openLightbox}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(e);
                  }
                }}
                aria-label={`Click to inspect ${activeView.label}`}
              >
                <img
                  src={activeView.src}
                  alt={activeView.alt}
                  className="dynamic-full-image"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="snapshot-caption-bar">
                <span className="caption-tag">FEATURE INSIGHT:</span>
                <span className="caption-text">{activeView.caption}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Deployment & Commercial Freedom */}
        <div className="arch" style={{ marginTop: '24px' }}>
          <div className="archcard">
            <div className="kicker">Deployment freedom</div>
            <h3>Choose where Avyukta runs.</h3>
            <div className="calling deployment-options">
              <div className="callcard">
                <h3>☁ Hosted</h3>
                <p>We host and manage the environment.</p>
              </div>
              <div className="callcard">
                <h3>⌘ Self-Hosted</h3>
                <p>Run Avyukta in your own cloud infrastructure.</p>
              </div>
              <div className="callcard">
                <h3>▣ On-Premise</h3>
                <p>Deploy within your own premises and network.</p>
              </div>
            </div>
          </div>

          <div className="archcard">
            <div className="kicker">Commercial freedom</div>
            <h3>Choose how you pay.</h3>
            <div className="calling deployment-options">
              <div className="callcard">
                <h3>↻ Subscription</h3>
                <p>Predictable recurring SaaS model.</p>
              </div>
              <div className="callcard">
                <h3>▣ Purchase</h3>
                <p>One-time software acquisition option.</p>
              </div>
              <div className="callcard">
                <h3>◫ EMI</h3>
                <p>Spread eligible software investment over EMI.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ImageLightbox
        items={activeItems}
        activeIndex={selectedViewIdx}
        categoryTitle={activeCategory.fullForm}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        onSelectIndex={setSelectedViewIdx}
      />
    </section>
  );
}
