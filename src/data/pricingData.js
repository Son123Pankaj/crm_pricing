// Exchange Rates Configuration
export const fxRates = {
  INR: { rate: 1, sym: '₹', label: 'INR (₹)' },
  USD: { rate: 0.012, sym: '$', label: 'USD ($)' },
  AED: { rate: 0.044, sym: 'د.إ ', label: 'AED (د.إ)' },
  GBP: { rate: 0.0094, sym: '£', label: 'GBP (£)' },
  EUR: { rate: 0.011, sym: '€', label: 'EUR (€)' }
};

// Modularized CRM pricing tiers (Base INR)
export const pricingTiers = [
  { max: 5, type: 'flat', value: 7000 },
  { max: 10, type: 'perSeat', value: 1200 },
  { max: 25, type: 'perSeat', value: 1000 },
  { max: 50, type: 'perSeat', value: 850 },
  { max: 100, type: 'perSeat', value: 700 },
  { max: Infinity, type: 'perSeat', value: 650 }
];

export function calculateCrmBasePrice(seats) {
  const s = Math.max(1, Math.min(1000, parseInt(seats) || 1));
  const tier = pricingTiers.find(t => s <= t.max);
  return tier.type === 'flat' ? tier.value : s * tier.value;
}

export const crmBundles = {
  5: { name: 'CRM Starter', price: 7000 },
  10: { name: 'CRM Growth', price: 12000 },
  25: { name: 'CRM Business', price: 20000 }
};

export function calculateQuoteTotals({ seats, billingFactor = 1, currency = 'INR', selectedAddons = {}, bundleSeats } = {}) {
  const normalizedSeats = Math.max(1, Math.min(1000, parseInt(seats, 10) || 1));
  const selectedCurrency = fxRates[currency] || fxRates.INR;
  const factor = Number.isFinite(Number(billingFactor))
    ? Math.max(0, Math.min(1, Number(billingFactor)))
    : 1;
  const selectedAddonsList = addOnsList.filter((item) => selectedAddons[item.id]);
  const bundle = bundleSeats === normalizedSeats && crmBundles[bundleSeats];
  const baseINR = bundle ? bundle.price : calculateCrmBasePrice(normalizedSeats);
  const addonsINR = selectedAddonsList.reduce(
    (total, item) => total + item.priceINR * (item.perSeat ? normalizedSeats : 1),
    0
  );
  const subtotalINR = baseINR + addonsINR;
  const discountINR = Math.round(subtotalINR * (1 - factor) * 100) / 100;

  return {
    seats: normalizedSeats,
    currency: selectedCurrency,
    baseINR,
    addonsINR,
    discountINR,
    totalINR: subtotalINR - discountINR,
    base: Math.round(baseINR * selectedCurrency.rate),
    addons: Math.round(addonsINR * selectedCurrency.rate),
    discount: Math.round(discountINR * selectedCurrency.rate),
    total: Math.round((subtotalINR - discountINR) * selectedCurrency.rate),
    addonNames: selectedAddonsList.map((item) => item.name),
    hasUsageAddon: selectedAddonsList.some((item) => item.id === 'aitokens')
  };
}

export const billingOptions = [
  { value: '1', months: 1, factor: 1, label: 'Monthly — no discount' },
  { value: '.95', months: 3, factor: 0.95, label: 'Quarterly — 5% off' },
  { value: '.90', months: 6, factor: 0.90, label: 'Half yearly — 10% off' },
  { value: '.85', months: 12, factor: 0.85, label: 'Annual — 15% off' }
];

export const addOnsList = [
  { id: 'dialer', name: 'Dialer / ACD', priceINR: 600, perSeat: true, labelSuffix: '/seat' },
  { id: 'waba', name: 'Avyukta WABA', priceINR: 3000, perSeat: false, labelSuffix: '' },
  { id: 'meta', name: 'Avyukta Meta', priceINR: 2000, perSeat: false, labelSuffix: '' },
  { id: 'aihire', name: 'AI Hire', priceINR: 3000, perSeat: false, labelSuffix: '' },
  { id: 'aitokens', name: 'AI Tokens', priceINR: 0, perSeat: false, note: 'actual usage + 10%' },
  { id: 'customdev', name: 'Custom Development', priceINR: 0, perSeat: false, note: 'from ₹700/hr' }
];

