import { useState } from 'react';
import ModuleEstimate from './ModuleEstimate';
import { modules, walkthroughs, configureModules } from '../data/ecosystem';

const platforms = modules.filter(m => m.group);

export default function Ecosystem({ currency, setCurrency, onVideo, onRequest, onPurchase }) {
  const [group, setGroup] = useState('All platforms');
  const [selection, setSelection] = useState(configureModules);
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
      <h3 className="walkthrough-title">Product walkthroughs</h3>
      <div className="eco-actions">{Object.values(walkthroughs).map(v => <button className="btn" key={v.title} onClick={() => onVideo(v)}>▶ {v.title}</button>)}</div>
      <ModuleEstimate {...{ currency, setCurrency, selection, setSelection, onRequest, onPurchase }} />
    </div>
  </section>;
}
