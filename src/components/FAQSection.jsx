import React from 'react';

const FAQS = [
  {
    question: 'What is Avyukta IntelliCall CRM?',
    answer: 'Avyukta IntelliCall brings CRM, sales workflows, HRMS, telephony, WhatsApp, AI calling and customer support tools together in one connected business platform.',
    links: [
      { label: 'Explore CRM features', href: '#features' },
      { label: 'View platform modules', href: '#crm' },
    ],
  },
  {
    question: 'Which business workflows and modules does the platform cover?',
    answer: 'The platform catalogue includes sales and CRM workflows, HRMS, tasks, ticketing, accounts, dialer and telephony, omnichannel communication, AI and integrations. Availability depends on the selected plan, configuration and add-ons.',
    links: [
      { label: 'Explore the feature catalogue', href: '#features' },
      { label: 'View CRM modules', href: '#crm' },
    ],
  },
  {
    question: 'What are the monthly CRM plan prices?',
    answer: 'The published SaaS plans start at ₹7,000 per month for Starter (5 users), ₹12,000 per month for Growth (10 users), and ₹20,000 per month for Business (25 users). Enterprise pricing is custom. Add-ons and communication usage may be priced separately.',
    links: [
      { label: 'Compare CRM plans', href: '#plans' },
      { label: 'Use the price calculator', href: '#module-estimate' },
    ],
  },
  {
    question: 'Can Avyukta CRM be hosted on-premise?',
    answer: 'The published deployment choices are hosted/cloud, self-hosted and on-premise. Purchase and EMI commercial models are also available for eligible deployments; confirm requirements and terms with the sales team.',
    links: [
      { label: 'See deployment options', href: 'https://www.avyukta.in/architecture.php' },
      { label: 'Contact the sales team', href: '#contact' },
    ],
  },
  {
    question: 'Which calling and telephony options are available?',
    answer: 'The listed calling models include connecting an existing SIP trunk, procuring DID numbers and using optimized routing for domestic or worldwide voice operations. Available tariffs depend on the selected calling plan.',
    links: [
      { label: 'Estimate trunk channel pricing', href: '#module-estimate' },
    ],
  },
  {
    question: 'Which omnichannel campaign services are offered?',
    answer: 'Published campaign services include OBD (079/080) and Press 1, bulk email, DLT SMS, virtual WhatsApp, RCS, official Meta WhatsApp (Green Tick), GSM Gateway, manual and predictive dialers, and survey campaigns.',
    links: [
      { label: 'Explore promotions and marketing', href: '#promotions' },
    ],
  },
  {
    question: 'What are the starting rates for campaign services?',
    answer: 'Published starting rates are OBD (079/080) and Press 1 at 8.8 paise per 15 seconds, bulk email at 8.8 paise, DLT SMS and virtual WhatsApp at 11 paise per message, and RCS at 38.5 paise per message. Rates may vary by volume and route; applicable taxes are extra. Ask the team to confirm current slabs and billing terms.',
    links: [
      { label: 'View campaign services', href: '#promotions' },
      { label: 'Request a volume quote', href: '#contact' },
    ],
  },
  {
    question: 'What web, digital marketing and AI services are available?',
    answer: 'Published starting prices are website development from ₹6,000, SMO/SEO from ₹6,000 per month, and AI automations for WhatsApp, voice calls and ITFY from ₹9,000 per month. Confirm the scope and final quote with the team.',
    links: [
      { label: 'See Web, Digital & AI services', href: '#promotions' },
      { label: 'Contact the sales team', href: '#contact' },
    ],
  },
  {
    question: 'Can I listen to Avyukta AI voice call samples?',
    answer: 'Yes. The website features three two-way AI call demos for Sales Qualification, Customer Support and Payment Reminder, each playable in both English and Hindi.',
    links: [
      { label: 'Listen to AI voice samples', href: '#voice-samples' },
    ],
  },
  {
    question: 'How can I contact Avyukta for pricing or a campaign quote?',
    answer: 'Call the India sales line at +91 85600 00600 or email leads@avyukta.in. For campaign pricing, ask the team to confirm the latest volume slabs, route and applicable taxes.',
    links: [
      { label: 'View contact details', href: '#contact' },
      { label: 'Request campaign rates', href: '#promotions' },
    ],
  },
];

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: `${faq.answer} ${faq.links.map((link) => link.label).join('. ')}.`,
    },
  })),
};

export default function FAQSection() {
  return (
    <section className="section faq-section" id="faq">
      <div className="container">
        <div className="kicker">FAQs</div>
        <h2>Avyukta IntelliCall FAQs</h2>
        <p className="lead">
          Answers about CRM plans, deployment, calling, campaign rates, digital services and AI voice samples.
        </p>

        <div className="faq-list">
          {FAQS.map((faq) => (
            <details className="faq-item" key={faq.question}>
              <summary>{faq.question}</summary>
              <div className="faq-answer">
                <p>{faq.answer}</p>
                <div className="faq-links">
                  {faq.links.map((link) => (
                    <a href={link.href} key={link.href}>{link.label}</a>
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
    </section>
  );
}
