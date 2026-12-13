import React, { useRef, useState } from 'react';
import { CONTACTS, buildWaHref } from '../data/contacts';
import { SHOWCASE_GALLERIES } from '../data/showcaseImages';
import ImageLightbox from './ImageLightbox';

const HERO_IMAGES = SHOWCASE_GALLERIES.hero;

export default function Hero({ onRequest }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [heroImageSrc, setHeroImageSrc] = useState(HERO_IMAGES[0].src);
  const heroTriggerRef = useRef(null);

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

  return (
    <section className="hero" id="hero" data-html2canvas-ignore>
      <div className="grid" />
      <div className="orb o1" />
      <div className="orb o2" />
      <div className="orb o3" />

      <div className="container hero-container">
        <div className="hero-grid">
          {/* Left Column: Content */}
          <div className="hero-content">
            <span className="pill">
              <span className="dot" />
              THE AVYUKTA CRM • 100+ capabilities • Modular SaaS
            </span>

            <h1>
              <span className="grad">Why Avyukta CRM?</span>
              <br />
              Because your entire business
              <br />
              should run on one platform.
            </h1>

            {/* Highlighted USP */}
            <div className="usp-highlight">
              Sales + HRMS + AI Caller + AI Chat + Dialer + VoIP + SIP + DID + IP-PBX + Ticketing + Accounting + Tasks + Staff Management
            </div>

            <p>One connected operating layer — with the freedom to deploy Hosted, Self-Hosted or On-Premise.</p>

            <div className="cta">
              <a className="btn primary" href="#plans" onClick={scrollToPlans}>Explore SaaS Plans →</a>
              <button className="btn" onClick={onRequest}>Sandbox / free demo</button>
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

          {/* Right Column: Single Clickable CRM Hero Image */}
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

        {/* Operational Ticker (Full Width Bottom) */}
        <div className="ticker">
          <span>VOICE <b>●</b></span>
          <span>WHATSAPP <b>●</b></span>
          <span>AI <b>●</b></span>
          <span>CRM <b>●</b></span>
          <span>ANALYTICS <b>●</b></span>
          <span>SECURITY <b>●</b></span>
        </div>
      </div>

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
