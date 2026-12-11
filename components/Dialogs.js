'use client';

import { useEffect, useRef, useState } from 'react';
import { site, topics } from '@/data/content';

// Global dialogs, opened from any element with data-compose="<topic>" or data-pass="<pass name>".
export default function Dialogs() {
  const composeRef = useRef(null);
  const passRef = useRef(null);
  const lastFocus = useRef(null);
  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const onClick = (e) => {
      const c = e.target.closest('[data-compose]');
      if (c) {
        e.preventDefault();
        lastFocus.current = c;
        setTopic(c.getAttribute('data-compose') || topics[0]);
        setError('');
        composeRef.current.showModal();
        return;
      }
      const p = e.target.closest('[data-pass]');
      if (p) {
        e.preventDefault();
        lastFocus.current = p;
        setPass(p.getAttribute('data-pass'));
        passRef.current.showModal();
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const close = (ref) => {
    ref.current.close();
  };
  useEffect(() => {
    const restore = () => lastFocus.current?.focus?.();
    const a = composeRef.current;
    const b = passRef.current;
    a.addEventListener('close', restore);
    b.addEventListener('close', restore);
    return () => {
      a.removeEventListener('close', restore);
      b.removeEventListener('close', restore);
    };
  }, []);

  const text = () => `Hi Yoga 108! ${name ? `I'm ${name}. ` : ''}Topic: ${topic}.\n\n${msg}`;
  const valid = () => {
    if (!msg.trim()) {
      setError('Please write a short message first.');
      return false;
    }
    setError('');
    return true;
  };
  const sendWa = () => {
    if (!valid()) return;
    window.open(`https://wa.me/${site.whatsappRaw}?text=${encodeURIComponent(text())}`, '_blank', 'noopener');
  };
  const sendMail = () => {
    if (!valid()) return;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${topic} enquiry`)}&body=${encodeURIComponent(text())}`;
  };

  const backdrop = (ref) => (e) => {
    if (e.target === ref.current) close(ref);
  };

  return (
    <>
      <dialog ref={composeRef} className="dlg" aria-labelledby="dlg-compose-title" onClick={backdrop(composeRef)}>
        <form className="dlg__box" onSubmit={(e) => e.preventDefault()}>
          <div className="dlg__head">
            <h2 id="dlg-compose-title" className="h3">Message Yoga 108</h2>
            <button type="button" className="dlg__close" aria-label="Close" onClick={() => close(composeRef)}>
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <p className="dlg__note">We respond quickly — usually the same day. Your message opens in WhatsApp or your email app.</p>
          <label className="field">
            <span>Your name</span>
            <input name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="field">
            <span>Topic</span>
            <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
              {topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Your message</span>
            <textarea name="message" rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} aria-invalid={!!error} aria-describedby={error ? 'dlg-err' : undefined} />
          </label>
          {error && (
            <p id="dlg-err" className="field__err" role="alert">
              {error}
            </p>
          )}
          <div className="btn-row">
            <button type="button" className="btn btn--solid" onClick={sendWa}>
              Send on WhatsApp
            </button>
            <button type="button" className="btn btn--line" onClick={sendMail}>
              Send by email
            </button>
          </div>
        </form>
      </dialog>

      <dialog ref={passRef} className="dlg dlg--wide" aria-labelledby="dlg-pass-title" onClick={backdrop(passRef)}>
        <div className="dlg__box">
          <div className="dlg__head">
            <h2 id="dlg-pass-title" className="h3">Buy a class pass{pass ? `: ${pass}` : ''}</h2>
            <button type="button" className="dlg__close" aria-label="Close" onClick={() => close(passRef)}>
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <p className="dlg__note">Choose your pass below — payment is handled securely by MomoYoga.</p>
          <div className="dlg__frame">{pass && <iframe title="MomoYoga class passes" src={site.momoOrder} loading="lazy" />}</div>
        </div>
      </dialog>
    </>
  );
}
