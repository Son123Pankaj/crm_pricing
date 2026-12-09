import React from 'react';
import { CONTACTS, CONTACT_CHANNELS } from '../data/contacts';
import CopyEmailButton from './CopyEmailButton';

const PLATFORM_LINKS = [
  { label: 'CRM', href: '#crm' },
  { label: 'Pricing', href: '#plans' },
  { label: 'Price Calculator', href: '#pdf-zone' },
  { label: 'Features', href: '#features' },
  { label: 'Architecture', href: '#architecture' },
];

const SOLUTION_LINKS = [
  { label: 'Omnichannel Promotions', href: '#promotions' },
  { label: 'Telephony', href: '#telephony' },
  { label: 'AI Voice', href: '#voice-samples' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const VOICE_CONTACTS = CONTACT_CHANNELS.filter((channel) => channel.href.startsWith('tel:'));

export default function Footer() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACTS.address)}`;

  return (
    <footer className="site-footer" data-html2canvas-ignore>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-panel footer-row-panel">
            <section className="footer-column footer-brand-panel" aria-labelledby="footer-brand-title">
              <h2 id="footer-brand-title">Avyukta IntelliCall</h2>
              <p className="footer-description">
                One connected platform for CRM, telephony and AI-powered customer conversations.
              </p>
              <div className="footer-product-tags" aria-label="Platform capabilities">
                <span>CRM</span>
                <span>Dialer</span>
                <span>AI</span>
                <span>WhatsApp</span>
                <span>VoIP</span>
              </div>
            </section>

            <nav className="footer-column" aria-labelledby="footer-platform-title">
              <h2 id="footer-platform-title">Explore Platform</h2>
              <ul className="footer-nav-list">
                {PLATFORM_LINKS.map((link) => (
                  <li key={link.href}><a href={link.href}>{link.label}</a></li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="footer-panel footer-row-panel footer-contact-row">
            <nav className="footer-column" aria-labelledby="footer-solutions-title">
              <h2 id="footer-solutions-title">Solutions &amp; Resources</h2>
              <ul className="footer-nav-list">
                {SOLUTION_LINKS.map((link) => (
                  <li key={link.href}><a href={link.href}>{link.label}</a></li>
                ))}
              </ul>
            </nav>

            <section className="footer-column footer-contact-panel" aria-labelledby="footer-contact-title">
              <h2 id="footer-contact-title">Voice Contacts</h2>
              <ul className="footer-contact-list">
                {VOICE_CONTACTS.map((channel) => (
                  <li key={channel.id}>
                    <a
                      href={channel.href}
                      {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      <span className="footer-voice-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                      </span>
                      <span className="footer-voice-meta">
                        <span>{channel.title}</span>
                        <small>{channel.displayPhone}</small>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="footer-email">
                <span className="footer-contact-label">EMAIL US</span>
                <div className="footer-email-row">
                  <a href={`mailto:${CONTACTS.email.actual}`}>{CONTACTS.email.display}</a>
                  <CopyEmailButton />
                </div>
              </div>
              <address className="footer-address">
                <span>{CONTACTS.address}</span>
                <a className="footer-map-link" href={mapUrl} target="_blank" rel="noopener noreferrer">
                  View map &amp; directions
                </a>
              </address>
            </section>
          </div>
        </div>

        <div className="footer-bottom">
          <small>
            © {new Date().getFullYear()} Avyukta IntelliCall. All Rights Reserved. Commercial and Enterprise Licensing governed under terms of agreement.
          </small>
          <a href="#hero">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
