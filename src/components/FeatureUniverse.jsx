import React, { useState, useMemo, useEffect, useLayoutEffect, useRef } from 'react';
import { featuresData, featureCategories } from '../data/featuresData';

const GLOW_COLORS = ['#c5a15b', '#a8791a', '#d7bd81', '#6f9876'];

export default function FeatureUniverse() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [cardsVisible, setCardsVisible] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef(null);
  const filterTriggerRef = useRef(null);
  const filterMenuRef = useRef(null);

  const filteredFeatures = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    return featuresData.filter(([cat, title, desc]) => {
      const matchCat = category === 'all' || cat === category;
      const matchSearch = !term || `${cat} ${title} ${desc}`.toLowerCase().includes(term);
      return matchCat && matchSearch;
    });
  }, [searchTerm, category]);

  useEffect(() => {
    if (!filterOpen) return undefined;

    const closeOnOutsideClick = (event) => {
      if (!filterRef.current?.contains(event.target)) setFilterOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setFilterOpen(false);
        filterTriggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);

    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [filterOpen]);

  useLayoutEffect(() => {
    if (!filterOpen) return undefined;

    const selectedOption = filterMenuRef.current?.querySelector('[aria-selected="true"]');
    const menu = filterMenuRef.current;
    const trigger = filterTriggerRef.current;
    if (!menu || !trigger) return undefined;

    const triggerRect = trigger.getBoundingClientRect();
    const preferredHeight = Math.min(320, window.innerHeight * 0.55);
    const spaceBelow = window.innerHeight - triggerRect.bottom - 8;
    const spaceAbove = triggerRect.top - 8;
    const opensAbove = spaceBelow < preferredHeight && spaceAbove > spaceBelow;
    const availableSpace = Math.max(0, (opensAbove ? spaceAbove : spaceBelow) - 12);

    menu.classList.toggle('opens-above', opensAbove);
    menu.style.maxHeight = `${Math.min(preferredHeight, availableSpace)}px`;
    selectedOption?.focus({ preventScroll: true });
    if (selectedOption && menu) {
      const menuRect = menu.getBoundingClientRect();
      const optionRect = selectedOption.getBoundingClientRect();
      const optionTop = optionRect.top - menuRect.top + menu.scrollTop;
      const centeredTop = optionTop - (menu.clientHeight - optionRect.height) / 2;
      menu.scrollTop = Math.max(0, Math.min(menu.scrollHeight - menu.clientHeight, centeredTop));
    }

    return () => {
      menu.classList.remove('opens-above');
      menu.style.removeProperty('max-height');
    };
  }, [filterOpen]);

  const handleFilterOptionKeyDown = (event) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();

    const options = Array.from(filterMenuRef.current?.querySelectorAll('[role="option"]') ?? []);
    const currentIndex = options.indexOf(document.activeElement);
    let nextIndex = currentIndex;

    if (event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % options.length;
    if (event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + options.length) % options.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = options.length - 1;
    options[nextIndex]?.focus();
  };

  return (
    <section className="section dark" id="features" data-html2canvas-ignore>
      <div className="container">
        <div className="feature-head">
          <div>
            <div className="kicker">Feature Universe</div>
            <h2>100+ capabilities. One connected stack.</h2>
            <p className="lead">
              Explore the feature catalogue across Sales, Task, HRMS, Ticketing, Accounts, Dialer, Omni-channel, AI and integrations.
            </p>
          </div>

          {/* Search, category filter, and card visibility controls */}
          <div className="search">
            <input 
              type="search" 
              placeholder="Search features…" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search features"
            />
            <div className={`feature-filter ${filterOpen ? 'is-open' : ''}`} ref={filterRef}>
              <button
                type="button"
                className="feature-filter-trigger"
                ref={filterTriggerRef}
                aria-haspopup="listbox"
                aria-expanded={filterOpen}
                aria-controls="feature-category-options"
                aria-label={`Filter by category: ${category === 'all' ? 'All modules' : category}`}
                onClick={() => setFilterOpen((open) => !open)}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                    event.preventDefault();
                    setFilterOpen(true);
                  }
                }}
              >
                <span>{category === 'all' ? 'All modules' : category}</span>
                <span className="feature-filter-chevron" aria-hidden="true" />
              </button>
              <div
                className="feature-filter-menu"
                id="feature-category-options"
                ref={filterMenuRef}
                role="listbox"
                aria-label="Feature categories"
                hidden={!filterOpen}
                onKeyDown={handleFilterOptionKeyDown}
              >
                {featureCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className="feature-filter-option"
                    role="option"
                    aria-selected={category === cat}
                    tabIndex={category === cat ? 0 : -1}
                    onClick={() => {
                      setCategory(cat);
                      setFilterOpen(false);
                      filterTriggerRef.current?.focus();
                    }}
                  >
                    {cat === 'all' ? 'All modules' : cat}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              className="feature-visibility-toggle"
              aria-controls="feature-card-grid"
              aria-expanded={cardsVisible}
              onClick={() => setCardsVisible((visible) => !visible)}
            >
              {cardsVisible ? 'Hide cards' : 'Show cards'}
            </button>
            <span className="feature-results-count" aria-live="polite">
              {filteredFeatures.length} {filteredFeatures.length === 1 ? 'card' : 'cards'}
            </span>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div id="feature-card-grid" className={`feature-grid ${cardsVisible ? '' : 'is-hidden'}`}>
          {filteredFeatures.map(([cat, title, desc], i) => (
            <article 
              key={`${cat}-${title}`} 
              className="fcard" 
              style={{ '--glow': GLOW_COLORS[i % GLOW_COLORS.length] }}
            >
              <span className="fcat">{cat}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
          {filteredFeatures.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: 'var(--muted)' }}>
              No capabilities found matching "{searchTerm}". Try another search term or select "All modules".
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
