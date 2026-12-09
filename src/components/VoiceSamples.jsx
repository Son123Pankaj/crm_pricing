import React, { useRef, useState, useId } from 'react';

const SAMPLES = [
  {
    id: 'sales-qualification',
    glow: '#c5a15b',
    badge: 'OUTBOUND SALES AI',
    title: 'Sales Qualification',
    agentName: 'Ananya · Avyukta Sales AI',
    audioSources: {
      en: '/audio/sales-qualification.mp3',
      hi: '/audio/sales-qualification-hi.mp3'
    },
    desc: 'Outbound AI caller qualifies a CRM prospect’s team size, manual dialing gap, and schedules a 20-minute CRM demo with WhatsApp invite.'
  },
  {
    id: 'support-routing',
    glow: '#6f9876',
    badge: '24×7 INBOUND SUPPORT',
    title: 'Customer Support',
    agentName: 'Meera · Avyukta Support AI',
    audioSources: {
      en: '/audio/support-routing.mp3',
      hi: '/audio/support-routing-hi.mp3'
    },
    desc: 'Inbound AI support agent verifies an existing CRM account, diagnoses SIP trunk channel status, logs a priority NOC ticket, and warm-transfers.'
  },
  {
    id: 'payment-reminder',
    glow: '#a8791a',
    badge: 'COLLECTIONS & BILLING',
    title: 'Payment Reminder',
    agentName: 'Kavya · Avyukta Billing AI',
    audioSources: {
      en: '/audio/payment-reminder.mp3',
      hi: '/audio/payment-reminder-hi.mp3'
    },
    desc: 'Polite AI billing assistant verifies company domain, shares quarterly CRM + WABA renewal total, logs promise-to-pay, and sends GST PDF + UPI link.'
  }
];

const LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English (Indian Accent)' },
  { value: 'hi', label: 'Hindi / Hinglish' }
];



