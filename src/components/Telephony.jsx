import React from 'react';
import { callingPlans } from '../data/pricingData';

export default function Telephony() {
  return (
    <section className="section" id="telephony" data-html2canvas-ignore>
      <div className="container">
        <div className="kicker">Voice & Telephony</div>
        <h2>Pick your calling model.</h2>
        <p className="lead">
          Connect your existing SIP trunk, procure fresh DID numbers, or use our optimized routing for domestic and worldwide voice operations.
        </p>

        <div className="calling">
          {callingPlans.map((plan, i) => (
            <div key={i} className="callcard">
              <h3>{plan.icon} {plan.title}</h3>
              <p>{plan.desc}</p>
              <strong style={{ color: 'var(--cyan)' }}>{plan.tariff}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
