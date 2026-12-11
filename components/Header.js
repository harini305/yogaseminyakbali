'use client';

import { useEffect, useState } from 'react';
import { nav } from '@/data/content';

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // reload always starts at the top
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (!location.hash) window.scrollTo(0, 0);

    const hero = document.getElementById('home');
    const footer = document.querySelector('.footer');

    const heroIo = new IntersectionObserver(
      ([e]) => {
        setSolid(!e.isIntersecting);
        document.documentElement.classList.toggle('on-hero', e.isIntersecting);
      },
      { rootMargin: '-84px 0px 0px 0px', threshold: 0 }
    );
    heroIo.observe(hero);

    const footIo = new IntersectionObserver(([e]) => {
      setHidden(e.isIntersecting);
      document.documentElement.classList.toggle('at-footer', e.isIntersecting);
    });
    footIo.observe(footer);

    // scroll-spy: the section crossing the middle of the screen is active
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-50% 0px -50% 0px' }
    );
    document.querySelectorAll('main > section[id]').forEach((s) => spy.observe(s));

    return () => {
      heroIo.disconnect();
      footIo.disconnect();
      spy.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const cls = ['header', solid || open ? 'is-solid' : '', hidden && !open ? 'is-hidden' : ''].join(' ');

  return (
    <header className={cls}>
      <div className="header__inner wrap">
        <a href="#home" className="header__logo" aria-label="Yoga 108 Bali, back to top" onClick={() => setOpen(false)}>
          <img src="/images/logo-wordmark.webp" alt="Yoga 108 Bali" width="640" height="164" />
        </a>
        <nav className="header__nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#schedule" className="btn btn--solid header__cta">
          Book a class
        </a>
        <button
          className="header__burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" className={`mmenu ${open ? 'is-open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#schedule" className="btn btn--solid" onClick={() => setOpen(false)}>
          Book a class
        </a>
      </div>
    </header>
  );
}
