import React, { useEffect, useRef, useState } from 'react';
import { CONTACTS, CONTACT_CHANNELS, buildWaHref } from '../data/contacts';
import CopyEmailButton from './CopyEmailButton';

const MESSAGES = {
  'india-whatsapp': 'Hello Avyukta team, I would like to know more about your services.',
  'ai-whatsapp': 'Hi Avyukta AI Bot, please guide me on your plans.',
  'dubai-whatsapp': 'Hello Avyukta Dubai Team, I would like details on your services.',
};

const ACTIONS = CONTACT_CHANNELS.map((channel) => ({
  ...channel,
  href: MESSAGES[channel.id] ? buildWaHref(channel.href, MESSAGES[channel.id]) : channel.href,
}));

function PhoneIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WhatsappIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3C6.753 3 2.5 6.805 2.5 11.5c0 2.138.88 4.091 2.337 5.588L3.7 21.15a.45.45 0 0 0 .56.556l4.022-1.152A10.48 10.48 0 0 0 12 20c5.247 0 9.5-3.805 9.5-8.5S17.247 3 12 3z" />
    </svg>
  );
}

function BotIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="9" width="16" height="11" rx="2.5" />
      <path d="M12 9V5.5" />
      <circle cx="12" cy="4" r="1.4" fill="currentColor" />
      <circle cx="9" cy="14" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="14" r="1" fill="currentColor" stroke="none" />
      <path d="M9 17h6" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  );
}

function DotsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="12" r="1.8" />
      <circle cx="5" cy="12" r="1.8" />
      <circle cx="19" cy="12" r="1.8" />
    </svg>
  );
}

function VisibilityIcon({ visible }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {visible ? <path d="m9 18 6-6-6-6" /> : <path d="m15 18-6-6 6-6" />}
    </svg>
  );
}

function ChannelIcon({ icon }) {
  if (icon === 'phone') return <PhoneIcon />;
  if (icon === 'bot') return <BotIcon />;
  if (icon === 'globe') return <GlobeIcon />;
  return <WhatsappIcon />;
}

