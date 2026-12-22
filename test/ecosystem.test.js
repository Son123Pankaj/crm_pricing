import test from 'node:test';
import assert from 'node:assert/strict';
import { configureBundle, configureModules, moduleQuote, presets } from '../src/data/ecosystem.js';
import { calculateQuoteTotals } from '../src/data/pricingData.js';

test('CRM bundle, seat tiers and individual modules retain their respective prices', () => {
  assert.equal(calculateQuoteTotals({ seats: 5 }).totalINR, 7000);
  assert.equal(calculateQuoteTotals({ seats: 25 }).totalINR, 25000);
  assert.equal(calculateQuoteTotals({ seats: 25, bundleSeats: 25 }).totalINR, 20000);
  assert.equal(calculateQuoteTotals({ seats: 26, bundleSeats: 25 }).totalINR, 22100);
  assert.equal(moduleQuote(configureModules(), 1, 1, false).total, 6000);
});

test('annual discount applies before estimated GST using the chosen pack and channel variants', () => {
  const selected = configureModules(['omni', 'telco'], 2);
  selected.omni.option = 1;
  selected.telco.option = 2;
  const quote = moduleQuote(selected, 12, 0.85, true);
  assert.deepEqual([quote.monthly, quote.gross, quote.discount, quote.gst, quote.total], [5600, 67200, 10080, 10281.6, 67401.6]);
  assert.equal(quote.tokens, 5000);
  assert.equal(quote.lines[0].name, 'Omni Channels — Avyukta Meta');
  assert.equal(moduleQuote(configureModules([]), 3, 0.95, true).total, 0);
});

test('HR estimate counts suggested tokens once per selected module', () => {
  const { ids, qty } = presets.find(p => p.name === 'HR & hiring');
  const quote = moduleQuote(configureModules(ids, qty), 1, 1, false);
  assert.equal(quote.monthly, 11000);
  assert.equal(quote.tokens, 21000);
});

test('loaded bundles keep their advertised price with add-ons, discount and tax', () => {
  const selection = configureBundle(25);
  selection.hris = { ...selection.hris, selected: true, qty: 2 };
  const quote = moduleQuote(selection, 3, 0.95, true);
  assert.equal(quote.monthly, 21000);
  assert.equal(quote.total, 70623);
  assert.equal(quote.lines.find(line => line.name === 'CRM Business bundle').rate, 800);
  selection.sales.qty = 24;
  assert.equal(moduleQuote(selection, 1, 1, false).monthly, 29800);
});
