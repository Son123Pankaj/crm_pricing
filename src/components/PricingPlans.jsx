import React from 'react';
import { crmBundles } from '../data/pricingData';
import { formatMoney } from '../data/ecosystem';

export default function PricingPlans({ onOpenPurchaseModal, onLoadBundle, currency }) {
  return (
    <section className="section" id="plans" data-html2canvas-ignore>
      <div className="container">
        <div className="kicker">SaaS Commercials</div>
        <h2>Start small. Add anything.</h2>
        <p className="lead">
          Keep the CRM affordable with a <b style={{ color: 'var(--text)' }}>₹7,000 minimum monthly billing</b> and add communication, AI and telecom components independently. Avyukta also supports subscription, purchase and EMI commercial models for eligible deployments.
        </p>

        {/* Pricing Cards Grid */}
        <div className="prices">
          <article className="price">
            <span className="tag">STARTER</span>
            <h3>CRM Starter</h3>
            <div className="money">{formatMoney(crmBundles[5].price, currency)} <small>/ month</small></div>
            <ul>
              <li>5 users</li>
              <li>Lead & contact management</li>
              <li>Pipeline, stages & follow-ups</li>
              <li>Tasks / SOD</li>
              <li>Proposals, proforma & invoice</li>
              <li>Tickets & dashboards</li>
            </ul>
            <a className="btn" href="#module-estimate" onClick={() => onLoadBundle(5)}>Load Starter estimate</a>
          </article>

          <article className="price pop">
            <span className="tag">MOST POPULAR</span>
            <h3>CRM Growth</h3>
            <div className="money">{formatMoney(crmBundles[10].price, currency)} <small>/ month</small></div>
            <ul>
              <li>10 users</li>
              <li>Everything in Starter</li>
              <li>Advanced allocation</li>
              <li>Email integration</li>
              <li>Automation</li>
              <li>Omni-channel history</li>
              <li>API access</li>
            </ul>
            <a className="btn" href="#module-estimate" onClick={() => onLoadBundle(10)}>Load Growth estimate</a>
          </article>

          <article className="price">
            <span className="tag">BUSINESS</span>
            <h3>CRM Business</h3>
            <div className="money">{formatMoney(crmBundles[25].price, currency)} <small>/ month</small></div>
            <ul>
              <li>25 users</li>
              <li>Everything in Growth</li>
              <li>Advanced analytics</li>
              <li>Advanced automation</li>
              <li>Advanced dashboards</li>
              <li>Priority support</li>
            </ul>
            <a className="btn" href="#module-estimate" onClick={() => onLoadBundle(25)}>Load Business estimate</a>
          </article>

          <article className="price">
            <span className="tag">ENTERPRISE</span>
            <h3>Custom</h3>
            <div className="money">Let's talk</div>
            <ul>
              <li>Custom users</li>
              <li>Custom workflows</li>
              <li>Advanced integrations</li>
              <li>Multi-business support</li>
              <li>Dedicated implementation</li>
              <li>Enterprise support</li>
            </ul>

            <button 
              type="button" 
              className="btn primary" 
              data-purchase-trigger
              style={{ width: '100%', justifyContent: 'center', marginTop: '15px' }} 
              onClick={onOpenPurchaseModal}
            >
              View Purchase Model Prices
            </button>
          </article>
        </div>

        {/* Addon Pack Cards */}
        <div className="addons">
          <article className="addon">
            <div className="icon">◉</div>
            <h3>Avyukta WABA</h3>
            <p>Managed WhatsApp Business channel with CRM connectivity.</p>
            <strong>₹3,000 / 2 scans</strong>
          </article>
          <article className="addon">
            <div className="icon">◎</div>
            <h3>Avyukta Meta</h3>
            <p>Meta / WhatsApp integration, campaigns and automation.</p>
            <strong>₹2,000 / 10 scans</strong>
          </article>
          <article className="addon">
            <div className="icon">✦</div>
            <h3>AI Hire</h3>
            <p>AI screening, structured interviews, scoring and candidate workflow.</p>
            <strong>₹3,000 / month</strong>
          </article>
          <article className="addon">
            <div className="icon">∞</div>
            <h3>AI Tokens</h3>
            <p>Usage wallet across supported AI services.</p>
            <strong>Actual cost + 10%</strong>
          </article>
        </div>
      </div>
    </section>
  );
}
