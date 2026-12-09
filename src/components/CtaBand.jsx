import React from 'react';
import { CONTACTS } from '../data/contacts';
import ContactChannelLinks from './ContactChannelLinks';
import CopyEmailButton from './CopyEmailButton';

export default function CtaBand() {
  return (
    <section className="section" id="ready" data-html2canvas-ignore>
      <div className="container">
        <div className="ctaBand">
          <div className="kicker">Ready when you are</div>
          <h2>Build your Avyukta stack.</h2>
          <p className="lead" style={{ margin: 'auto' }}>
            CRM first. Add Dialer, WABA, Meta, AI Hire, AI tokens and the right voice plan as your operation grows.
          </p>
          <div className="cta">
            <a 
              className="btn wa" 
              href={CONTACTS.main.whatsapp}
              target="_blank" 
              rel="noopener noreferrer"
            >
              ◉ WhatsApp {CONTACTS.main.displayPhone}
            </a>
            <a className="btn primary" href={CONTACTS.main.call}>
              ☎ Click to Call
            </a>
          </div>
          <div className="cta-contact" id="contact">
            <h3>Global Contact Desk</h3>
            <ContactChannelLinks className="cta-contact-links" />
            <div className="cta-email">
              <a href={`mailto:${CONTACTS.email.actual}`}>{CONTACTS.email.display}</a>
              <CopyEmailButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
