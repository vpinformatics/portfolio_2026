import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import Testimonials from './Testimonials';
import ContactForm from './ContactForm';
import Untangle from './home/Untangle';
import Portfolio from './home/Portfolio';
import { Results, Ledger } from './home/Proof';
import { Process, Products } from './home/Offer';
import { anek } from './home/font';
import s from './home/home.module.css';

const headerLinks = [
  ['#work', 'Our work'],
  ['#results', 'Results'],
  ['#promise', 'What we owe you'],
  ['#process', 'How we work'],
  ['#products', 'Products'],
  ['/technical-overview', 'Technology'],
];
const headerCta = ['#contact', 'Request a workflow review'];

const wa = (text) => `https://wa.me/919664743159?text=${encodeURIComponent(text)}`;

export const newHomeFaq = [
  ['Do we need to replace our ERP?', 'No. Most projects work alongside the system you have. We fill the gaps around it, such as planning sheets, approvals, and follow-ups that happen on the phone.'],
  ['Do you work only with factories?', 'No. Manufacturing is our main field, and we also build websites, catalogues, and WhatsApp tools for other businesses. Giftism, a corporate gifting company, is one example.'],
  ['How much does custom software cost?', 'It depends on what you need to solve, so we review your workflow before we quote. If you need a business website, our package is ₹11,000 with domain, hosting, and business email for the first year.'],
  ['Can we start with one problem?', 'Yes. We suggest starting with the step that costs you the most time or material, then adding more once your team is comfortable.'],
  ['What happens if a key person leaves?', 'Your planning rules, rates, and approvals stay in the system, so the next person can follow the same steps.'],
  ['What happens after I send the form?', 'We reply within one business day to understand your workflow. You then get our view of what to fix first.'],
];

export default function NewHome() {
  return (
    <div className={`${s.page} ${anek.variable}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-white focus:text-slate-950 focus:px-4 focus:py-3 focus:rounded-xl focus:shadow-xl font-bold">Skip to content</a>
      <SiteHeader links={headerLinks} cta={headerCta} plain />

      <main id="main">
        <Untangle>
          <div className={s.opening}>
            <h1>Custom software that <span className={s.stretch}>untangles</span> your business</h1>
            <div>
              <p>Orders, planning, stock, quality, and dispatch on one thread, so you can see where work stands without calling five people.</p>
              <div className={s.actions}>
                <a href="#contact" className={s.button}>Request a workflow review</a>
                <a href={wa('Hi, I would like to talk about software for my business.')} target="_blank" rel="noopener noreferrer" className={s.more}>Ask on WhatsApp</a>
              </div>
            </div>
          </div>
        </Untangle>

        <Portfolio />
        <Results />
        <Testimonials />
        <Ledger />
        <Process />
        <Products />

        <section id="faq" className={`${s.band} ${s.anchor}`}>
          <h2>Owners ask, we answer</h2>
          <dl className={s.talk}>
            {newHomeFaq.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}
          </dl>
        </section>

        <section id="contact" className={`${s.band} ${s.contact} ${s.anchor}`}>
          <h2>Tell us about your tangle</h2>
          <p className={s.lead}>Fill in the blanks. We will look at how work moves today and tell you what we would fix first.</p>
          <p className={s.aside}>Prefer to talk? <a href={wa('Hi, I would like to talk about software for my business.')} target="_blank" rel="noopener noreferrer">WhatsApp +91 96647 43159</a>. Already worked with us? <a href={wa('Hi, I have worked with VP Informatics and would like to share my feedback.')} target="_blank" rel="noopener noreferrer">Share your feedback</a>.</p>
          <ContactForm />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
