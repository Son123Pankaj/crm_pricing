import React, { useEffect, useRef, useState } from 'react';
import { CONTACTS, copyTextToClipboard } from '../data/contacts';

export default function CopyEmailButton({ className = '' }) {
  const [status, setStatus] = useState('idle');
  const timerRef = useRef(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const handleCopy = async () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    try {
      await copyTextToClipboard(CONTACTS.email.actual);
      setStatus('copied');
    } catch (error) {
      console.error('Could not copy the sales email.', error);
      setStatus('error');
    }

    timerRef.current = setTimeout(() => setStatus('idle'), 2500);
  };

  return (
    <span className={`contact-copy-control ${className}`.trim()}>
      <button
        type="button"
        className={`fcw-copy-email-btn ${status === 'copied' ? 'copied' : ''}`}
        onClick={handleCopy}
        aria-label="Copy Email, the official sales address"
      >
        {status === 'copied' ? 'Copied!' : status === 'error' ? 'Copy failed' : 'Copy Email'}
      </button>
      {status === 'error' && (
        <span className="contact-copy-error" role="alert">
          Please copy leads@avyukta.in manually.
        </span>
      )}
      {status === 'copied' && <span className="sr-only" role="status">Email copied.</span>}
    </span>
  );
}
