import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PromotionsSection from './components/PromotionsSection';
import CrmModules from './components/CrmModules';
import PriceCalculator from './components/PriceCalculator';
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
  const [currency, setCurrency] = useState('INR');
  const [dialog, setDialog] = useState(null);
  const [bundleChoice, setBundleChoice] = useState({ seats: null, revision: 0 });
  const requestDemo = context => setDialog({ context });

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
    <div className="app-root">
      {/* Dynamic & Section-Aware Top Navbar */}
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero onRequest={() => requestDemo('')} />
        <PromotionsSection />
        <CrmModules />
        <PriceCalculator key={bundleChoice.revision} bundleSeats={bundleChoice.seats} {...{ currency, setCurrency }} />
        <Ecosystem {...{ currency, setCurrency }} onVideo={video => setDialog({ video })} onRequest={requestDemo} onPurchase={() => setIsPurchaseModalOpen(true)} />
        <PricingPlans currency={currency} onLoadBundle={seats => setBundleChoice(prev => ({ seats, revision: prev.revision + 1 }))} onOpenPurchaseModal={() => setIsPurchaseModalOpen(true)} />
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
