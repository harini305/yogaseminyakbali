'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ytt } from '@/data/content';

const TABS = [
  { id: 'learn', label: 'What you will learn' },
  { id: 'special', label: 'What makes it special' },
  { id: 'retreats', label: 'Retreats & workshops' },
];

export default function Training() {
  const [tab, setTab] = useState(0);
  const [past, setPast] = useState(false);
  const tabRefs = useRef([]);
  const panelRef = useRef(null);
  const barRef = useRef(null);

  // the training label follows the real date: once 24 Aug 2026 has passed it reads "Last intake"
  useEffect(() => {
    setPast(Date.now() > new Date(`${ytt.end}T23:59:59+08:00`).getTime());
  }, []);

  useEffect(() => {
    const t = tabRefs.current[tab];
    const bar = barRef.current;
    if (t && bar) {
      bar.style.transform = `translateX(${t.offsetLeft}px) scaleX(${t.offsetWidth / 100})`;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0, y: 14 },
        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', clearProps: 'clipPath' }
      );
    }
  }, [tab]);

  useEffect(() => {
    const onResize = () => {
      const t = tabRefs.current[tab];
      if (t && barRef.current) barRef.current.style.transform = `translateX(${t.offsetLeft}px) scaleX(${t.offsetWidth / 100})`;
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [tab]);

  const onKey = (e, i) => {
    let n = null;
    if (e.key === 'ArrowRight') n = (i + 1) % TABS.length;
    if (e.key === 'ArrowLeft') n = (i - 1 + TABS.length) % TABS.length;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = TABS.length - 1;
    if (n !== null) {
      e.preventDefault();
      setTab(n);
      tabRefs.current[n]?.focus();
    }
  };

  return (
    <section id="training" className="sec training">
      <div className="training__inner wrap">
        <article className="ytt-panel" aria-labelledby="ytt-title">
          <figure className="niche ytt-panel__photo hover-zoom">
            <img src="/images/class-vinyasa2.webp" alt="A student in a heart-opening backbend during teacher training" loading="lazy" style={{ objectPosition: '50% 30%' }} />
          </figure>
          <img className="ytt-panel__badge" src="/images/ryt200.webp" alt="Registered Yoga Teacher RYT 200, Yoga Alliance" width="300" height="300" loading="lazy" data-stamp />
          <div className="ytt-panel__body">
            <div className="ytt-panel__top">
              <p className={`ytt-date ${past ? 'is-past' : ''}`}>
                {past ? 'Last intake' : 'Next intake'}: {ytt.dates}
              </p>
              <h2 id="ytt-title" className="h2">
                {ytt.title}
              </h2>
            </div>
            <dl className="ytt-facts">
              {ytt.facts.map((f) => (
                <div key={f.k}>
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
            <button type="button" className="btn btn--solid" data-compose="Teacher training">
              {past ? 'Ask about the next intake' : 'Reserve your spot'}
            </button>
          </div>
        </article>

        <div className="ytt-tabs">
          <p className="lead ytt-intro">
            {ytt.intro}
          </p>
          <div className="tabs" role="tablist" aria-label="Teacher training details">
            {TABS.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => (tabRefs.current[i] = el)}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={tab === i}
                aria-controls={`panel-${t.id}`}
                tabIndex={tab === i ? 0 : -1}
                className="tab"
                onClick={() => setTab(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                {t.label}
              </button>
            ))}
            <span className="tabs__bar" ref={barRef} aria-hidden="true" />
          </div>

          <div className="tabpanels">
            <div ref={panelRef} key={TABS[tab].id} id={`panel-${TABS[tab].id}`} role="tabpanel" aria-labelledby={`tab-${TABS[tab].id}`} className={`tabpanel tabpanel--${TABS[tab].id}`} tabIndex={0}>
              {tab === 0 && (
                <>
                  <ul className="ticks ticks--card">
                    {ytt.learn.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                  <div className="duo">
                    <figure className="duo__img hover-zoom">
                      <img src="/images/ytt-adjustments.webp" alt="A teacher giving hands-on adjustments in class" loading="lazy" />
                    </figure>
                    <figure className="duo__img hover-zoom">
                      <img src="/images/ytt-workshop.webp" alt="A student being adjusted during a training session at Yoga 108" loading="lazy" />
                    </figure>
                  </div>
                </>
              )}
              {tab === 1 && (
                <>
                  <div className="tp-text">
                    <p>{ytt.special}</p>
                    <p className="note">{ytt.investmentNote}</p>
                    <button type="button" className="btn btn--line" data-compose="Teacher training">
                      Ask us anything
                    </button>
                  </div>
                  <figure className="tp-photo hover-zoom">
                    <img src="/images/class-meditation.webp" alt="Students in seated meditation with mudra hands" loading="lazy" />
                  </figure>
                </>
              )}
              {tab === 2 && (
                <>
                  <div className="tp-text">
                    <p>{ytt.retreats}</p>
                    <p>{ytt.workshops}</p>
                    <ul className="ticks ticks--inline">
                      {ytt.expect.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <button type="button" className="btn btn--line" data-compose="Retreats & workshops">
                      Get updates
                    </button>
                  </div>
                  <div className="thumbs">
                    {[
                      ['retreat-circle', 'Practitioners lying in a circle during a workshop'],
                      ['retreat-mats', 'Yoga mats in a circle at a Bali retreat'],
                      ['retreat-meal', 'A vegetarian retreat meal'],
                      ['retreat-pool', 'The pool at a Yoga 108 retreat venue'],
                    ].map(([f, a]) => (
                      <figure key={f} className="thumbs__img hover-zoom">
                        <img src={`/images/${f}.webp`} alt={a} loading="lazy" />
                      </figure>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