function formatTime(value) {
  if (!Number.isFinite(value) || value < 0) return '00:00';
  const minutes = Math.floor(value / 60).toString().padStart(2, '0');
  const seconds = Math.floor(value % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function VoiceDemoCard({ sample, active, registerAudio, onStart }) {
  const audioRef = useRef(null);
  const langSelectId = useId();
  const [language, setLanguage] = useState('en');
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [playing, setPlaying] = useState(false);

  const currentSrc = sample.audioSources[language] || sample.audioSources.en;

  const handleLanguageChange = (nextLang) => {
    if (nextLang === language || !sample.audioSources[nextLang]) return;
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setLoading(true);
    setError('');
    setLanguage(nextLang);
  };

  const setRef = (node) => {
    audioRef.current = node;
    registerAudio(sample.id, node);
  };

  const play = async () => {
    const audio = audioRef.current;
    if (!audio || error) return;
    if (audio.paused) {
      onStart(sample.id);
      try {
        await audio.play();
      } catch {
        setError('This audio could not be played. Reload the page and try again.');
      }
    } else {
      audio.pause();
    }
  };

  const replay = async () => {
    const audio = audioRef.current;
    if (!audio || error) return;
    audio.currentTime = 0;
    setCurrentTime(0);
    onStart(sample.id);
    try {
      await audio.play();
    } catch {
      setError('This audio could not be played. Reload the page and try again.');
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <article className={`fcard voice-sample-card auto-voice-demo-card${active && playing ? ' is-playing' : ''}`} style={{ '--glow': sample.glow }}>
      <div className="voice-demo-top">
        <div className="voice-demo-status">
          <span className={`status-live-beacon ${playing ? 'is-live' : ''}`} aria-hidden="true" />
          <span className="status-txt">{playing ? 'PLAYING CALL DEMO' : 'READY TO DEMO'}</span>
        </div>
        <span className="voice-tier-tag">{language === 'hi' ? 'Hindi / Hinglish demo audio' : 'English demo audio'}</span>
      </div>

      <div className="voice-sample-heading">
        <span className="voice-sample-icon" aria-hidden="true">
          {sample.id === 'sales-qualification' ? '↗' : sample.id === 'support-routing' ? '⌖' : '₹'}
        </span>
        <div>
          <span className="fcat">{sample.badge}</span>
          <h3>{sample.title}</h3>
        </div>
      </div>

      <p>{sample.desc}</p>

      <div className="voice-demo-meta">
        <span>{sample.agentName}</span>
        <span>AI Agent ↔ Customer</span>
      </div>

      <div className="voice-lang-control">
        <label htmlFor={langSelectId}>Voice language</label>
        <select
          id={langSelectId}
          className="voice-lang-select"
          value={language}
          onChange={(event) => handleLanguageChange(event.target.value)}
        >
          {LANGUAGE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>

      <audio
        key={currentSrc}
        ref={setRef}
        src={currentSrc}
        preload="metadata"
        data-voice-demo="true"
        aria-label={`${sample.title}, ${language === 'hi' ? 'Hindi / Hinglish' : 'English'} two-way AI demo call`}
        onLoadedMetadata={(event) => {
          setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0);
          setLoading(false);
        }}
        onDurationChange={(event) => {
          if (Number.isFinite(event.currentTarget.duration)) setDuration(event.currentTarget.duration);
        }}
        onCanPlay={() => setLoading(false)}
        onWaiting={() => setLoading(true)}
        onPlaying={() => {
          setLoading(false);
          setPlaying(true);
          setError('');
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onEnded={() => {
          setPlaying(false);
          setCurrentTime(0);
        }}
        onError={() => {
          setLoading(false);
          setPlaying(false);
          setError('Audio unavailable. Please try again later.');
        }}
      />

      {/* Voice Player Widget */}
      <div className="voice-player voice-player-widget" aria-label={`${sample.title} audio controls`}>
        <button
          type="button"
          className={`voice-play-round-btn ${playing ? 'is-playing' : ''}`}
          onClick={play}
          disabled={Boolean(error)}
          aria-label={playing ? `Pause ${sample.title}` : `Play ${sample.title}`}
        >
          {playing ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h3v14H8zM15 5h3v14h-3z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 12 7-12 7z" /></svg>
          )}
        </button>

        <div className="voice-timeline-wrap">
          <div className="voice-time-row">
            <span className="time-val">{formatTime(currentTime)}</span>
            <span className="time-divider">/</span>
            <span className="time-val">{duration ? formatTime(duration) : '—'}</span>
          </div>
          <input
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={Math.min(currentTime, duration || 0)}
            aria-label={`Seek ${sample.title} audio`}
            disabled={!duration || Boolean(error)}
            style={{ '--seek-progress': `${progressPct}%` }}
            onChange={(event) => {
              const nextTime = Number(event.target.value);
              if (audioRef.current) audioRef.current.currentTime = nextTime;
              setCurrentTime(nextTime);
            }}
          />
        </div>

        <div className={`voice-wave-anim ${playing ? 'active' : ''}`} aria-hidden="true">
          <span /><span /><span /><span /><span />
        </div>

        <button
          type="button"
          className="voice-replay-btn"
          onClick={replay}
          disabled={!duration || Boolean(error)}
          aria-label={`Replay ${sample.title}`}
          title="Replay from start"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11a8 8 0 1 1 2.3 5.7M4 5v6h6" /></svg>
        </button>
      </div>

      {loading && !error && <p className="voice-player-status" role="status">Loading audio…</p>}
      {error && <p className="voice-player-error" role="alert">{error}</p>}
    </article>
  );
}

export default function VoiceSamples() {
  const [activeSampleId, setActiveSampleId] = useState(null);
  const audioRefs = useRef({});

  const registerAudio = (id, node) => {
    if (node) audioRefs.current[id] = node;
    else delete audioRefs.current[id];
  };

  const startSample = (id) => {
    Object.entries(audioRefs.current).forEach(([otherId, audio]) => {
      if (otherId !== id && !audio.paused) audio.pause();
    });
    setActiveSampleId(id);
  };

  return (
    <section className="section dark" id="voice-samples" data-html2canvas-ignore>
      <div className="container">
        <div className="kicker">AI Voice Intelligence</div>
        <h2>Hear Avyukta AI Voice in Action</h2>
        <p className="lead">
          Listen to English and Hindi / Hinglish demo conversations for Avyukta CRM sales qualification, customer support, and payment reminders.
        </p>
        <div className="feature-grid voice-samples-grid">
          {SAMPLES.map((sample) => (
            <VoiceDemoCard
              key={sample.id}
              sample={sample}
              active={activeSampleId === sample.id}
              registerAudio={registerAudio}
              onStart={startSample}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
