import { useState } from 'react';
import ModuleEstimate from './ModuleEstimate';
import { modules, walkthroughs } from '../data/ecosystem';

const platforms = modules.filter(m => m.group);

export default function Ecosystem({ currency, setCurrency, selection, setSelection, onVideo, onRequest, onPurchase }) {
  const [group, setGroup] = useState('All platforms');
  return <section id="platforms" className="section">
    <div className="container">
      <div className="kicker">Platform directory</div>
      <h2>AI, workforce and CRM platforms</h2>
      <p className="lead">Explore each platform, watch a walkthrough or add modules to an itemised estimate.</p>
      <div className="eco-actions" aria-label="Platform filters">
        {['All platforms', 'AI & HR', 'Core CRM & voice'].map(g => <button className="btn" key={g} aria-pressed={group === g} onClick={() => setGroup(g)}>{g} ({platforms.filter(m => g === 'All platforms' || m.group === g).length})</button>)}
      </div>
      <div className="platform-grid">
        {platforms.filter(m => group === 'All platforms' || group === m.group).map(m => <article className="platform-card" key={m.id}>
          <h3>{m.name}</h3><p>{m.desc}</p>
          <small>Suggested monthly AI tokens · {m.tokens.toLocaleString('en-IN')}</small>
          <div className="eco-actions"><a className="eco-link" href={m.url} target="_blank" rel="noreferrer">Product details ↗</a><button className="eco-link" onClick={() => onVideo(walkthroughs[m.video])}>Walkthrough</button></div>
          <a className="btn" href="#module-estimate" onClick={() => setSelection(prev => ({ ...prev, [m.id]: { ...prev[m.id], selected: true } }))}>Add to module estimate</a>
        </article>)}
      </div>
      <div className="walkthrough-header">
        <span className="walkthrough-kicker-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="6" width="14" height="12" rx="2.5" />
            <path d="m16 10 5-3v10l-5-3Z" />
          </svg>
        </span>
        <div>
          <h3 className="walkthrough-title">Product walkthroughs</h3>
          <p className="walkthrough-sub">Tap any video card to watch the walkthrough demo right on mobile or desktop.</p>
        </div>
      </div>
      <div className="walkthrough-grid">
        {Object.values(walkthroughs).map(v => (
          <button
            type="button"
            className="walkthrough-card"
            key={v.title}
            aria-label={`▶ ${v.title}`}
            onClick={() => onVideo(v)}
          >
            <span className="walkthrough-thumb">
              <img
                src={v.thumb}
                alt=""
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <span className="walkthrough-tag" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="6" width="14" height="12" rx="2.5" />
                  <path d="m16 10 5-3v10l-5-3Z" />
                </svg>
                <span>{v.tag}</span>
              </span>
              <span className="walkthrough-play-badge" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                </svg>
              </span>
            </span>
            <span className="walkthrough-meta">
              <strong>{v.title}</strong>
              <span className="walkthrough-watch-cta">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                </svg>
                <span>Watch video</span>
              </span>
            </span>
          </button>
        ))}
      </div>
      <ModuleEstimate {...{ currency, setCurrency, selection, setSelection, onRequest, onPurchase }} />
    </div>
  </section>;
}
