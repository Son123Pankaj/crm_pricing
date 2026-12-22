import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PromotionsSection from './components/PromotionsSection';
import CrmModules from './components/CrmModules';
import Ecosystem from './components/Ecosystem';
import EcosystemDialog from './components/EcosystemDialog';
import PricingPlans from './components/PricingPlans';
import FeatureUniverse from './components/FeatureUniverse';
import VoiceSamples from './components/VoiceSamples';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import PurchaseModal from './components/PurchaseModal';
import FloatingActions from './components/FloatingActions';
import FloatingContactWidget from './components/FloatingContactWidget';
import { configureBundle, configureModules, modules } from './data/ecosystem';
import { billingOptions, crmBundles, fxRates } from './data/pricingData';

const estimateKey = 'avyukta-estimate-v1';

function readEstimate() {
  const selection = configureModules();
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(estimateKey));
  } catch {
    // Use the default estimate when browser storage is unavailable.
  }
  for (const { id, options } of modules) {
    const item = saved?.selection?.[id];
    if (typeof item?.selected !== 'boolean') continue;
    const qty = Math.min(5000, Math.max(1, Math.trunc(Number(item.qty)) || 1));
    selection[id] = {
      selected: item.selected,
      qty,
      option: Number.isInteger(item.option) && options?.[item.option] ? item.option : 0
    };
    if (id === 'sales' && item.bundleSeats === qty && Object.hasOwn(crmBundles, qty)) {
      selection[id].bundleSeats = qty;
    }
  }
  return {
    selection,
    currency: Object.hasOwn(fxRates, saved?.currency) ? saved.currency : 'INR',
    cycle: billingOptions.some(b => b.value === saved?.cycle) ? saved.cycle : '1',
    gst: saved?.gst === true
  };
}

export default function App() {
  const isKnownPath = ['/', '/index.html'].includes(window.location.pathname);
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('avyukta-theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false);
  const [initialEstimate] = useState(readEstimate);
  const [currency, setCurrency] = useState(initialEstimate.currency);
  const [cycle, setCycle] = useState(initialEstimate.cycle);
  const [gst, setGst] = useState(initialEstimate.gst);
  const [dialog, setDialog] = useState(null);
  const [moduleSelection, setModuleSelection] = useState(initialEstimate.selection);
  const [calculatorVisible, setCalculatorVisible] = useState(false);
  const requestDemo = (context, defaultOffer) => setDialog({ context, defaultOffer });

  useEffect(() => {
    try {
      localStorage.setItem(estimateKey, JSON.stringify({ selection: moduleSelection, currency, cycle, gst }));
    } catch {
      // The calculator can still be used with storage disabled.
    }
  }, [moduleSelection, currency, cycle, gst]);

  useEffect(() => {
    const calculator = document.getElementById('module-estimate');
    if (!calculator) return;
    const observer = new IntersectionObserver(([entry]) => setCalculatorVisible(entry.isIntersecting));
    observer.observe(calculator);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('avyukta-theme', theme);
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#05060a' : '#f5f0e6');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  if (!isKnownPath) {
    return (
      <main className="not-found-page">
        <div className="container">
          <div className="kicker">404</div>
          <h1>Page not found</h1>
          <p className="lead">This Avyukta site contains product and pricing information at its home page.</p>
          <a className="btn primary" href="/">Go to Avyukta pricing</a>
        </div>
      </main>
    );
  }

  return (
    <div className={calculatorVisible ? 'app-root calculator-visible' : 'app-root'}>
      {/* Dynamic & Section-Aware Top Navbar */}
      <Navbar theme={theme} onToggleTheme={toggleTheme} cartCount={Object.values(moduleSelection).filter(item => item.selected).length} />

      <main>
        <Hero onRequest={requestDemo} />
        <PromotionsSection />
        <CrmModules />
        <Ecosystem {...{ currency, setCurrency, cycle, setCycle, gst, setGst }} selection={moduleSelection} setSelection={setModuleSelection} onVideo={video => setDialog({ video })} onRequest={requestDemo} onPurchase={() => setIsPurchaseModalOpen(true)} />
        <PricingPlans currency={currency} onLoadBundle={seats => setModuleSelection(configureBundle(seats))} onOpenPurchaseModal={() => setIsPurchaseModalOpen(true)} />
        <FeatureUniverse />
        <VoiceSamples />
        <FAQSection />
      </main>

      <Footer />

      {/* Enterprise Purchase Model Modal */}
      <PurchaseModal 
        currency={currency}
        onRequest={context => { setIsPurchaseModalOpen(false); requestDemo(context); }}
        isOpen={isPurchaseModalOpen} 
        onClose={() => setIsPurchaseModalOpen(false)} 
      />
      {dialog && <EcosystemDialog {...dialog} onClose={() => setDialog(null)} />}

      {/* Back to Top */}
      <FloatingActions />
      <FloatingContactWidget />
    </div>
  );
}
