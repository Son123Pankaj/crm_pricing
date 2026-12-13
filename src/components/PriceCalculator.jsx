import React, { useState, useId } from 'react';
import { fxRates, billingOptions, addOnsList, calculateQuoteTotals, crmBundles } from '../data/pricingData';
import { CONTACTS, buildWaHref } from '../data/contacts';

export default function PriceCalculator({ bundleSeats, currency, setCurrency }) {
  const [seatsInput, setSeatsInput] = useState(String(bundleSeats || 5));
  const [billingCycle, setBillingCycle] = useState('1'); // '1', '.95', '.90', '.85'
  const [selectedAddons, setSelectedAddons] = useState({});
  const [leadEmail, setLeadEmail] = useState('');
  const [quoteFeedback, setQuoteFeedback] = useState({ type: '', text: '', summary: '' });
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [pdfDownloadError, setPdfDownloadError] = useState('');

  const seatsId = useId();
  const billingId = useId();
  const currencyId = useId();
  const emailId = useId();

  const bundle = Number(seatsInput) === bundleSeats ? crmBundles[bundleSeats] : null;
  const quote = calculateQuoteTotals({ seats: seatsInput, billingFactor: billingCycle, currency, selectedAddons, bundleSeats: bundle && bundleSeats });
  const seats = quote.seats;
  const curr = fxRates[currency] || fxRates.INR;
  const formatAmount = (val) => val.toLocaleString(currency === 'INR' ? 'en-IN' : 'en-US');

  const handleSeatChange = (delta) => {
    const next = Math.max(1, Math.min(1000, seats + delta));
    setSeatsInput(String(next));
  };

  const handleSeatInput = (e) => {
    const raw = e.target.value;
    if (raw === '') {
      setSeatsInput('');
      return;
    }
    const parsed = parseInt(raw, 10);
    if (!Number.isNaN(parsed)) {
      setSeatsInput(String(Math.min(1000, Math.max(0, parsed))));
    }
  };

  const handleSeatBlur = () => {
    setSeatsInput(String(seats));
  };

  const handleAddonToggle = (id) => {
    setSelectedAddons(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const baseConv = quote.base;
  const addonsConv = quote.addons;
  const discountConv = quote.discount;
  const totalConv = quote.total;
  const { hasUsageAddon } = quote;

  const billingLabel = billingOptions.find(b => b.value === billingCycle)?.label.split('—')[0].trim() || 'Monthly';

  const buildQuoteSummary = (recipientEmail) => {
    const addonsText = quote.addonNames.length ? quote.addonNames.join(', ') : 'None';
    return [
      bundle ? bundle.name + ' bundle estimate' : 'Avyukta IntelliCall CRM Quote Estimate',
      `Email: ${recipientEmail}`,
      `Seats: ${seats}`,
      `Billing: ${billingLabel}`,
      `Currency: ${currency}`,
      `CRM Platform: ${curr.sym}${formatAmount(baseConv)}`,
      `Add-ons (${addonsText}): ${curr.sym}${formatAmount(addonsConv)}${hasUsageAddon ? ' + usage' : ''}`,
      `Discount: ${discountConv > 0 ? `- ${curr.sym}${formatAmount(discountConv)}` : `${curr.sym}0`}`,
      `Estimated monthly total: ${curr.sym}${formatAmount(totalConv)} (excl. taxes)`
    ].join('\n');
  };

  const handleSendQuote = (e) => {
    e.preventDefault();
    const cleanEmail = leadEmail.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setQuoteFeedback({
        type: 'error',
        text: 'Please enter a valid email address.',
        summary: ''
      });
      return;
    }

    const summary = buildQuoteSummary(cleanEmail);
    setQuoteFeedback({
      type: 'success',
      text: `Quote summary prepared for ${cleanEmail} (${curr.sym}${formatAmount(totalConv)}). Send it directly via WhatsApp or Email below:`,
      summary
    });
  };

  const handleDownloadPDF = async () => {
    const element = document.getElementById('calculator');
    if (!element) {
      setPdfDownloadError('The price calculator could not be found. Please refresh the page and try again.');
      return;
    }

    setIsDownloadingPdf(true);
    setPdfDownloadError('');

    try {
      const { default: html2pdf } = await import('html2pdf.js');
      const backgroundColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--bg')
        .trim() || '#f5f0e6';
      const options = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: 'Avyukta_IntelliCall_CRM_Quote.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'landscape' }
      };

      await html2pdf().set(options).from(element).save();
    } catch (error) {
      console.error('PDF download failed.', error);
      setPdfDownloadError('PDF download failed. Please try again.');
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  return (
    <section className="section dark" id="pdf-zone">
      <div className="container">
        <div className="kicker" data-html2canvas-ignore>Your Business. Your CRM.</div>
        <h2 data-html2canvas-ignore>Make it your own.</h2>
        <p className="lead" data-html2canvas-ignore>
          Create your own custom fields, stages and dispositions. And when your workflow needs more than configuration, Avyukta can be modified specifically for your business.
        </p>
        <a className="eco-link" href="#module-estimate">Price individual AI, HR, CRM and telecom modules →</a>

        {/* Interactive Calculator Engine */}
        <div className="calculator" id="calculator">
          <div className="calcbox">
            <div className="kicker">PRICE CALCULATOR</div>
            <h2 style={{ fontSize: '34px', margin: '8px 0' }}>Build your Avyukta stack.</h2>
            {bundle && <strong>{bundle.name} · {bundleSeats} included seats</strong>}
            <p className="lead">
              Enter seats, choose add-ons and select the billing cycle. The payable software total updates instantly.
            </p>

            <div className="calcgrid">
              {/* Seats Counter */}
              <div className="field">
                <label htmlFor={seatsId}>Number of seats</label>
                <div className="seatrow">
                  <button 
                    className="navbtn icon-only" 
                    type="button" 
                    aria-label="Decrease seats"
                    onClick={() => handleSeatChange(-1)}
                    data-html2canvas-ignore
                  >
                    −
                  </button>
                  <input 
                    id={seatsId}
                    type="number" 
                    min="1" 
                    max="1000" 
                    value={seatsInput} 
                    onChange={handleSeatInput}
                    onBlur={handleSeatBlur}
                  />
                  <button 
                    className="navbtn icon-only" 
                    type="button" 
                    aria-label="Increase seats"
                    onClick={() => handleSeatChange(1)}
                    data-html2canvas-ignore
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Billing Cycle */}
              <div className="field">
                <label htmlFor={billingId}>Subscription type</label>
                <select id={billingId} value={billingCycle} onChange={(e) => setBillingCycle(e.target.value)}>
                  {billingOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              {/* Multi-Currency */}
              <div className="field">
                <label htmlFor={currencyId}>Currency</label>
                <select id={currencyId} value={currency} onChange={(e) => setCurrency(e.target.value)}>
                  {Object.entries(fxRates).map(([k, v]) => (
                    <option key={k} value={k}>{v.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Add-ons Checkboxes */}
            <div style={{ marginTop: '18px' }}>
              <div style={{ fontSize: '12px', color: 'var(--muted)' }}>Select add-ons</div>
              <div className="addonchecks">
                {addOnsList.map(item => {
                  const itemPrice = item.priceINR > 0 
                    ? `${curr.sym}${formatAmount(Math.round(item.priceINR * curr.rate))}${item.labelSuffix}`
                    : item.note;

                  return (
                    <label key={item.id} className="addoncheck">
                      <input 
                        type="checkbox" 
                        checked={!!selectedAddons[item.id]} 
                        onChange={() => handleAddonToggle(item.id)} 
                      />
                      <span>{item.name} — <strong style={{ color: 'var(--cyan)' }}>{itemPrice}</strong></span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Billing Discount Notice */}
            <div className="discount">
              <b>Billing discounts:</b> Quarterly 5% · Half yearly 10% · Annual 15%
            </div>
          </div>

          {/* Real-time Calculation Summary Box */}
          <div className="totalbox">
            <div className="live"><i /> LIVE PRICE</div>
            <h3>Estimated monthly price</h3>
            <div className="totalprice" id="finalPrice">
              {curr.sym}{formatAmount(totalConv)}
            </div>

            <div className="totalmeta">
              <span>Seats</span>
              <span>{seats}</span>
            </div>
            <div className="totalmeta">
              <span>CRM platform</span>
              <span>{curr.sym}{formatAmount(baseConv)}</span>
            </div>
            <div className="totalmeta">
              <span>Add-ons</span>
              <span>{curr.sym}{formatAmount(addonsConv)}{hasUsageAddon ? ' + usage' : ''}</span>
            </div>
            <div className="totalmeta">
              <span>Discount</span>
              <span>{discountConv > 0 ? `- ${curr.sym}${formatAmount(discountConv)}` : `${curr.sym}0`}</span>
            </div>
            <div className="totalmeta">
              <span>Billing</span>
              <span>{billingLabel}</span>
            </div>

            <div className="taxnote">
              <b>All prices exclude taxes.</b><br />
              Applicable taxes shall be charged as per published rates by{' '}
              <a href="https://www.dialerindia.com/pay" target="_blank" rel="noopener noreferrer">
                Dialer India / Pay
              </a>.
            </div>

            {/* Lead Capture & PDF Export */}
            <form onSubmit={handleSendQuote} className="lead-capture-box" data-html2canvas-ignore noValidate>
              <label htmlFor={emailId} className="sr-only">Email address for quote</label>
              <input 
                id={emailId}
                type="email" 
                placeholder="Email to include in your quote" 
                value={leadEmail}
                onChange={(e) => setLeadEmail(e.target.value)}
                required 
              />
              <div className="btn-group">
                <button type="submit" className="btn primary">Prepare Quote</button>
                <button
                  type="button"
                  className="btn"
                  onClick={handleDownloadPDF}
                  disabled={isDownloadingPdf}
                  aria-busy={isDownloadingPdf}
                >
                  {isDownloadingPdf ? 'Generating PDF…' : '⬇ Download PDF'}
                </button>
              </div>
              {quoteFeedback.text && (!quoteFeedback.summary || quoteFeedback.summary === buildQuoteSummary(leadEmail.trim())) && (
                <div
                  className={`calc-feedback ${quoteFeedback.type === 'error' ? 'is-error' : 'is-success'}`}
                  role={quoteFeedback.type === 'error' ? 'alert' : 'status'}
                >
                  <p>{quoteFeedback.text}</p>
                  {quoteFeedback.summary && (
                    <div className="calc-feedback-actions">
                      <a
                        className="btn wa"
                        href={buildWaHref(CONTACTS.main.whatsapp, quoteFeedback.summary)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Send via WhatsApp
                      </a>
                      <a
                        className="btn"
                        href={`mailto:${CONTACTS.email.actual}?subject=${encodeURIComponent('Avyukta IntelliCall CRM Quote Request')}&body=${encodeURIComponent(quoteFeedback.summary)}`}
                      >
                        Open Email App
                      </a>
                    </div>
                  )}
                </div>
              )}
              {pdfDownloadError && <p className="pdf-error" role="alert">{pdfDownloadError}</p>}
            </form>
          </div>
        </div>

        {/* Custom Development Feature Cards */}
        <div className="addons" data-html2canvas-ignore>
          <article className="addon">
            <div className="icon">⌘</div>
            <h3>Custom Fields</h3>
            <p>Create the fields your business actually needs — without forcing your process into a generic CRM.</p>
            <strong>Included in CRM</strong>
          </article>
          <article className="addon">
            <div className="icon">◆</div>
            <h3>Custom Stages</h3>
            <p>Build your own sales, support, collection, hiring or operational workflows.</p>
            <strong>Configure your process</strong>
          </article>
          <article className="addon">
            <div className="icon">⚙</div>
            <h3>Business-Specific Changes</h3>
            <p>Custom software changes designed around your exact workflow and requirements.</p>
            <strong>From ₹700 / hour</strong>
          </article>
          <article className="addon">
            <div className="icon">∞</div>
            <h3>Development Packs</h3>
            <p>Bundle development capacity for larger business-specific changes.</p>
            <strong>Up to 100 hrs / pack</strong>
          </article>
        </div>

        <div className="note" style={{ marginTop: '18px', color: 'var(--muted)', fontSize: '13px' }} data-html2canvas-ignore>
          <strong>Custom development:</strong> Software changes specific to your business start at <b>₹700/hour</b>. Development packs can include <b>up to 100 hours</b>. Final scope, effort and delivery are confirmed before implementation.
        </div>
      </div>
    </section>
  );
}
