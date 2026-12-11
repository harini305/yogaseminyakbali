import { studio } from '@/data/content';

function Pill({ a, b, posA = '50% 50%', posB = '50% 50%' }) {
  // two stacked photos; the top one is wiped open as the section scrolls (Motion.js)
  return (
    <span className="pill" aria-hidden="true">
      <img src={a} alt="" style={{ objectPosition: posA }} loading="lazy" />
      <img src={b} alt="" style={{ objectPosition: posB }} loading="lazy" data-pill-top />
    </span>
  );
}

export default function Studio() {
  return (
    <section id="studio" className="sec studio">
      <div className="studio__inner wrap">
        <div className="poster-row">
        <p className="poster" aria-label="Real practice. Real teaching. See you on the mat.">
          <span className="poster__line" data-reveal>
            Real practice.{' '}
            <Pill a="/images/shiva-niche.webp" b="/images/pose-studio.webp" posA="50% 45%" posB="50% 30%" />{' '}
            Real teaching.
          </span>
          <span className="poster__line" data-reveal>
            See you on the{' '}
            <Pill a="/images/hands-mat.webp" b="/images/group-class.webp" posA="50% 60%" posB="50% 45%" />{' '}
            <span className="poster__accent">mat.</span>
          </span>
        </p>
          <img className="studio__stamp" src="/images/logo-stamp.webp" alt="Yoga 108 stamp logo" loading="lazy" width="360" height="566" data-stamp />
        </div>

        <div className="studio__split">
          <div className="studio__text">
            <h2 className="h2">{studio.title}</h2>
            <p className="lead">{studio.story}</p>
            <p>{studio.mission}</p>
            <ul className="chips" aria-label="At the studio">
              {studio.chips.map((c) => (
                <li key={c} className="chip">
                  {c}
                </li>
              ))}
            </ul>
            <div className="btn-row">
              <a href="#schedule" className="btn btn--solid">
                See this week’s classes
              </a>
              <a href="#teachers" className="btn btn--line">
                Meet the teachers
              </a>
            </div>
          </div>

          <div className="studio__photos">
            <figure className="niche studio__big hover-zoom" data-parallax="-10">
              <img src="/images/dancing-shiva.webp" alt="Students in dancing Shiva pose in the Yoga 108 studio" loading="lazy" style={{ objectPosition: '50% 35%' }} />
            </figure>
            <figure className="niche studio__small hover-zoom" data-parallax="10">
              <img src="/images/pose-studio.webp" alt="A student holding a standing pose in the Yoga 108 studio" loading="lazy" style={{ objectPosition: '50% 30%' }} />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
