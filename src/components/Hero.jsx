import React, { useEffect, useRef, useState } from 'react';
import { CONTACTS, buildWaHref } from '../data/contacts';
import { SHOWCASE_GALLERIES } from '../data/showcaseImages';
import ImageLightbox from './ImageLightbox';

const HERO_IMAGES = SHOWCASE_GALLERIES.hero;

const VOICE_FEATURES = [
  { index: 0, title: 'Contextual Callbacks & Chats', desc: 'Follow up at the right time, with full CRM context.' },
  { index: 1, title: 'Automated CRM Updates', desc: 'Calls, chats, notes and dispositions logged automatically.' },
  { index: 2, title: 'Live Human Transfer', desc: 'Seamless warm handoff to your live team anytime.' },
  { index: 3, title: 'Self-Help Flow Builder', desc: 'Design and launch AI call or chat flows without code.' },
  { index: 4, title: 'GSM, SIP & VoIP Platforms', desc: 'Backed by 18+ years of telecom reliability and legacy.' },
  { index: 5, title: 'Dozens of Regional Indian Languages', desc: 'Hindi, English, regional Indian & 15+ foreign languages.' }
];

const TRUST_HIGHLIGHTS = [
  { icon: 6, value: '700+', label: 'Live Clients Across 11 Countries' },
  { icon: 7, value: '4,000+', label: 'Enterprise Installations' },
  { icon: 8, value: '72-Hour', label: 'Paid PoC Refund Policy' },
  { icon: 9, value: '15+', label: 'Foreign & Indian Languages' }
];

function SpriteIcon({ index }) {
  return (
    <i
      className="voice-sprite-icon"
      aria-hidden="true"
      style={{ backgroundPositionX: `${(index * 100) / 9}%` }}
    />
  );
}

