'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { classes } from '@/data/content';
import { preload, stripeReveal } from '@/lib/stripes';

const ECHO = [
  { angle: -14, count: 3, curve: 1, order: 'forward' },
  { angle: 100, count: 3, curve: -1, order: 'center' },
  { angle: 192, count: 3, curve: 1, order: 'forward' },
];

export default function Classes() {
  const [active, setActive] = useState(0);
  const shown = useRef(0);
  const stageRef = useRef(null);
  const imgRef = useRef(null);
  const cardRef = useRef(null);
  const rowRefs = useRef([]);
  const queue = useRef(null);
  const busy = useRef(false);
  const turn = useRef(0);

  // warm the class photos only once someone starts using the list (saves 7 requests otherwise)
  useEffect(() => {
    const list = rowRefs.current[0]?.parentElement;
    if (!list) return;
    const warm = () => {
      classes.forEach((c) => preload(`/images/${c.img}.webp`));
      list.removeEventListener('pointerenter', warm);
      list.removeEventListener('focusin', warm);
    };
    list.addEventListener('pointerenter', warm);
    list.addEventListener('focusin', warm);
    return () => {
      list.removeEventListener('pointerenter', warm);
      list.removeEventListener('focusin', warm);
    };
  }, []);

  const swapTo = async (i) => {
    if (i === shown.current) return;
    if (busy.current) {
      queue.current = i;
      return;
    }
    busy.current = true;
    const c = classes[i];
    const src = `/images/${c.img}.webp`;
    const natural = await preload(src);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const host = stageRef.current;
    const done = (fx) => {
      imgRef.current.src = src;
      imgRef.current.style.objectPosition = c.pos;
      imgRef.current.alt = `${c.name} class at Yoga 108 Bali`;
      shown.current = i;
      requestAnimationFrame(() => {
        fx?.destroy();
        busy.current = false;
        if (queue.current !== null && queue.current !== shown.current) {
          const q = queue.current;
          queue.current = null;
          swapTo(q);
        } else queue.current = null;
      });
    };
    if (reduce) {
      done();
      return;
    }
    const fx = stripeReveal(host, { src, natural, pos: c.pos, speed: 0.42, ...ECHO[turn.current++ % ECHO.length] });
    fx.tl.eventCallback('onComplete', () => done(fx));
    fx.tl.play();
  };

  const select = (i) => {
    setActive(i);
    swapTo(i);
  };

  useEffect(() => {
    const card = cardRef.current;
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(card.querySelectorAll('.cl-card__anim'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', stagger: 0.05 });
  }, [active]);

  const onKey = (e, i) => {
    const max = classes.length;
    let n = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (i + 1) % max;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (i - 1 + max) % max;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = max - 1;
    if (n !== null) {
      e.preventDefault();
      rowRefs.current[n]?.focus();
      select(n);
    }
  };

  const c = classes[active];

  return (
    <section id="classes" className="sec classes">
      <div className="classes__inner wrap">
        <div className="classes__list">
          <div className="classes__head">
            <h2 className="h2">Find your class</h2>
            <p>
              From energizing flow to stillness and meditation — every class runs 75 minutes and is open to all
              levels.
            </p>
          </div>
          <div className="cl-rows" role="tablist" aria-label="Class styles" aria-orientation="vertical">
            {classes.map((k, i) => (
              <button
                key={k.id}
                ref={(el) => (rowRefs.current[i] = el)}
                role="tab"
                id={`cl-tab-${k.id}`}
                aria-selected={active === i}
                aria-controls="cl-panel"
                tabIndex={active === i ? 0 : -1}
                className="cl-row"
                onMouseEnter={() => select(i)}
                onFocus={() => select(i)}
                onClick={() => select(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className="cl-row__icon">
                  <img src={`/images/${k.icon}.webp`} alt="" width="160" height="160" loading="lazy" />
                </span>
                <span className="cl-row__name">{k.name}</span>
                <span className="cl-row__tag">{k.tag}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="classes__stage">
          <img className="classes__tiger" src="/images/tiger-white.webp" alt="" width="500" height="391" loading="lazy" aria-hidden="true" />
          <div className="niche classes__photo" ref={stageRef}>
            <img ref={imgRef} src={`/images/${classes[0].img}.webp`} alt={`${classes[0].name} class at Yoga 108 Bali`} style={{ objectPosition: classes[0].pos }} loading="lazy" />
          </div>
          <div className="cl-card" id="cl-panel" role="tabpanel" aria-labelledby={`cl-tab-${c.id}`} ref={cardRef} aria-live="polite">
            <img className="cl-card__icon cl-card__anim" src={`/images/${c.icon}.webp`} alt="" width="160" height="160" />
            <h3 className="h3 cl-card__anim">{c.name}</h3>
            <p className="cl-card__tag cl-card__anim">{c.tag} · 75 minutes</p>
            <p className="cl-card__anim">{c.text}</p>
            <a href="#schedule" className="link-arrow cl-card__anim">
              See this week’s {c.name.split(' (')[0]} classes
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
