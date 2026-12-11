'use client';

import { useEffect, useRef, useState } from 'react';
import { passes, rules, site } from '@/data/content';
import FlipCard from '@/components/FlipCard';

const MOMO_JS = 'https://cdn.momo.yoga/plugins/schedule-integration/schedule.js';
const MOMO_CSS = 'https://cdn.momo.yoga/plugins/schedule-integration/schedule.css';

function PassTicket({ p }) {
  return (
    <FlipCard
      className={`ticket ${p.best ? 'ticket--best' : ''}`}
      label={`${p.name}, ${p.price} IDR. Show pass details`}
      front={
        <>
          <span className="ticket__name">{p.name}</span>
          <span className="ticket__price">
            {p.price}
            <small> IDR</small>
          </span>
          <span className="ticket__hint">{p.note}</span>
          <span className="ticket__stub" aria-hidden="true">
            Details <span className="ticket__turn">↻</span>
          </span>
        </>
      }
      back={
        <>
          <span className="ticket__name">{p.name}</span>
          <span className="ticket__valid">
            {p.valid}
            <br />
            {p.note}
          </span>
          <button type="button" className="btn btn--solid btn--sm" data-pass={p.name}>
            Buy this pass
          </button>
        </>
      }
    />
  );
}

export default function Schedule() {
  const widgetRef = useRef(null);
  const [rule, setRule] = useState(0);
  const [ready, setReady] = useState(false);

  // load the official Momoyoga schedule widget when the section approaches
  useEffect(() => {
    const host = widgetRef.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (!document.querySelector(`link[href="${MOMO_CSS}"]`)) {
          const l = document.createElement('link');
          l.rel = 'stylesheet';
          l.href = MOMO_CSS;
          document.head.appendChild(l);
        }
        if (!document.querySelector(`script[src="${MOMO_JS}"]`)) {
          const s = document.createElement('script');
          s.type = 'module';
          s.src = MOMO_JS;
          document.body.appendChild(s);
        }
        const mo = new MutationObserver(() => {
          if (host.querySelector('.momo-schedule-item')) {
            setReady(true);
            mo.disconnect();
          }
        });
        mo.observe(host, { childList: true, subtree: true });
      },
      { rootMargin: '800px' }
    );
    io.observe(host);
    return () => io.disconnect();
  }, []);

  return (
    <section id="schedule" className="sec schedule">
      <div className="schedule__inner wrap">
        <div className="schedule__main">
          <div className="schedule__head">
            <h2 className="h2">This week at the studio</h2>
            <p>
              Book online in a few clicks — checkout finishes securely on MomoYoga — or simply walk in. We accept
              cash and cards.
            </p>
          </div>
          <div className={`momo ${ready ? 'is-ready' : ''}`}>
            <div className="momo__skeleton" aria-hidden="true">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} />
              ))}
            </div>
            <div ref={widgetRef} className="momo__widget" data-momo-schedule={site.momoSchedule} />
          </div>
        </div>

        <aside className="schedule__side">
          <div className="side-block">
            <h3 className="h3">Class passes</h3>
            <div className="tickets">
              {passes.map((p) => (
                <PassTicket key={p.name} p={p} />
              ))}
            </div>
          </div>
          <div className="side-block rules">
            <h3 className="h3">Before you come</h3>
            <div className="rules__chips">
              {rules.map((r, i) => (
                <button
                  key={r.title}
                  type="button"
                  aria-pressed={rule === i}
                  className={`rule ${rule === i ? 'is-on' : ''}`}
                  onMouseEnter={() => setRule(i)}
                  onFocus={() => setRule(i)}
                  onClick={() => setRule(i)}
                  aria-describedby="rule-caption"
                >
                  {r.title}
                </button>
              ))}
            </div>
            <p id="rule-caption" className="rules__caption" aria-live="polite">
              {rules[rule].text}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
