import React, { useEffect, useId, useRef } from 'react';
import { purchaseModels } from '../data/pricingData';
import { formatMoney } from '../data/ecosystem';

export default function PurchaseModal({ isOpen, onClose, currency, onRequest }) {
  const cost = value => value.startsWith('₹') ? formatMoney(Number(value.slice(1).replaceAll(',', '')), currency) : value;
  const titleId = useId();
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector('button')?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
      } else if (event.key === 'Tab') {
        const controls = dialogRef.current?.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])');
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      window.requestAnimationFrame(() => {
        const fallback = document.querySelector('[data-purchase-trigger]');
        const focusTarget = previousFocus && previousFocus !== document.body ? previousFocus : fallback;
        focusTarget?.focus?.();
      });
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay active"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal-card" ref={dialogRef}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
          ×
        </button>

        <div className="modal-step active">
            <div className="kicker">Enterprise Commercials</div>
            <h2 id={titleId} style={{ margin: '10px 0 12px', fontSize: '28px' }}>One-Time Purchase Models</h2>
            <p className="lead" style={{ fontSize: '14px', marginBottom: '18px' }}>
              Indicative pricing and terms are shown below. Contact Avyukta to confirm scope, taxes and current availability.
            </p>

            <div className="purchase-table-wrapper">
              <table className="purchase-table">
                <thead>
                  <tr>
                    <th>Model</th>
                    <th>Min. Seats</th>
                    <th>Rate / Seat</th>
                    <th>ONE TIME Cost</th>
                    <th>Paid PoC (7 Days)</th>
                    <th>White Labelling</th>
                    <th>Customization (Mandays)</th>
                    <th>Support NoC</th>
                    <th>Enquiry</th>
                  </tr>
                </thead>
                <tbody>
                  {purchaseModels.map((row) => (
                    <tr key={row.model}>
                      <td><strong>{row.model}</strong></td>
                      <td>{row.seats}</td>
                      <td>{cost(row.rate)}</td>
                      <td style={{ color: 'var(--cyan)', fontWeight: 600 }}>{cost(row.cost)}</td>
                      <td>{cost(row.poc)}</td>
                      <td>{cost(row.whiteLabel)}</td>
                      <td>{row.mandays}</td>
                      <td>{row.noc}</td>
                      <td><button className="eco-link" onClick={() => onRequest(row.model + ' · one-time purchase ' + cost(row.cost))}>Request {row.model}</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="purchase-terms">
              <b>Commercial notes</b>
              <ol>
                <li>Server / Hosting not included & would either be : Self Hosted / Premised / 3rd Party / Add On Hosted Rates from Avyukta.</li>
                <li>AI Tokens not included and would be charged as per actuals + 10% Platform Fee.</li>
                <li>SIP, VoIP, GSM, GSM Hosting shall be charged above the mentioned price.</li>
                <li>All Customizations @ ₹700 / Man-hour or ₹5,600 / Manday (1 Manday = 6 Man Hours of actual task time).</li>
                <li>Single platform : [HRMS + Ticketing + Sales + Accounts + Dialer with AI / Meta / SMS / email / WhatsApp / GSM/SIP/PRI/Analog/VoIP platforms with CPAAS, UCAAS capabilities] under BYO-X plans.</li>
              </ol>
            </div>

            <button type="button" className="btn" style={{ width: '100%', justifyContent: 'center', marginTop: '20px' }} onClick={onClose}>
              Close Window
            </button>
        </div>
      </div>
    </div>
  );
}
