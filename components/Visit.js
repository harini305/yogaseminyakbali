'use client';

import { useRef, useState } from 'react';
import { shop, site } from '@/data/content';

export default function Visit() {
  const [item, setItem] = useState(-1);
  const frontRef = useRef(null);
  const backRef = useRef(null);
  const flip = useRef(false);

  // crossfade between two stacked photos (opacity only), so a swap never blanks
  const show = (i) => {
    if (i === item) return;
    setItem(i);
    const src = i < 0 ? '/images/shop-ganesha.webp' : `/images/${shop.items[i].img}.webp`;
    const pos = i < 0 ? '72% 50%' : shop.items[i].pos;
    const incoming = flip.current ? frontRef.current : backRef.current;
    const outgoing = flip.current ? backRef.current : frontRef.current;
    incoming.style.objectPosition = pos;
    const go = () => {
      incoming.classList.add('is-on');
      outgoing.classList.remove('is-on');
      flip.current = !flip.current;
    };
    if (incoming.getAttribute('src') === src) return go();
    incoming.src = src;
    (incoming.decode ? incoming.decode() : Promise.resolve()).then(go, go);
  };

  const label = item < 0 ? 'Ganesha statue in the Good Karma Shop' : shop.items[item].label;

  return (
    <section id="visit" className="sec visit">
      <div className="visit__inner wrap">
        <div className="shop">
          <div className="shop__text">
            <h2 className="h2">{shop.title}</h2>
            <p>{shop.text}</p>
            <ul className="shop__list">
              {shop.items.map((it, i) => (
                <li key={it.label}>
                  <button
                    type="button"
                    className={`shop__item ${item === i ? 'is-on' : ''}`}
                    aria-pressed={item === i}
                    onMouseEnter={() => show(i)}
                    onFocus={() => show(i)}
                    onClick={() => show(i)}
                  >
                    {it.label}
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" className="btn btn--line" data-compose="Good Karma Shop">
              Ask about the shop
            </button>
          </div>
          <figure className="niche shop__photo" aria-label={label}>
            <img ref={frontRef} className="is-on" src="/images/shop-ganesha.webp" alt={label} loading="lazy" style={{ objectPosition: '72% 50%' }} />
            <img ref={backRef} src="/images/shop-bags.webp" alt="" aria-hidden="true" loading="lazy" />
          </figure>
        </div>

        <div className="visit-panel">
          <div className="visit-panel__head">
            <h2 className="h2">Visit the studio</h2>
            <img className="visit-panel__stamp" src="/images/logo-stamp.webp" alt="" width="360" height="566" loading="lazy" data-stamp />
          </div>
          <dl className="visit-panel__rows">
            <div>
              <dt>Address</dt>
              <dd>
                {site.address}
                <span className="muted"> · near Harris Hotel</span>
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{site.hours}</dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={`https://wa.me/${site.whatsappRaw}`} target="_blank" rel="noopener noreferrer">
                  {site.whatsapp}
                </a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
          </dl>
          <div className="visit-panel__map">
            <iframe title="Map: Yoga 108 Bali, Jl. Drupadi 108, Seminyak" src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <button type="button" className="btn btn--solid" data-compose="Class">
            Message the studio
          </button>
        </div>
      </div>
    </section>
  );
}
