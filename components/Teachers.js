import { teachers } from '@/data/content';
import FlipCard from '@/components/FlipCard';

export default function Teachers() {
  return (
    <section id="teachers" className="sec teachers">
      <div className="teachers__inner wrap">
        <figure className="quote-tile">
          <div className="niche quote-tile__photo hover-zoom">
            <img src="/images/sagi-mugshot.webp" alt="Sagi Jessie Degon holding a 108 mugshot board" loading="lazy" style={{ objectPosition: '50% 30%' }} />
          </div>
          <blockquote className="quote-tile__q">“You are not what you think you are, you are so much more than that!”</blockquote>
          <figcaption className="quote-tile__by">Sagi Jessie Degon, head honcho</figcaption>
        </figure>

        <div className="teachers__main">
          <div className="teachers__head">
            <h2 className="h2">The teachers at 108</h2>
            <p>100% bullshit-free yoga. Pure practice. Where breath, body and mind meet.</p>
          </div>
          <div className="t-grid" data-deal>
            {teachers.map((t) => (
              <FlipCard
                key={t.name}
                className="t-card"
                label={`${t.name}, ${t.role}. Read bio`}
                front={
                  <>
                    <span className="t-card__img">
                      <img src={`/images/${t.img}.webp`} alt="" loading="lazy" />
                    </span>
                    <span className="t-card__cap">
                      <span className="t-card__name">{t.name}</span>
                      <span className="t-card__role">{t.role}</span>
                    </span>
                  </>
                }
                back={
                  <>
                    <span className="t-card__name">{t.name}</span>
                    <p className="t-card__bio">{t.bio}</p>
                    <span className="t-card__ig">Instagram {t.ig}</span>
                  </>
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