function ContactMenu({ onNavigate }) {
  return (
    <div className="fcw-menu-list">
      {ACTIONS.map((action) => (
        <a
          key={action.id}
          href={action.href}
          className="fcw-menu-item"
          onClick={onNavigate}
          {...(action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <span className={`fcw-item-badge ${action.tone}`}>
            <ChannelIcon icon={action.icon} />
          </span>
          <span className="fcw-item-meta">
            <span className="fcw-item-label">{action.title}</span>
            <span className="fcw-item-sub">{action.displayPhone}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

function ContactEmail() {
  return (
    <div className="fcw-email-box">
      <div className="fcw-email-heading">Email Sales</div>
      <div className="fcw-email-action-row">
        <a href={`mailto:${CONTACTS.email.actual}`} className="fcw-email-link">
          {CONTACTS.email.display}
        </a>
        <CopyEmailButton />
      </div>
    </div>
  );
}

export default function FloatingContactWidget() {
  const [desktopOpen, setDesktopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [widgetVisible, setWidgetVisible] = useState(true);
  const [footerVisible, setFooterVisible] = useState(false);
  const hostRef = useRef(null);

  const toggleWidgetVisibility = () => {
    setWidgetVisible((visible) => !visible);
    setDesktopOpen(false);
    setMobileOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (desktopOpen) document.getElementById('fcw-desktop-more-btn')?.focus();
        if (mobileOpen) document.getElementById('fcw-mobile-toggle-btn')?.focus();
        setDesktopOpen(false);
        setMobileOpen(false);
      }
    };
    const handlePointerDown = (event) => {
      if (hostRef.current && !hostRef.current.contains(event.target)) {
        if (document.getElementById('fcw-desktop-card')?.contains(document.activeElement)) {
          document.getElementById('fcw-desktop-more-btn')?.focus();
        }
        if (document.getElementById('fcw-mobile-sheet')?.contains(document.activeElement)) {
          document.getElementById('fcw-mobile-toggle-btn')?.focus();
        }
        setDesktopOpen(false);
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [desktopOpen, mobileOpen]);

  useEffect(() => {
    const footer = document.querySelector('.site-footer');
    if (!footer || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      setFooterVisible(entry.isIntersecting);
      if (entry.isIntersecting && window.matchMedia('(max-width: 1366px), (max-height: 500px)').matches) {
        setMobileOpen(false);
        if (hostRef.current?.contains(document.activeElement)) {
          document.querySelector('.site-footer .footer-contact-list a[href^="tel:"]')?.focus();
        }
      }
    });
    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  const renderEmail = () => (
    <ContactEmail />
  );

  return (
    <aside ref={hostRef} id="floating-contact-widget" aria-label="Global Quick Contact Actions" data-html2canvas-ignore>
      <nav className={`fcw-desktop-rail ${widgetVisible ? '' : 'is-collapsed'}`} aria-label="Desktop Quick Contact Rail">
        {ACTIONS.map((action) => (
          <a
            key={action.id}
            id={`fcw-${action.id}`}
            href={action.href}
            className={`fcw-rail-btn ${action.tone}`}
            aria-label={`${action.title}, ${action.displayPhone}`}
            title={`${action.title} · ${action.displayPhone}`}
            {...(action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <span className="fcw-rail-tip">{action.title} · {action.displayPhone}</span>
            <ChannelIcon icon={action.icon} />
            <span className="fcw-rail-badge" aria-hidden="true">{action.shortCode}</span>
          </a>
        ))}
        <button
          type="button"
          id="fcw-desktop-more-btn"
          className={`fcw-rail-btn fcw-tone-more ${desktopOpen ? 'is-open' : ''}`}
          aria-expanded={desktopOpen}
          aria-controls="fcw-desktop-card"
          aria-label="Expand all contact options and email"
          onClick={() => setDesktopOpen((open) => !open)}
        >
          <span className="fcw-rail-tip">All Contacts &amp; Email</span>
          <DotsIcon />
        </button>
        <button
          type="button"
          className="fcw-rail-btn fcw-tone-more fcw-visibility-toggle"
          aria-expanded={widgetVisible}
          aria-label={widgetVisible ? 'Hide quick contact buttons' : 'Show quick contact buttons'}
          title={widgetVisible ? 'Hide quick contact buttons' : 'Show quick contact buttons'}
          onClick={toggleWidgetVisibility}
        >
          <VisibilityIcon visible={widgetVisible} />
        </button>
      </nav>

      <section
        id="fcw-desktop-card"
        className={`fcw-desktop-card ${desktopOpen ? 'open' : ''}`}
        aria-label="Global Contact Desk"
        aria-hidden={!desktopOpen}
      >
        <div className="fcw-panel-head">
          <span className="fcw-panel-title">Global Contact Desk</span>
          <button type="button" className="fcw-panel-close" onClick={() => {
            setDesktopOpen(false);
            document.getElementById('fcw-desktop-more-btn')?.focus();
          }} aria-label="Close contacts">×</button>
        </div>
        <ContactMenu onNavigate={() => setDesktopOpen(false)} />
        {renderEmail()}
      </section>

      <div
        className={`fcw-mobile-wrap ${footerVisible ? 'is-footer-visible' : ''}`}
        aria-hidden={footerVisible}
      >
        <section
          id="fcw-mobile-sheet"
          className={`fcw-mobile-sheet ${mobileOpen ? 'open' : ''}`}
          aria-label="Connect with Avyukta"
          aria-hidden={!mobileOpen}
        >
          <div className="fcw-panel-head">
            <span className="fcw-panel-title">Connect with Avyukta</span>
            <button type="button" className="fcw-panel-close" onClick={() => {
              setMobileOpen(false);
              document.getElementById('fcw-mobile-toggle-btn')?.focus();
            }} aria-label="Close contacts">×</button>
          </div>
          <ContactMenu onNavigate={() => setMobileOpen(false)} />
          {renderEmail()}
        </section>
        <div className={`fcw-mobile-controls ${widgetVisible ? '' : 'is-collapsed'}`}>
          <button
            type="button"
            id="fcw-mobile-toggle-btn"
            className="fcw-connect-btn"
            aria-expanded={mobileOpen}
            aria-controls="fcw-mobile-sheet"
            onClick={() => setMobileOpen((open) => !open)}
          >
            <PhoneIcon />
            <span>Connect</span>
          </button>
          <button
            type="button"
            className="fcw-mobile-visibility-toggle"
            aria-expanded={widgetVisible}
            aria-label={widgetVisible ? 'Hide quick contact buttons' : 'Show quick contact buttons'}
            title={widgetVisible ? 'Hide quick contact buttons' : 'Show quick contact buttons'}
            onClick={toggleWidgetVisibility}
          >
            <VisibilityIcon visible={widgetVisible} />
          </button>
        </div>
      </div>
    </aside>
  );
}