export default function Hero({ onRequest }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [heroImageSrc, setHeroImageSrc] = useState(HERO_IMAGES[0].src);
  const heroTriggerRef = useRef(null);

  const sliderRef = useRef(null);
  const touchStartRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isDocVisible, setIsDocVisible] = useState(() => (typeof document !== 'undefined' ? !document.hidden : true));
  const [isPaused, setIsPaused] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );

  const slideCount = 2;
  const canAutoAdvance = isInView && isDocVisible && !isPaused && !isHovered && !isFocused && !lightboxOpen;

  useEffect(() => {
    const node = sliderRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    });
    observer.observe(node);

    const handleVisibility = () => setIsDocVisible(!document.hidden);
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleReducedMotion = (event) => {
      if (event.matches) setIsPaused(true);
    };

    document.addEventListener('visibilitychange', handleVisibility);
    reducedQuery.addEventListener('change', handleReducedMotion);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      reducedQuery.removeEventListener('change', handleReducedMotion);
    };
  }, []);

  useEffect(() => {
    if (!canAutoAdvance) return undefined;
    const timer = window.setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % slideCount);
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [canAutoAdvance, activeSlide]);

  const goToSlide = (nextIdx) => {
    setActiveSlide(((nextIdx % slideCount) + slideCount) % slideCount);
  };

  const handleKeyDown = (event) => {
    if (lightboxOpen || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToSlide(activeSlide - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToSlide(activeSlide + 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToSlide(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goToSlide(slideCount - 1);
    }
  };

  const handleTouchStart = (event) => {
    touchStartRef.current = !lightboxOpen && event.touches.length === 1 ? event.touches[0] : null;
  };

  const handleTouchEnd = (event) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      goToSlide(activeSlide + (dx < 0 ? 1 : -1));
    }
  };

  const scrollToPlans = (e) => {
    e.preventDefault();
    const behavior = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    document.getElementById('plans')?.scrollIntoView({ behavior });
  };

  const heroImage = HERO_IMAGES[0];
  const heroPreviewItems = [{ ...heroImage, src: heroImageSrc }];
  const openHeroLightbox = (event) => {
    heroTriggerRef.current = event.currentTarget;
    setLightboxOpen(true);
  };
  const closeHeroLightbox = () => {
    setLightboxOpen(false);
    window.requestAnimationFrame(() => heroTriggerRef.current?.focus());
  };

  const slideMeta = [
    { id: 'ai-voice-chat-agents', title: 'AI Voice & Chat Agents' },
    { id: 'why-avyukta-crm', title: 'Why Avyukta CRM?' }
  ];

  return (
    <section
      className="hero promo-slider"
      id="hero"
      ref={sliderRef}
      data-html2canvas-ignore
      aria-label="Featured Avyukta CRM and AI Voice Promotions"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setIsHovered(true); }}
      onPointerLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(e) => setIsFocused(e.currentTarget.contains(e.relatedTarget))}
    >
      <div className="grid" />
      <div className="orb o1" />
      <div className="orb o2" />
      <div className="orb o3" />

      <div
        className="promo-stage"
        onTouchStart={handleTouchStart}
        onTouchCancel={() => { touchStartRef.current = null; }}
        onTouchEnd={handleTouchEnd}
      >
        {/* SLIDE 1: AI Voice & Chat Agents Promo */}
        <div
          className="promo-panel"
          data-active={activeSlide === 0}
          role="group"
          aria-roledescription="slide"
          aria-label="1 of 2: AI Voice & Chat Agents"
          aria-hidden={activeSlide !== 0}
          inert={activeSlide !== 0 ? '' : undefined}
        >
          <div className="container hero-container voice-offer-shell">
            <div className="voice-offer-grid">
              <div className="voice-offer-copy">
                <div className="voice-intro-block">
                  <span className="pill">
                    <span className="dot" />
                    OMNICHANNEL AI • VOICE + CHAT AGENTS
                  </span>
                  <h1 className="voice-offer-heading">
                    <span className="voice-ai-badge">AI</span> Voice &amp; Chat Agents
                  </h1>
                  <p className="voice-offer-sub">
                    Human-Like, Context-Aware Conversations
                    <br />
                    That Drive Real Business Results!
                  </p>
                </div>

                <ul className="voice-features-grid" aria-label="AI Voice and Chat Capabilities">
                  {VOICE_FEATURES.map((feat) => (
                    <li key={feat.title} className="voice-feature-card">
                      <SpriteIcon index={feat.index} />
                      <div className="voice-feature-text">
                        <strong>{feat.title}</strong>
                        <span className="sr-only">{feat.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="voice-cta-row">
                  <a
                    className="voice-price-cta"
                    href="#plans"
                    onClick={scrollToPlans}
                  >
                    <small>Start @</small>
                    <span className="voice-price-amount">
                      <b>₹5,000</b>
                      <em>/Month</em>
                    </span>
                  </a>

                  <button
                    type="button"
                    className="voice-demo-cta"
                    onClick={() => onRequest('AI Voice & Chat Agents Live Demo', 'Free 15-minute live demo')}
                  >
                    <span className="voice-demo-play" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                      </svg>
                    </span>
                    <span className="voice-demo-label">
                      <small>FREE</small>
                      <b>Live Demo!</b>
                    </span>
                  </button>
                </div>

                <aside className="voice-trust-strip" aria-label="Avyukta trust highlights">
                  {TRUST_HIGHLIGHTS.map((item) => (
                    <div key={item.label} className="voice-trust-item">
                      <SpriteIcon index={item.icon} />
                      <div>
                        <strong>{item.value}</strong>
                        <span>{item.label}</span>
                      </div>
                    </div>
                  ))}
                </aside>
              </div>

              <div className="voice-art-column">
                <div className="voice-art-card">
                  <img
                    src="/images/hero/ai-agent-960.webp"
                    srcSet="/images/hero/ai-agent-480.webp 480w, /images/hero/ai-agent-960.webp 960w"
                    sizes="(max-width: 960px) 100vw, 42vw"
                    alt="Avyukta AI Voice and Chat specialist wearing a headset with global connectivity graphic"
                    className="voice-art-img"
                    width="960"
                    height="960"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SLIDE 2: Why Avyukta CRM? Platform Hero */}
        <div
          className="promo-panel"
          data-active={activeSlide === 1}
          role="group"
          aria-roledescription="slide"
          aria-label="2 of 2: Why Avyukta CRM?"
          aria-hidden={activeSlide !== 1}
          inert={activeSlide !== 1 ? '' : undefined}
        >
          <div className="container hero-container">
            <div className="hero-grid">
              <div className="hero-content">
                <span className="pill">
                  <span className="dot" />
                  THE AVYUKTA CRM • 100+ capabilities • Modular SaaS
                </span>

                <h2 className="hero-slide-title">
                  <span className="grad">Why Avyukta CRM?</span>
                  <br />
                  Because your entire business
                  <br />
                  should run on one platform.
                </h2>

                <div className="usp-highlight">
                  Sales + HRMS + AI Caller + AI Chat + Dialer + VoIP + SIP + DID + IP-PBX + Ticketing + Accounting + Tasks + Staff Management
                </div>

                <p>One connected operating layer — with the freedom to deploy Hosted, Self-Hosted or On-Premise.</p>

                <div className="cta">
                  <a className="btn primary" href="#plans" onClick={scrollToPlans}>Explore SaaS Plans →</a>
                  <button type="button" className="btn" onClick={() => onRequest('')}>Sandbox / free demo</button>
                  <a className="btn wa" href={buildWaHref(CONTACTS.aiBot.whatsapp, 'Hi Avyukta AI Bot, please guide me on your plans.')} target="_blank" rel="noopener noreferrer">
                    AI Chat
                  </a>
                  <a className="btn ai-call" href="https://www.avyukta.in/aicall" target="_blank" rel="noopener noreferrer">
                    AI Call
                  </a>
                  <a className="btn" href={CONTACTS.main.call}>
                    Click to Call
                  </a>
                </div>
              </div>

              <div className="hero-visual">
                <div className="hero-image-card hero-single-card">
                  <button
                    type="button"
                    className="snapshot-zoom-trigger hero-zoom-btn"
                    onClick={openHeroLightbox}
                    aria-label="Inspect hero image"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                    <span>Inspect</span>
                  </button>
                  <button ref={heroTriggerRef} type="button" className="hero-image-trigger" onClick={openHeroLightbox} aria-label={`Inspect ${heroImage.label}`}>
                    <img
                      src={heroImageSrc}
                      alt={heroImage.alt}
                      className="hero-single-img"
                      onError={() => setHeroImageSrc('/images/crm/crm-omnichannel-workspace.jpg')}
                    />
                  </button>
                  <div className="hero-floating-badge badge-top">
                    <span className="badge-pulse" />
                    <span>Avyukta CRM Live Suite</span>
                  </div>
                  <div className="hero-floating-badge badge-bottom">
                    <span>⚡ Automated Workflows &amp; Telephony</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="ticker">
              <span>VOICE <b>●</b></span>
              <span>WHATSAPP <b>●</b></span>
              <span>AI <b>●</b></span>
              <span>CRM <b>●</b></span>
              <span>ANALYTICS <b>●</b></span>
              <span>SECURITY <b>●</b></span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Carousel Controls & Desktop Side Arrows */}
      <button
        type="button"
        className="hero-side-arrow prev"
        aria-label="Previous slide"
        onClick={() => goToSlide(activeSlide - 1)}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        className="hero-side-arrow next"
        aria-label="Next slide"
        onClick={() => goToSlide(activeSlide + 1)}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      <div className="promo-controls">
        <button
          type="button"
          className="promo-arrow"
          aria-label="Previous promotion"
          onClick={() => goToSlide(activeSlide - 1)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        {slideMeta.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            className="promo-dot"
            aria-label={`Show promotion ${idx + 1}, ${slide.title}`}
            aria-current={idx === activeSlide ? 'true' : undefined}
            onClick={() => goToSlide(idx)}
          />
        ))}

        <button
          type="button"
          className="promo-pause"
          aria-label={isPaused ? 'Resume automatic rotation' : 'Pause automatic rotation'}
          onClick={() => setIsPaused((p) => !p)}
        >
          {isPaused ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5-11-6.5Z" />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          )}
        </button>

        <button
          type="button"
          className="promo-arrow"
          aria-label="Next promotion"
          onClick={() => goToSlide(activeSlide + 1)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <span className="sr-only" aria-live={canAutoAdvance ? 'off' : 'polite'}>
        {slideMeta[activeSlide].title}, {activeSlide + 1} of {slideCount}
      </span>

      <ImageLightbox
        items={heroPreviewItems}
        activeIndex={0}
        categoryTitle="Avyukta IntelliCall CRM"
        isOpen={lightboxOpen}
        onClose={closeHeroLightbox}
        onSelectIndex={() => {}}
      />
    </section>
  );
}
