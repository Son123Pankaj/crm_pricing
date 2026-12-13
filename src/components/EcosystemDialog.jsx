import { useEffect, useRef } from 'react';
import { CONTACTS, buildWaHref } from '../data/contacts';

export default function EcosystemDialog({ video, context, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  function requestDemo(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get('name').trim();
    const phone = data.get('phone').trim();
    if (!name || !/^[+\d()\s-]+$/.test(phone) || phone.replace(/\D/g, '').length < 7) {
      const field = event.currentTarget.elements.namedItem(name ? 'phone' : 'name');
      field.setCustomValidity(name ? 'Enter a number with at least seven digits.' : 'Enter your name.');
      field.reportValidity();
      return;
    }
    const message = ['Hi Avyukta, I would like to request a ' + data.get('offer') + '.', name + ' · ' + phone, context].filter(Boolean).join('\n');
    window.open(buildWaHref(CONTACTS.aiBot.whatsapp, message), '_blank', 'noopener,noreferrer');
  }

  return (
    <dialog ref={ref} className="ecosystem-dialog" aria-labelledby="ecosystem-dialog-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === ref.current) onClose(); }}>
      <div className="ecosystem-dialog-body">
        <button type="button" className="btn dialog-dismiss" onClick={onClose} aria-label="Close dialog">×</button>
        <h2 id="ecosystem-dialog-title">{video?.title || 'Request a sandbox or demo'}</h2>
        {video ? <>
          <iframe src={video.embed} title={video.title} allow="fullscreen; encrypted-media" allowFullScreen />
          <a className="btn" href={video.url} target="_blank" rel="noreferrer">Open original video ↗</a>
        </> : <form className="field" onSubmit={requestDemo}>
          {context && <p className="request-context">{context}</p>}
          <label>Choose an option<select name="offer"><option>₹500 seven-day sandbox</option><option>Free 15-minute live demo</option></select></label>
          <label>Your name<input name="name" autoComplete="name" required maxLength="100" onInput={e => e.target.setCustomValidity('')} /></label>
          <label>Callback number<input name="phone" type="tel" autoComplete="tel" required maxLength="25" onInput={e => e.target.setCustomValidity('')} /></label>
          <button className="btn primary">Continue on WhatsApp</button>
        </form>}
      </div>
    </dialog>
  );
}
