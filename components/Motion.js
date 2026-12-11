'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Per-section reveal map. Headings rise word by word out of a mask, text blocks follow in a
// stagger, photos open with a clip-path curtain (direction varies per section) while the image
// settles from a slight zoom. All selectors are static markup, so splitting never fights React.
const REVEALS = {
  '#studio': {
    words: '.studio__text .h2',
    text: '.studio__text .lead, .studio__text > p:not(.lead), .studio__text .chips li, .studio__text .btn-row',
    images: [['.studio__big', 'up'], ['.studio__small', 'down']],
  },
  '#classes': {
    words: '.classes__head .h2',
    text: '.classes__head p, .cl-row, .cl-card, .classes__tiger',
    images: [['.classes__photo', 'up']],
  },
  '#schedule': {
    words: '.schedule__head .h2, .side-block > .h3',
    text: '.schedule__head p, .momo, .tickets > *, .rule, .rules__caption',
    images: [],
  },
  '#training': {
    words: '#ytt-title',
    text: '.ytt-date, .ytt-facts > div, .ytt-panel__body > .btn, .ytt-intro, .tabs, .tabpanels',
    images: [['.ytt-panel__photo', 'left']],
  },
  '#teachers': {
    words: '.teachers__head .h2, .quote-tile__q',
    text: '.teachers__head p, .quote-tile__by',
    images: [['.quote-tile__photo', 'up']],
  },
  '#visit': {
    words: '.shop__text .h2, .visit-panel__head .h2',
    text: '.shop__text > p, .shop__list li, .shop__text > .btn, .visit-panel__rows > div, .visit-panel > .btn',
    images: [['.shop__photo', 'right'], ['.visit-panel__map', 'up']],
  },
};

const CURTAIN = {
  up: 'inset(100% 0% 0% 0%)',
  down: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
};

// wrap each word in a clipping span; returns an undo that puts React's original nodes back
function splitWords(el) {
  const kids = [...el.childNodes];
  const text = el.textContent.trim().replace(/\s+/g, ' ');
  if (!text || el.querySelector('*')) return null;
  el.setAttribute('aria-label', text);
  const frag = document.createDocumentFragment();
  text.split(' ').forEach((w, i) => {
    if (i) frag.append(' ');
    const outer = document.createElement('span');
    outer.className = 'rv-w';
    outer.setAttribute('aria-hidden', 'true');
    const inner = document.createElement('span');
    inner.className = 'rv-i';
    inner.textContent = w;
    outer.append(inner);
    frag.append(outer);
  });
  el.replaceChildren(frag);
  return () => {
    el.replaceChildren(...kids);
    el.removeAttribute('aria-label');
  };
}

