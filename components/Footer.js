import { nav, site } from '@/data/content';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__row wrap">
        <a href="#home" className="footer__logo" aria-label="Back to top">
          <img src="/images/logo-tiger-blue.webp" alt="Yoga 108 Bali" width="300" height="211" loading="lazy" />
        </a>
        <nav className="footer__nav" aria-label="Footer">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <p className="footer__addr">{site.address}</p>
        <a className="footer__ig" href="https://www.instagram.com/yoga108bali/" target="_blank" rel="noopener noreferrer" aria-label="Yoga 108 Bali on Instagram">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
          </svg>
        </a>
      </div>
      <div className="footer__base wrap">
        <span>© 2026 Yoga 108 Bali</span>
        <img src="/images/om-namah-shivaya.webp" alt="Om Namah Shivaya in Sanskrit" width="400" height="81" loading="lazy" />
      </div>
    </footer>
  );
}
