import React, { useState, useEffect } from 'react';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    const behavior = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    window.scrollTo({ top: 0, behavior });
  };

  return (
    <>
      {/* Scroll to Top */}
      {showTop && (
        <button 
          id="topBtn" 
          type="button" 
          onClick={scrollToTop} 
          aria-label="Scroll back to top"
          title="Back to Top"
        >
          ↑
        </button>
      )}
    </>
  );
}
