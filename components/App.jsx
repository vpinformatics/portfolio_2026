import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import EnquiryForm from './root/EnquiryForm';
import FitCheck from './root/FitCheck';
import Slideshow from './root/Slideshow';
import { Results, ErpGap, People, Flow, Work, Reasons, Projects, Process } from './root/Sections';
import { faqData } from './siteData';
import { barlow, plex } from './root/font';
import s from './root/root.module.css';

const headerLinks = [
  ['/#outcomes', 'Results'],
  ['/#solutions', 'Solutions'],
  ['/#portfolio', 'Our projects'],
  ['/products', 'Products'],
  ['/#process', 'How we work'],
  ['/#decision', 'Are we right for you?'],
];
const headerCta = ['/#contact', 'Get an ERP gap check'];

export default function App() {
  return (
    <div className={`${s.page} ${barlow.variable} ${plex.variable}`}>
      <SiteHeader links={headerLinks} cta={headerCta} plain />

      <main>
        <Slideshow />
        <Results />
        <ErpGap />
        <People />
        <Flow />
        <Work />
        <Reasons />
        <Projects />
        <Process />

        <section id="decision" className={`${s.band} ${s.tint}`}>
          <div className={s.wrap}>
            <div className={s.head}>
              <h2>Are we right for you?</h2>
              <p>Please check this before our first call. It is an honest answer for both of us.</p>
            </div>
            <FitCheck />
            <h3 className={s.faqTitle}>Common questions</h3>
            <dl className={s.faq}>
              {faqData.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}
            </dl>
          </div>
        </section>

        <section id="contact" className={`${s.band} ${s.contact}`}>
          <div className={`${s.wrap} ${s.contactGrid}`}>
            <div>
              <h2>Get an ERP gap check</h2>
              <p>Find out where planning, approvals, stock, dispatch, and daily decisions still depend on Excel, temporary methods, and a few key people.</p>
              <h3>What you will get</h3>
              <ol className={s.get}>
                {['A review of how you work', 'A list of your ERP gaps', 'Where you depend too much on one person', 'Work that can become automatic', 'A step-by-step plan'].map((x) => <li key={x}>{x}</li>)}
              </ol>
            </div>
            <EnquiryForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
