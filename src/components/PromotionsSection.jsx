import React from 'react';
import { CONTACTS, buildWaHref } from '../data/contacts';

const CAMPAIGN_RATES = [
  {
    icon: '☎',
    title: 'OBD (079/080) & Press 1',
    description: 'Outbound voice campaigns',
    price: '8.8p',
    unit: 'per 15 seconds',
  },
  {
    icon: '✉',
    title: 'Bulk Email',
    description: 'Bulk email campaigns',
    price: '8.8p',
    unit: 'starting rate',
  },
  {
    icon: '◉',
    title: 'DLT SMS & Virtual WhatsApp',
    description: 'High-reach messaging campaigns',
    price: '11p',
    unit: 'per message',
  },
  {
    icon: '▣',
    title: 'RCS Messaging',
    description: 'Rich, interactive messaging',
    price: '38.5p',
    unit: 'per message',
  },
];

const CAMPAIGN_SERVICES = [
  'Official Meta WhatsApp (Green Tick)',
  'GSM Gateway',
  'Manual Dialer',
  'Predictive Dialer',
  'Survey Campaigns',
];

const INDUSTRIES = [
  { title: 'BFSI', detail: 'Banking, finance, loans & insurance' },
  { title: 'Lead Generation', detail: 'Find and engage new prospects' },
  { title: 'Real Estate', detail: 'Property enquiries and follow-ups' },
  { title: 'Education', detail: 'Reach students and institutions' },
  { title: 'Healthcare', detail: 'Patient and service outreach' },
  { title: 'Retail & Enterprise', detail: 'Customer and business campaigns' },
  { title: 'Election Campaigns', detail: 'Where permitted by applicable regulations' },
];

const DIGITAL_SERVICES = [
  { title: 'Website Development', price: '₹6,000', detail: 'Starting price' },
  { title: 'SMO / SEO', price: '₹6,000', detail: 'Starting price / month' },
  { title: 'AI Automations', price: '₹9,000', detail: 'Starting price / month', extra: 'WhatsApp, voice calls & ITFY' },
];

const CAMPAIGN_BENEFITS = [
  'Multiple channels, one integrated platform',
  'Campaign execution & automation',
  'CRM integration & performance analytics',
  'Scalable, reliable support',
];

export default function PromotionsSection() {
  const campaignQuoteLink = buildWaHref(
    CONTACTS.main.whatsapp,
    'Hi Avyukta, please share the latest volume slabs and route details for omnichannel campaigns.'
  );

  return (
    <section className="section dark promo-section" id="promotions">
      <div className="container">
        <div className="promo-header">
          <div className="promo-heading-copy">
            <div className="kicker">Reach More · Generate Leads · Convert Faster</div>
            <h2>Omnichannel Promotions &amp; Marketing</h2>
            <p className="lead">
              Outbound lead generation and business promotions for BFSI, elections, surveys and multiple industries.
            </p>
          </div>
          <a className="btn wa promo-header-cta" href={campaignQuoteLink} target="_blank" rel="noopener noreferrer">
            Request campaign rates
          </a>
        </div>

        <div className="promo-block">
          <div className="promo-block-heading">
            <div>
              <span className="promo-eyebrow">Campaigns</span>
              <h3>Starting rates</h3>
            </div>
            <span className="promo-rate-note">Starting prices; ask us for volume slabs</span>
          </div>

          <div className="promo-rate-grid">
            {CAMPAIGN_RATES.map((item) => (
              <article className="promo-rate-card" key={item.title}>
                <span className="promo-rate-icon" aria-hidden="true">{item.icon}</span>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <div className="promo-rate-value">
                  <strong>{item.price}</strong>
                  <span>{item.unit}</span>
                </div>
              </article>
            ))}
          </div>
          <p className="promo-fine-print">
            Rates are indicative starting prices and may vary by volume and route; applicable taxes extra. Confirm the current slab and billing terms with our team.
          </p>
        </div>

        <div className="promo-detail-grid">
          <article className="promo-panel">
            <span className="promo-eyebrow">Campaign channels</span>
            <h3>More ways to reach your audience</h3>
            <div className="promo-service-list">
              {CAMPAIGN_SERVICES.map((service) => (
                <span className="promo-service-chip" key={service}>{service}</span>
              ))}
            </div>
          </article>

          <article className="promo-panel" id="industry-use-cases">
            <span className="promo-eyebrow">Built for multiple industries</span>
            <h3>One platform, many use cases</h3>
            <div className="promo-industry-grid">
              {INDUSTRIES.map((industry) => (
                <div className="promo-industry" key={industry.title}>
                  <strong>{industry.title}</strong>
                  <span>{industry.detail}</span>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="promo-digital-panel" id="web-digital-ai">
          <div className="promo-digital-heading">
            <span className="promo-eyebrow">Web, Digital &amp; AI</span>
            <h3>Build your digital presence and automate outreach</h3>
            <p>Starting options for web development, digital marketing and AI automation.</p>
          </div>
          <div className="promo-digital-grid">
            {DIGITAL_SERVICES.map((service) => (
              <article className="promo-digital-card" key={service.title}>
                <h4>{service.title}</h4>
                {service.extra && <p>{service.extra}</p>}
                <div className="promo-digital-price">
                  <strong>{service.price}</strong>
                  <span>{service.detail}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="promo-benefits" aria-label="Campaign platform benefits">
          {CAMPAIGN_BENEFITS.map((benefit, index) => (
            <div className="promo-benefit" key={benefit}>
              <span aria-hidden="true">{['✦', '↗', '▥', '✓'][index]}</span>
              <strong>{benefit}</strong>
            </div>
          ))}
        </div>

        <div className="promo-footer-cta">
          <div>
            <h3>Explore campaigns or continue to CRM pricing &amp; samples.</h3>
            <p>Get a volume-based campaign quote, or compare the CRM plans and AI voice demos.</p>
          </div>
          <div className="promo-footer-actions">
            <a className="btn wa" href={campaignQuoteLink} target="_blank" rel="noopener noreferrer">
              Ask for volume slabs
            </a>
            <a className="btn primary" href="#plans">Explore CRM pricing</a>
            <a className="promo-samples-link" href="#voice-samples">Listen to AI samples</a>
          </div>
        </div>
      </div>
    </section>
  );
}
