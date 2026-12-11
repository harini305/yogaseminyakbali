'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { heroSlides, heroFacts } from '@/data/content';
import { preload, stripeReveal } from '@/lib/stripes';

// One transition (tiger-stripe brush reveal), varied at every change:
// entry edge/angle, stripe count, curvature and stagger order.
const VARIANTS = [
  { angle: -12, count: 7, curve: 1, order: 'forward' }, // from the left, rising slightly
  { angle: 98, count: 6, curve: -1, order: 'center' }, // from the top
  { angle: 195, count: 8, curve: 1, order: 'reverse' }, // from the right
  { angle: -40, count: 5, curve: -1, order: 'forward' }, // from the bottom-left corner
];
const HOLD = 6500;

export default function Hero() {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const imgRef = useRef(null);
  const sourceRef = useRef(null);

  useEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    const source = sourceRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobileMq = window.matchMedia('(max-width: 767px)');

    let index = 0;
    let variant = 0;
    let timer = null;
    let busy = false;
    let visible = true;
    let current = null;
    let alive = true;

    const kb = reduce
      ? null
      : gsap.to(frame, { scale: 1.035, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1, force3D: true });

    const applyBase = (slide) => {
      source.srcset = slide.m;
      img.src = slide.src;
      img.alt = slide.alt;
      img.style.setProperty('--pos', slide.pos);
      img.style.setProperty('--mpos', slide.mpos);
    };

    const schedule = () => {
      clearTimeout(timer);
      if (!alive || !visible || document.hidden) return;
      timer = setTimeout(change, HOLD);
    };

    async function change() {
      if (busy || !alive) return;
      busy = true;
      const next = (index + 1) % heroSlides.length;
      const slide = heroSlides[next];
      const mobile = mobileMq.matches;
      const src = mobile ? slide.m : slide.src;
      const pos = mobile ? slide.mpos : slide.pos;
      const natural = await preload(src);
      if (!alive) return;

      const finish = () => {
        applyBase(slide);
        index = next;
        requestAnimationFrame(() => {
          current?.destroy();
          current = null;
          busy = false;
          schedule();
        });
      };

      if (reduce) {
        const ghost = document.createElement('img');
        ghost.className = 'hero__ghost';
        ghost.src = src;
        ghost.alt = '';
        ghost.style.objectPosition = pos;
        frame.appendChild(ghost);
        current = { destroy: () => ghost.remove() };
        gsap.fromTo(ghost, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'sine.inOut', onComplete: finish });
        return;
      }

      const v = VARIANTS[variant % VARIANTS.length];
      variant += 1;
      current = stripeReveal(frame, { src, natural, pos, ...v });
      current.tl.eventCallback('onComplete', finish);
      current.tl.play();
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else clearTimeout(timer);
    });
    io.observe(sectionRef.current);
    const onVis = () => (document.hidden ? clearTimeout(timer) : schedule());
    document.addEventListener('visibilitychange', onVis);

    // warm the second slide right away
    preload(mobileMq.matches ? heroSlides[1].m : heroSlides[1].src);
    schedule();

    return () => {
      alive = false;
      clearTimeout(timer);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      kb?.kill();
      current?.tl?.kill();
      current?.destroy();
    };
  }, []);

  const first = heroSlides[0];

  return (
    <section id="home" className="hero" ref={sectionRef} aria-label="Yoga 108 Bali">
      <div className="hero__clip">
        <div className="hero__frame" ref={frameRef}>
          <picture>
            <source ref={sourceRef} media="(max-width: 767px)" srcSet={first.m} />
            <img
              ref={imgRef}
              className="hero__img"
              src={first.src}
              alt={first.alt}
              fetchPriority="high"
              style={{ '--pos': first.pos, '--mpos': first.mpos }}
            />
          </picture>
        </div>
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="hero__content wrap">
        <h1 className="hero__title">Yoga in Seminyak, Bali</h1>
        <p className="hero__lead">
          Daily drop-in classes for all levels, rooted in the timeless teachings of India. Real practice. Real
          teaching.
        </p>
        <div className="btn-row">
          <a className="btn btn--solid" href="#schedule">
            Book a class
          </a>
          <a className="btn btn--ghost-light" href="#training">
            Teacher training
          </a>
        </div>
      </div>

      <nav className="hero__facts" aria-label="Studio essentials">
        {heroFacts.map((f) => (
          <a key={f.label} href={f.href} className="hero__fact">
            <span className="hero__fact-label">{f.label}</span>
            <span className="hero__fact-value">{f.value}</span>
          </a>
        ))}
      </nav>
    </section>
  );
}
