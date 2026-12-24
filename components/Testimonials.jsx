import { testimonials, getCaseStudy } from './siteData';
import s from './home/home.module.css';

/** Real client quotes from siteData.js. Shows nothing until a client has given one. */
export default function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section id="testimonials" className={`${s.band} ${s.anchor}`}>
      <h2>In our clients’ words</h2>
      {testimonials.map((t) => (
        <figure key={`${t.company}-${t.name}`} className={s.quote}>
          <blockquote>{t.quote}</blockquote>
          <figcaption>
            <strong>{t.name}</strong>, {[t.role, t.company].filter(Boolean).join(', ')}
            {getCaseStudy(t.caseStudy) && <a href={`/case-studies/${t.caseStudy}`} className={s.more}>Read the project</a>}
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
