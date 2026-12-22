import { useEffect, useRef, useState } from 'react';

const enquiryEndpoint = 'https://formsubmit.co/pankaj.thapak2002@gmail.com';

export default function EcosystemDialog({ video, context, defaultOffer, onClose }) {
  const ref = useRef(null);
  const [error, setError] = useState(null);
  const estimateOnly = defaultOffer === 'Module estimate';
  useEffect(() => {
    const dialog = ref.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    return () => {
      document.body.style.overflow = prevOverflow;
      dialog.close();
    };
  }, []);

  function validateEnquiry(event) {
    const data = new FormData(event.currentTarget);
    const name = data.get('name').trim();
    const phone = data.get('phone').trim();
    const digits = phone.replace(/\D/g, '');
    const formatted = phone.replace(/\((\d+)\)/g, '$1');
    const validNumber = /^\+?\d+(?:[ -]+\d+)*$/.test(formatted) && digits.length >= 7 && digits.length <= 15;
    if (!name || !validNumber) {
      event.preventDefault();
      const field = event.currentTarget.elements.namedItem(name ? 'phone' : 'name');
      const message = name ? 'Enter 7–15 digits. Use a leading + for an international number.' : 'Enter your name.';
      field.setCustomValidity(message);
      setError({ field: field.name, message });
      field.focus();
      return;
    }
    if (!event.currentTarget.reportValidity()) event.preventDefault();
  }

  return (
    <dialog ref={ref} className={`ecosystem-dialog${video ? ' is-video' : ''}`} aria-labelledby="ecosystem-dialog-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === ref.current) onClose(); }}>
      <div className="ecosystem-dialog-body">
        <div className="ecosystem-dialog-head">
          <h2 id="ecosystem-dialog-title">{video?.title || (estimateOnly ? 'Send your module estimate' : 'Request a sandbox or demo')}</h2>
          <button type="button" className="btn dialog-dismiss" onClick={onClose} aria-label="Close dialog">×</button>
        </div>
        {video ? <>
          <div className="ecosystem-video-wrap">
            <iframe
              key={video.embed}
              src={video.embed}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="ecosystem-dialog-actions">
            <a className="btn" href={video.url} target="_blank" rel="noreferrer">Open original video ↗</a>
            <button type="button" className="btn primary" onClick={onClose}>Close player</button>
          </div>
        </> : <form className="field" action={enquiryEndpoint} method="post" onSubmit={validateEnquiry} noValidate
          onInput={event => {
            if (event.target.name === error?.field) {
              event.target.setCustomValidity('');
              setError(null);
            }
          }}>
          <input type="hidden" name="_subject" value={estimateOnly ? 'Avyukta CRM · Module estimate enquiry' : 'Avyukta CRM · Sandbox or demo enquiry'} />
          <input type="hidden" name="_template" value="table" />
          {context && <>
            <p className="request-context">{context}</p>
            <input type="hidden" name="Enquiry details" value={context} />
          </>}
          {estimateOnly ? <input type="hidden" name="offer" value={defaultOffer} /> :
            <label>Choose an option<select name="offer" defaultValue={defaultOffer}><option>₹500 seven-day sandbox</option><option>Free 15-minute live demo</option></select></label>}
          <label>Your name<input name="name" autoComplete="name" required maxLength="100" aria-invalid={error?.field === 'name'} aria-describedby={error?.field === 'name' ? 'demo-field-error' : undefined} /></label>
          <label>Callback number<input name="phone" type="tel" autoComplete="tel" required maxLength="25" aria-invalid={error?.field === 'phone'} aria-describedby={error?.field === 'phone' ? 'demo-field-error' : undefined} /></label>
          <label>Email (optional)<input name="email" type="email" autoComplete="email" maxLength="254" /></label>
          {error && <p id="demo-field-error" role="alert">{error.message}</p>}
          <p>Your enquiry and contact details will be emailed to the Avyukta team through FormSubmit.</p>
          <button className="btn primary">Send enquiry</button>
        </form>}
      </div>
    </dialog>
  );
}
