import React from 'react';

export default function Architecture() {
  return (
    <section className="section dark" id="architecture" data-html2canvas-ignore>
      <div className="container">
        <div className="kicker">Intelligent Architecture</div>
        <h2>Human + AI + Voice + CRM.</h2>
        <p className="lead">
          A composable operating layer connecting channels, intelligence, workflows, data and governance.
        </p>

        <div className="arch">
          <div className="archcard" style={{ display: 'grid', placeItems: 'center', padding: '30px' }}>
            <div style={{ textAlign: 'center' }}>
              <div className="kicker" style={{ marginBottom: '8px' }}>Connected Ecosystem</div>
              <h3 style={{ fontSize: '24px', margin: '0 0 12px' }}>Composable Layer</h3>
              <p style={{ color: 'var(--muted)', fontSize: '14px', maxWidth: '380px', margin: '0 auto' }}>
                Integrate external AI engines, SMS/WABA aggregators, PSTN/VoIP trunks, and enterprise databases through unified APIs.
              </p>
            </div>
          </div>

          <div className="archcard" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '30px' }}>
            <div className="kicker" style={{ marginBottom: '8px' }}>Orchestration Pipeline</div>
            <h3 style={{ fontSize: '24px', margin: '0 0 16px' }}>5-Step Conversational Pipeline</h3>
            <div className="ticker" style={{ justifyContent: 'flex-start', gap: '14px', margin: 0 }}>
              <span>01 AI ENGAGE</span>
              <span>02 VERIFY</span>
              <span>03 HUMAN TAKEOVER</span>
              <span>04 AUTO DISPOSITION</span>
              <span>05 COMMERCE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