// Global motion system. Content is visible by default in CSS; only blocks that start below the
// fold are hidden by JS, and a failsafe reveals anything still hidden once it is on screen.
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    const undo = [];

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const vh = window.innerHeight;
      const below = (el) => el.getBoundingClientRect().top >= vh * 0.92;

      // 0. hero intro on load: title words rise, then lead, buttons and the facts bar
      const root = document.documentElement;
      const heroTitle = document.querySelector('.hero__title');
      if (heroTitle) {
        const u = splitWords(heroTitle);
        if (u) undo.push(u);
        const tl = gsap.timeline({ delay: 0.15 });
        tl.call(() => root.classList.add('rv-ready'))
          .from('.hero__title .rv-i', { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.07 })
          .from('.hero__lead', { opacity: 0, y: 18, duration: 0.7, ease: 'power2.out' }, 0.35)
          .from('.hero__content .btn-row > *', { opacity: 0, y: 14, duration: 0.6, ease: 'power2.out', stagger: 0.08, clearProps: 'transform,opacity' }, 0.5)
          .from('.hero__fact', { opacity: 0, y: 22, duration: 0.6, ease: 'power3.out', stagger: 0.07, clearProps: 'transform,opacity' }, 0.6);
      }
      

      // section reveals: everything that enters in the same frame is staggered as one group
      let queue = [];
      let raf = 0;
      const enqueue = (play) => {
        queue.push(play);
        if (!raf)
          raf = requestAnimationFrame(() => {
            queue.forEach((fn, i) => fn(Math.min(i * 0.05, 0.7)));
            queue = [];
            raf = 0;
          });
      };
      const onceTrigger = (el, start, play) => {
        let done = false;
        ScrollTrigger.create({
          trigger: el,
          start,
          once: true,
          onEnter: () => {
            if (done) return;
            done = true;
            enqueue(play);
          },
        });
      };

      Object.entries(REVEALS).forEach(([id, cfg]) => {
        const sec = document.querySelector(id);
        if (!sec) return;

        // headings: word-by-word masked rise
        sec.querySelectorAll(cfg.words).forEach((h) => {
          if (!below(h)) return;
          const u = splitWords(h);
          if (!u) return;
          undo.push(u);
          const inner = h.querySelectorAll('.rv-i');
          gsap.set(inner, { yPercent: 110 });
          onceTrigger(h, 'top 88%', (d) => gsap.to(inner, { yPercent: 0, duration: 0.95, ease: 'power4.out', stagger: 0.06, delay: d, overwrite: true }));
        });

        // photos: clip-path curtain + image settling from 1.18x
        cfg.images.forEach(([sel, dir]) => {
          sec.querySelectorAll(sel).forEach((fig) => {
            if (!below(fig)) return;
            const imgs = fig.querySelectorAll(':scope > img, :scope > iframe');
            gsap.set(fig, { clipPath: CURTAIN[dir] });
            gsap.set(imgs, { scale: 1.18, transition: 'none' });
            onceTrigger(fig, 'top 90%', (d) => {
              gsap.to(fig, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'power3.inOut', delay: d, clearProps: 'clipPath', overwrite: 'auto' });
              gsap.to(imgs, { scale: 1, duration: 1.5, ease: 'power2.out', delay: d, clearProps: 'transform,transition', overwrite: 'auto' });
            });
          });
        });

        // text blocks, rows, chips, cards: fade + rise in a stagger (CSS transitions paused meanwhile)
        sec.querySelectorAll(cfg.text).forEach((el) => {
          if (!below(el)) return;
          gsap.set(el, { opacity: 0, y: 20, transition: 'none' });
          onceTrigger(el, 'top 94%', (d) =>
            gsap.to(el, { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out', delay: 0.2 + d, clearProps: 'transform,opacity,transition', overwrite: 'auto' })
          );
        });
      });

      // 1. reveals: fade + 16px rise, once
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 0.92) return;
        gsap.set(el, { opacity: 0, y: 16 });
        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          once: true,
          onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', overwrite: true }),
        });
      });

      // 2. stamp-in brand marks (RYT badge, the orange stamp)
      gsap.utils.toArray('[data-stamp]').forEach((el) => {
        gsap.set(el, { opacity: 0, scale: 1.14, rotation: -9 });
        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          once: true,
          onEnter: () => gsap.to(el, { opacity: 1, scale: 1, rotation: -3, duration: 0.55, ease: 'back.out(1.8)', overwrite: true }),
        });
      });

      // 3. poster sentence photo slots: the second photo wipes in as the studio section scrolls
      gsap.utils.toArray('[data-pill-top]').forEach((img, i) => {
        gsap.fromTo(
          img,
          { clipPath: i % 2 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: { trigger: '#studio', start: 'top 30%', end: 'bottom 60%', scrub: 0.6 },
          }
        );
      });

      // 4. gentle parallax on the studio photo pair (desktop only, ≤ 24px)
      if (window.innerWidth >= 900) {
        gsap.utils.toArray('[data-parallax]').forEach((el) => {
          const d = parseFloat(el.dataset.parallax) || 0;
          gsap.fromTo(el, { y: -d }, { y: d, ease: 'none', scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } });
        });
      }

      // 5. teacher cards are dealt in with a short stagger
      gsap.utils.toArray('[data-deal]').forEach((grid) => {
        const cards = grid.children;
        if (grid.getBoundingClientRect().top < vh * 0.92) return;
        gsap.set(cards, { opacity: 0, y: 24, rotation: (i) => (i % 2 ? 2 : -2), transition: 'none' });
        ScrollTrigger.create({
          trigger: grid,
          start: 'top 85%',
          once: true,
          onEnter: () => gsap.to(cards, { opacity: 1, y: 0, rotation: 0, duration: 0.6, ease: 'power3.out', stagger: 0.07, overwrite: true, clearProps: 'transform,transition' }),
        });
      });
    });

    // failsafe: anything hidden that is already on screen is revealed after 2s and after
    // every scroll stop (covers fast nav jumps and missed triggers), so nothing stays invisible
    const reveal = () => {
      ScrollTrigger.getAll().forEach((st) => {
        const el = st.trigger;
        if (!st.vars.once || !el || !st.vars.onEnter) return;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) st.vars.onEnter();
      });
    };
    const t = setTimeout(reveal, 2000);
    ScrollTrigger.addEventListener('scrollEnd', reveal);

    return () => {
      clearTimeout(t);
      ScrollTrigger.removeEventListener('scrollEnd', reveal);
      mm.revert();
      undo.splice(0).forEach((u) => u());
    };
  });

  return null;
}
