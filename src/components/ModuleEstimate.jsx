import { useState, useRef } from 'react';
import { billingOptions, fxRates, purchaseModels } from '../data/pricingData';
import { modules, presets, configureModules, formatMoney, moduleQuote } from '../data/ecosystem';
import { CONTACTS, buildWaHref } from '../data/contacts';

export default function ModuleEstimate({ selection, setSelection, currency, setCurrency, onRequest, onPurchase }) {
  const [cycle, setCycle] = useState('1');
  const [gst, setGst] = useState(false);
  const [email, setEmail] = useState('');
  const [pdfStatus, setPdfStatus] = useState('');
  const printable = useRef(null);
  const billing = billingOptions.find(b => b.value === cycle);
  const quote = moduleQuote(selection, billing.months, billing.factor, gst);
  const money = value => formatMoney(value, currency);
  const period = billing.months + (billing.months === 1 ? ' month' : ' months');
  const breakdown = [
    ['Monthly subtotal', money(quote.monthly)],
    ['Billing period', period],
    ['Period subtotal', money(quote.gross)],
    ['Period discount', money(quote.discount)],
    [gst ? 'Estimated GST (18%)' : 'Taxes', gst ? money(quote.gst) : 'Excluded']
  ];
  const rows = [...breakdown, ['Period total (' + currency + ')', money(quote.total)]];
  const summary = ['Avyukta individual module estimate', ...quote.lines.map(l => l.name + ' · ' + l.qty + ' ' + l.unit + '(s) · ' + money(l.monthly) + '/mo'),
    ...rows.map(row => row.join(' — ')), 'Suggested AI tokens/month: ' + quote.tokens + ' (billed separately)'].join('\n');
  const seats = Math.max(0, ...quote.lines.filter(l => l.unit === 'user').map(l => l.qty));
  const buyPlan = seats && purchaseModels.find(plan => seats <= Number(plan.seats) || plan.seats === 'Unlimited Users');
  const licenseCost = buyPlan && Number(buyPlan.cost.slice(1).replaceAll(',', ''));
  const crmOnly = quote.lines.length === 1 && selection.sales.selected;

  function update(id, changes) {
    setSelection(prev => ({ ...prev, [id]: { ...prev[id], ...changes } }));
  }

  function exportCsv() {
    const records = [['Module', 'Quantity', 'Unit', 'Monthly unit rate (' + currency + ')', 'Monthly line total (' + currency + ')'],
      ...quote.lines.map(l => [l.name, l.qty, l.unit, money(l.rate), money(l.monthly)]), [], ...rows,
      ['Suggested AI tokens/month (billed separately)', quote.tokens]];
    const csv = records.map(row => row.map(cell => '"' + String(cell).replaceAll('"', '""') + '"').join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Avyukta_Module_Estimate.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function exportPdf() {
    setPdfStatus('Preparing PDF…');
    try {
      const { default: html2pdf } = await import('html2pdf.js');
      await html2pdf().set({ filename: 'Avyukta_Module_Estimate.pdf', margin: 10, html2canvas: { scale: 2, backgroundColor: getComputedStyle(document.body).backgroundColor } }).from(printable.current).save();
      setPdfStatus('');
    } catch {
      setPdfStatus('Download failed. Please try again.');
    }
  }

  return <div id="module-estimate" className="calculator">
    <div className="calcbox">
      <div className="kicker">Price calculator</div>
      <h2 className="module-title">Individual module calculator</h2>
      <p className="lead">Choose your modules and set the users, packs or channels for each one. For the five-seat ₹7,000/month Starter bundle, use the <a href="#pdf-zone">CRM stack calculator</a>.</p>
      <div className="calcgrid module-billing">
        <div className="field">
          <label htmlFor="module-cycle">Billing period</label>
          <select id="module-cycle" value={cycle} onChange={e => setCycle(e.target.value)}>
            {billingOptions.map(b => <option key={b.value} value={b.value}>{b.label}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="module-currency">Estimate currency</label>
          <select id="module-currency" value={currency} onChange={e => setCurrency(e.target.value)}>
            {Object.entries(fxRates).map(([id, fx]) => <option key={id} value={id}>{fx.label}</option>)}
          </select>
        </div>
      </div>
      <div className="module-caption">Team presets</div>
      <div className="eco-actions">{presets.map(p => <button className="btn" key={p.name} onClick={() => setSelection(configureModules(p.ids, p.qty))}>{p.name}</button>)}</div>
      <a className="mobile-estimate-link" href="#module-summary">View {period} estimate · {money(quote.total)} ↓</a>
      <div className="module-selection-head">
        <span className="module-caption">Select modules</span>
        <button className="eco-link" onClick={() => setSelection(prev => Object.fromEntries(Object.entries(prev).map(([id, state]) => [id, { ...state, selected: true }])))}>Select all modules</button>
        <button className="eco-link" onClick={() => { setSelection(configureModules()); setCycle('1'); setGst(false); }}>Reset modules</button>
      </div>
      <div className="addonchecks module-options">
      {modules.map(m => {
        const state = selection[m.id];
        const unit = m.unit || 'user';
        return <div className="addoncheck module-option" key={m.id}>
          <label className="module-toggle">
            <input type="checkbox" aria-label={m.name} checked={state.selected} onChange={e => update(m.id, { selected: e.target.checked })} />
            <span>{m.name}<strong>{money(m.options?.[state.option].rate ?? m.rate)} / {unit} per month</strong></span>
          </label>
          {state.selected && <div className="field module-quantity">
            {m.options && <select aria-label={m.name + ' option'} value={state.option} onChange={e => update(m.id, { option: Number(e.target.value) })}>
              {m.options.map((v, i) => <option key={v.name} value={i}>{v.name}</option>)}
            </select>}
            <label htmlFor={'qty-' + m.id}>{unit === 'user' ? 'Users' : unit === 'pack' ? 'Packs' : 'Channels'}</label>
            <div className="seatrow">
              <button type="button" className="navbtn icon-only" aria-label={'Decrease ' + m.name + ' quantity'} disabled={Number(state.qty) <= 1}
                onClick={() => update(m.id, { qty: Number(state.qty) - 1 })}>−</button>
              <input id={'qty-' + m.id} type="number" min="1" max="5000" aria-label={m.name + ' quantity'} value={state.qty}
                onChange={e => update(m.id, { qty: e.target.value === '' ? '' : Math.max(1, Math.min(5000, Math.trunc(Number(e.target.value)) || 1)) })}
                onBlur={() => { if (state.qty === '') update(m.id, { qty: 1 }); }} />
              <button type="button" className="navbtn icon-only" aria-label={'Increase ' + m.name + ' quantity'} disabled={Number(state.qty) >= 5000}
                onClick={() => update(m.id, { qty: Number(state.qty) + 1 })}>+</button>
            </div>
          </div>}
        </div>;
      })}
      </div>
      <label className="module-gst"><input type="checkbox" checked={gst} onChange={e => setGst(e.target.checked)} /> Include estimated 18% GST</label>
      <div className="discount"><b>Billing discounts</b> · Quarterly 5% · Half yearly 10% · Annual 15%</div>
    </div>
    <div className="totalbox module-summary" id="module-summary">
      <div ref={printable} className="module-print">
        <div className="live" data-html2canvas-ignore><i /> LIVE PRICE</div>
        <h3>{billing.months === 1 ? 'Estimated monthly price' : 'Estimated price for ' + period}</h3>
        <div className="totalprice">{money(quote.total)}</div>
        {quote.lines.length ? quote.lines.map(l => <div key={l.name} className="totalmeta"><span>{l.name} · {l.qty} {l.unit}(s)</span><b>{money(l.monthly)}/mo</b></div>) : <p>Select a module to build an estimate.</p>}
        {breakdown.map(([name, value]) => <div className="totalmeta" key={name}><span>{name}</span><b>{value}</b></div>)}
        <div className="taxnote"><b>Suggested AI tokens per month · {quote.tokens.toLocaleString('en-IN')}</b><br />Usage is billed separately. Sales will confirm the minimum billing and final proposal.</div>
      </div>
      <details><summary>How do tokens and the sandbox work?</summary><p>Tokens cover AI calls, chatbots and camera processing at actual usage plus a 10% platform fee. The ₹500 sandbox gives your team seven days to try the setup. You can also request a free 15-minute walkthrough.</p></details>
      {!!buyPlan && <p>Compare <button className="eco-link" onClick={onPurchase}>{buyPlan.model} purchase terms</button> at {money(licenseCost)} one time for {buyPlan.seats.toLowerCase().includes('unlimited') ? 'unlimited users' : buyPlan.seats + ' seats'}.
        {crmOnly && ' The licence price equals about ' + Math.ceil(licenseCost / (quote.monthly * billing.factor)) + ' months of this CRM subscription before tax.'} Hosting, support and usage can change the comparison.</p>}
      {quote.lines.length > 0 && <div className="module-export">
        <form className="lead-capture-box" onSubmit={e => { e.preventDefault(); window.location.href = 'mailto:' + CONTACTS.email.actual + '?cc=' + encodeURIComponent(email.trim()) + '&subject=Avyukta%20module%20estimate&body=' + encodeURIComponent(summary); }}>
          <label className="sr-only" htmlFor="module-email">Email copy (optional)</label>
          <input id="module-email" type="email" placeholder="Email copy (optional)" value={email} onChange={e => setEmail(e.target.value)} />
          <div className="btn-group">
            <button className="btn primary">Open email draft</button>
            <button type="button" className="btn" disabled={pdfStatus === 'Preparing PDF…'} onClick={exportPdf}>Download module PDF</button>
          </div>
        </form>
        <div className="eco-actions"><button className="btn" onClick={exportCsv}>Export CSV</button>
          <a className="btn wa" href={buildWaHref(CONTACTS.aiBot.whatsapp, summary)} target="_blank" rel="noreferrer">Share on WhatsApp</a></div>
        {pdfStatus && <p role="status">{pdfStatus}</p>}
      </div>}
      <button className="btn primary" onClick={() => onRequest(quote.lines.length ? summary : '')}>Request sandbox or demo</button>
    </div>
  </div>;
}
