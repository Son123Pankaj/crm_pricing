import { crmBundles, fxRates } from './pricingData.js';

export const walkthroughs = {
  ecosystem: {
    title: 'Complete Avyukta ecosystem',
    tag: 'Platform Tour',
    thumb: '/avyukta_crm_hero.png',
    embed: 'https://drive.google.com/file/d/1NiGGVSAusR3K8tZgk6vre5mjPYEBxlSD/preview',
    url: 'https://drive.google.com/file/d/1NiGGVSAusR3K8tZgk6vre5mjPYEBxlSD/view'
  },
  crm: youtube('Dialer, CRM and task management', 'tK4f87RQKQg', 'CRM Demo'),
  dialer: youtube('Predictive dialer and SaaS plans', '2WvrowNpyGc', 'Dialer & Plans'),
  agent: youtube('Agent workspace and softphone login', '6AXDV1mXCOs', 'Agent Console')
};

function youtube(title, id, tag = 'Video Walkthrough') {
  return {
    title,
    tag,
    thumb: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg',
    embed: 'https://www.youtube-nocookie.com/embed/' + id + '?playsinline=1&autoplay=1&rel=0&modestbranding=1',
    url: 'https://www.youtube.com/watch?v=' + id
  };
}

export const modules = [
  { id: 'hireai', name: 'Hire AI', group: 'AI & HR', desc: 'Screen candidates with voice and text interviews, score responses and send WhatsApp invitations.', rate: 600, tokens: 8000, url: 'https://www.avyukta.in/aihire', video: 'ecosystem' },
  { id: 'hris', name: 'Avyukta HRIS', group: 'AI & HR', desc: 'Manage payroll, digital onboarding, offer letters and employee documents.', rate: 500, tokens: 2000, url: 'https://www.avyukta.in/crm', video: 'crm' },
  { id: 'lms', name: 'Avyukta LMS', group: 'AI & HR', desc: 'Build learning paths, assess skills and issue completion certificates.', rate: 400, tokens: 3000, url: 'https://www.avyukta.in/crm', video: 'ecosystem' },
  { id: 'blitz', name: 'Avyukta Blitz', group: 'AI & HR', desc: 'Discover and enrich leads, then coordinate outreach across voice, WhatsApp, SMS and email.', rate: 800, tokens: 10000, url: 'https://www.avyukta.in/promotions', video: 'ecosystem' },
  { id: 'aihrms', name: 'AI HRMS (AI Camera)', group: 'AI & HR', desc: 'Connect CCTV attendance, shift logs and occupancy monitoring to payroll.', rate: 700, tokens: 8000, url: 'https://www.avyukta.in/2026', video: 'ecosystem' },
  { id: 'sales', name: 'Sales CRM', group: 'Core CRM & voice', desc: 'Track leads, sales pipelines, follow-ups and targets.', rate: 1200, tokens: 3000, url: 'https://avyukta.in/features/', video: 'crm' },
  { id: 'dialer', name: 'Dialer & Unified IP-PBX', group: 'Core CRM & voice', desc: 'Use predictive dialing, video, audio, text chat, file uploads and screen sharing.', rate: 600, tokens: 5000, url: 'https://www.avyukta.in/domestic', video: 'dialer' },
  { id: 'omni', name: 'Omni Channels', group: 'Core CRM & voice', desc: 'Connect WABA, Meta, RCS, SMS and email to customer records.', unit: 'pack', tokens: 5000, url: 'https://wa.avyukta.in/', video: 'agent',
    options: [{ name: 'Avyukta WABA', rate: 3000 }, { name: 'Avyukta Meta', rate: 2000 }, { name: 'Full Omni Pack', rate: 7000 }] },
  { id: 'ticketing', name: 'Ticketing & Accounts CRM', group: 'Core CRM & voice', desc: 'Route support tickets, track SLAs, issue invoices and send payment reminders.', rate: 500, tokens: 2000, url: 'https://avyukta.in/brochure', video: 'crm' },
  { id: 'telco', name: 'Telco / Trunk Channels', unit: 'channel', tokens: 0,
    options: [{ name: 'SIP Trunk', rate: 1000 }, { name: 'VoIP Convo / CC', rate: 900 }, { name: 'PRI / GSM / Analog', rate: 800 }] }
];

export const presets = [
  { name: 'Small sales team', ids: ['sales', 'ticketing'], qty: 5 },
  { name: 'Call center', ids: ['sales', 'dialer', 'telco'], qty: 10 },
  { name: 'HR & hiring', ids: ['hireai', 'hris', 'lms', 'aihrms'], qty: 5 },
  { name: 'Full ecosystem', ids: modules.map(m => m.id), qty: 5 }
];

export function configureModules(ids = ['sales'], qty = 5) {
  return Object.fromEntries(modules.map(({ id }) => [id, { selected: ids.includes(id), qty, option: 0 }]));
}

export function configureBundle(seats) {
  const selection = configureModules(['sales'], seats);
  selection.sales.bundleSeats = seats;
  return selection;
}

export function formatMoney(amountINR, currency) {
  const { sym, rate } = fxRates[currency];
  return sym + (amountINR * rate).toLocaleString(currency === 'INR' ? 'en-IN' : 'en-US', { maximumFractionDigits: 2 });
}

export function modulePricing(module, state) {
  const bundle = module.id === 'sales' && state.bundleSeats === Number(state.qty) && crmBundles[state.bundleSeats];
  if (bundle) return { name: bundle.name + ' bundle', rate: bundle.price / state.bundleSeats };
  const variant = module.options?.[state.option];
  return { name: variant ? module.name + ' — ' + variant.name : module.name, rate: variant?.rate ?? module.rate };
}

export function moduleQuote(selection, months, factor, includeGst) {
  const lines = modules.filter(m => selection[m.id].selected).map(m => {
    const { name, rate } = modulePricing(m, selection[m.id]);
    const qty = Math.max(1, Math.min(5000, Number(selection[m.id].qty) || 1));
    return { name, qty, unit: m.unit || 'user', rate, monthly: qty * rate, tokens: m.tokens };
  });
  const monthly = lines.reduce((sum, line) => sum + line.monthly, 0);
  const gross = monthly * months;
  const net = Math.round(gross * factor * 100) / 100;
  const gst = includeGst ? Math.round(net * 18) / 100 : 0;
  return { lines, monthly, gross, discount: gross - net, gst, total: net + gst, tokens: lines.reduce((sum, line) => sum + line.tokens, 0) };
}
