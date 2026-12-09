import React from 'react';
import { CONTACT_CHANNELS } from '../data/contacts';

export default function ContactChannelLinks({ className = '' }) {
  return (
    <div className={`contact-channel-links ${className}`.trim()}>
      {CONTACT_CHANNELS.map((channel) => (
        <a
          key={channel.id}
          className="contact-channel-link"
          href={channel.href}
          {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <span className="contact-channel-title">{channel.title}</span>
          <span className="contact-channel-phone">{channel.displayPhone}</span>
        </a>
      ))}
    </div>
  );
}
