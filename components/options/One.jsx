import { Archivo } from 'next/font/google';
import { businessCards } from '../siteData';
import EnquiryForm from '../root/EnquiryForm';
import FactoryTour from './FactoryTour';
import { Header, Footer, Faq, OptionBar } from './Parts';
import { projects, steps, products, waMeeting } from './data';
import s from './one.module.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-one', display: 'swap' });
const card = Object.fromEntries(businessCards.map((c) => [c.title, c]));

const stops = [
  ['Planning office', 'Make the plan in 30 minutes, not 4 hours', card['Production planning']],
  ['Material cutting', 'Use up to 15% less material', card['Material saving']],
  ['Machines', 'See a problem before the machine stops', card['Production forecast']],
  ['Quality', 'Goods move only after approval', card['Quality control']],
  ['Stock', 'Trust your stock: 99.8% correct', card.Stock],
  ['Dispatch', 'Send goods faster, with less paperwork', card.Dispatch],
];
const pictures = { 'printing-packaging': 'printing', 'pcb-electronics': 'pcb', 'textile-embroidery': 'textile', 'iot-embroidery': 'embroidery' };

export default function One() {
  const gift = projects[4];
  return (
    <div className={`${s.page} ${archivo.variable}`}>
      <Header links={[['Our projects', '#projects'], ['How we work', '#process'], ['Products', '#products'], ['Questions', '#questions']]} />
      <main>
        <FactoryTour>
          <section className={s.hero} data-stop>
            <div>
              <h1>Your whole factory, working as one</h1>
              <p>We make software that connects planning, stock, machines, quality, and dispatch. You keep your ERP.</p>
              <div className={s.actions}><a href="#contact" className={s.button}>Get an ERP gap check</a><a href={waMeeting} target="_blank" rel="noopener noreferrer" className={s.button2}>Talk on WhatsApp</a></div>
            </div>
          </section>
          {stops.map(([place, title, c], i) => (
            <section key={place} id={`stop-${i + 1}`} className={s.stop} data-stop>
              <div>
                <p className={s.place}>{place}</p>
                <h2>{title}</h2>
                <dl>
                  <div><dt>Before</dt><dd>{c.problem}</dd></div>
                  <div><dt>Now</dt><dd>{c.solution}</dd></div>
                </dl>
                <ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </section>
          ))}
          <section className={s.erp} data-stop>
            <div>
              <h2>Your ERP stays. We close the gaps around it.</h2>
              <p>Most factories already have software. But planning is still in Excel, approvals are on paper, and only a few people know the work. We connect these parts, so work does not stop when one person is away.</p>
              <a href="#contact" className={s.button}>Find the gaps in my factory</a>
            </div>
          </section>
        </FactoryTour>

        <section id="projects" className={s.projects}>
          <div className={s.wrap}>
            <h2>Factories and businesses we work with</h2>
            <div className={s.models}>
              {projects.slice(0, 4).map((p) => (
                <a key={p.id} href={`/case-studies/${p.id}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/home/${pictures[p.id]}.webp`} alt="" width="1200" height="800" loading="lazy" />
                  <h3>{p.name}</h3>
                  <p>{p.line}</p>
                  <strong>{p.result}</strong>
                </a>
              ))}
            </div>
            <a href={`/case-studies/${gift.id}`} className={s.gift}>
              <div>
                <h3>{gift.name}</h3>
                <p>{gift.line}</p>
                <ul>{gift.parts.map((x) => <li key={x}>{x}</li>)}</ul>
                <strong>See this project</strong>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className={s.shots}><img src="/clients/giftism-home.webp" alt="Giftism website, home page" width="1600" height="1000" loading="lazy" /><img src="/clients/giftism-phone.webp" alt="Giftism website on a phone" width="600" height="1298" loading="lazy" /></div>
            </a>
          </div>
        </section>

        <section id="process" className={s.floor}>
          <div className={s.wrap}>
            <h2>How we work with you</h2>
            <ol>{steps.map(([t, d], i) => <li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
          </div>
        </section>

        <section id="products" className={s.products}>
          <div className={s.wrap}>
            <h2>Ready products you can start with</h2>
            <ul>{products.map(([t, d, h]) => <li key={t}><a href={h}><h3>{t}</h3><p>{d}</p><i aria-hidden="true" /></a></li>)}</ul>
          </div>
        </section>

        <section id="questions" className={s.questions}>
          <div className={s.wrap}><h2>Questions owners ask us</h2><Faq /></div>
        </section>

        <section id="contact" className={s.contact}>
          <div className={s.wrap}>
            <div>
              <h2>Find out where your factory waits</h2>
              <p>Tell us about your work. We check your planning, approvals, stock, and dispatch.</p>
              <h3>You will get</h3>
              <ul>{['A list of your ERP gaps', 'Where you depend too much on one person', 'Work that can become automatic', 'A step-by-step plan'].map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <EnquiryForm styles={s} />
          </div>
        </section>
      </main>
      <Footer />
      <OptionBar now={1} />
    </div>
  );
}
