import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import Testimonials from './Testimonials';
import ContactForm from './ContactForm';
import WhatsAppIcon from './WhatsAppIcon';
import Untangle from './home/Untangle';
import Portfolio from './home/Portfolio';
import { Results, Ledger } from './home/Proof';
import { Process, Products } from './home/Offer';
import { anek } from './home/font';
import s from './home/home.module.css';

const headerLinks = [
  ['#work', 'Our work'],
  ['#results', 'Results'],
  ['#promise', 'Our promise'],
  ['#process', 'How we work'],
  ['#products', 'Products'],
  ['/technical-overview', 'Technology'],
];
const headerCta = ['#contact', 'Get your process checked'];

const wa = (text) => `https://wa.me/919664743159?text=${encodeURIComponent(text)}`;

export const newHomeFaq = [
  ['Do we need to replace our ERP?', 'No. Most of our projects work together with your present system. We add what is missing, such as planning, approvals, and follow-ups that you do on the phone today.'],
  ['Do you work only with factories?', 'No. Factories are our main work. We also make websites, online catalogues, and WhatsApp tools for other businesses. One example is Giftism, a company that sells corporate gifts.'],
  ['How much does custom software cost?', 'It depends on your problem. So we first check how you work, and then we give the price. If you need a business website, our package is ₹11,000. It includes domain, hosting, and business email for the first year.'],
  ['Can we start with one problem?', 'Yes. Start with the step where you lose the most time or material. Add more when your team is comfortable.'],
  ['What if an important person leaves the job?', 'Your planning rules, rates, and approvals stay in the system. The next person can follow the same steps.'],
  ['What happens after I send the form?', 'We reply within 1 working day to understand how you work. Then we tell you what to fix first.'],
];

export default function NewHome() {
  return (
    <div className={`${s.page} ${anek.variable}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-white focus:text-slate-950 focus:px-4 focus:py-3 focus:rounded-xl focus:shadow-xl font-bold">Skip to content</a>
      <SiteHeader links={headerLinks} cta={headerCta} plain />

      <main id="main">
        <Untangle>
          <div className={s.opening}>
            <h1>Custom software that <span className={s.stretch}>simplifies</span> your business</h1>
            <div>
              <p>Orders, planning, stock, quality, and dispatch in one place. See the status of your work without calling five people.</p>
              <div className={s.actions}>
                <a href="#contact" className={s.button}>Get your process checked</a>
                <a href={wa('Hi, I would like to talk about software for my business.')} target="_blank" rel="noopener noreferrer" className={s.whatsapp}><WhatsAppIcon className="w-6 h-6" />Ask on WhatsApp</a>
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
          <h2>Questions business owners ask</h2>
          <dl className={s.talk}>
            {newHomeFaq.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}
          </dl>
        </section>

        <section id="contact" className={`${s.band} ${s.contact} ${s.anchor}`}>
          <h2>Tell us your problem</h2>
          <p className={s.lead}>Fill in this letter. We will check how you work today and tell you what to fix first.</p>
          <a href={wa('Hi, I would like to talk about software for my business.')} target="_blank" rel="noopener noreferrer" className={`${s.whatsapp} ${s.chatFirst}`}><WhatsAppIcon className="w-6 h-6" /><span>Or WhatsApp us: <span className={s.nowrap}>+91 96647 43159</span></span></a>
          <p className={s.aside}>Have you worked with us before? <a href={wa('Hi, I have worked with VP Informatics and would like to share my feedback.')} target="_blank" rel="noopener noreferrer">Share your feedback</a>.</p>
          <ContactForm />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