export const crmModules = [
  { title: 'Sales CRM', desc: 'Leads • pipeline • follow-ups • targets' },
  { title: 'HRMS', desc: 'Attendance • staff • payroll • productivity' },
  { title: 'AI Caller + AI Chat', desc: 'Voice AI • chat AI • qualification • handover' },
  { title: 'Dialer', desc: 'Manual • preview • progressive • predictive' },
  { title: 'Unified IP PBX', desc: 'Video • Audio • Text • File Upload • Screen Sharing' },
  { title: 'VoIP / SIP / DID', desc: 'Voice infrastructure • channels • numbers' },
  { title: 'Ticketing', desc: 'Routing • SLA • escalation • closure' },
  { title: 'Accounting', desc: 'Invoices • payments • SoA • billing' },
  { title: 'Task Management', desc: 'KRA • SOD • priority • reschedule' },
  { title: 'Staff Management', desc: 'Performance • attendance • controls' }
];

export const callingPlans = [
  { icon: '🇮🇳', title: 'Domestic SIP', desc: 'Indian SIP / channel requirements.', tariff: 'As per Domestic tariff' },
  { icon: '🌎', title: 'Retail VoIP', desc: 'US, UK, Canada & Australia retail calling.', tariff: 'As per International tariff' },
  { icon: '🌐', title: 'A2Z Worldwide', desc: 'Worldwide calling and international termination.', tariff: 'As per A2Z tariff' },
  { icon: '♾️', title: 'Convo Manual Unlimited', desc: 'Manual unlimited calling plans subject to applicable FUP.', tariff: 'As per Convo tariff' }
];

export const purchaseModels = [
  { model: 'AV-P-1', seats: '5', rate: '₹18,000', cost: '₹90,000', poc: '₹500', whiteLabel: '₹50,000', mandays: '1 Manday', noc: '3 Months' },
  { model: 'AV-P-2', seats: '10', rate: '₹16,000', cost: '₹160,000', poc: '₹500', whiteLabel: '₹50,000', mandays: '2 Mandays', noc: '4 Months' },
  { model: 'AV-P-3', seats: '15', rate: '₹14,000', cost: '₹210,000', poc: '₹500', whiteLabel: '₹50,000', mandays: '3 Mandays', noc: '5 Months' },
  { model: 'AV-P-4', seats: '20', rate: '₹12,000', cost: '₹240,000', poc: '₹500', whiteLabel: '₹50,000', mandays: '5 Mandays', noc: '6 Months' },
  { model: 'AV-P-5', seats: '25', rate: '₹10,000', cost: '₹250,000', poc: '₹500', whiteLabel: '₹50,000', mandays: '10 Mandays', noc: '6 Months' },
  { model: 'AV-P-6', seats: '30', rate: '₹8,000', cost: '₹240,000', poc: '₹500', whiteLabel: '₹50,000', mandays: '10 Mandays', noc: '6 Months' },
  { model: 'AV-P-7', seats: '100', rate: '₹6,000', cost: '₹600,000', poc: '₹500', whiteLabel: '₹50,000', mandays: '10 Mandays', noc: '6 Months' },
  { model: 'AV-P-8', seats: 'Unlimited Users', rate: 'Unlimited', cost: '₹1,500,000', poc: '₹500', whiteLabel: '₹0', mandays: '15 Mandays', noc: '6 Months' },
  { model: 'AV-P-9', seats: 'Unlimited Users (SC)', rate: 'Unlimited', cost: '₹6,000,000', poc: '₹500', whiteLabel: '₹0', mandays: '25 Mandays', noc: '6 Months' }
];
