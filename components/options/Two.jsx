import { Onest } from 'next/font/google';
import EnquiryForm from '../root/EnquiryForm';
import PlanDemo from './PlanDemo';
import OrderDemo from './OrderDemo';
import { Header, Footer, Faq, OptionBar } from './Parts';
import { projects, steps, products, waMeeting } from './data';
import form from './twoForm.module.css';
import s from './two.module.css';

const onest = Onest({ subsets: ['latin'], variable: '--font-two', display: 'swap' });
const work = Object.fromEntries(projects.map((p) => [p.id, p]));

function Project({ id, className, children }) {
  const p = work[id];
  return (
    <a href={`/case-studies/${id}`} className={`${s.project} ${className}`}>
      <div className={s.small} aria-hidden={id === 'giftism' ? undefined : true}>{children}</div>
      <h3>{p.name}</h3>
      <p>{p.line}</p>
    </a>
  );
}

export default function Two() {
  return (
    <div className={`${s.page} ${onest.variable}`} id="top">
      <Header links={[['Follow an order', '#order'], ['Results', '#results'], ['Our projects', '#projects'], ['How we work', '#process'], ['Products', '#products']]} />
      <main>
        <section className={s.hero}>
          <div className={s.wrap}>
            <h1>One machine stops. Your whole plan should not.</h1>
            <div>
              <p>We make software for factories. It plans the work, watches the stock, and plans again when something changes. Your ERP stays.</p>
              <div className={s.actions}><a href="#contact" className={s.white}>Get an ERP gap check</a><a href={waMeeting} target="_blank" rel="noopener noreferrer" className={s.line}>Talk on WhatsApp</a></div>
            </div>
            <PlanDemo />
          </div>
        </section>

        <section id="order" className={s.order}>
          <div className={s.wrap}>
            <h2>Now follow one order yourself</h2>
            <p className={s.lead}>From the first message to the truck. No Excel sheet, no phone call, and no typing the same thing again.</p>
            <OrderDemo />
          </div>
        </section>

        <section id="results" className={s.results}>
          <div className={s.wrap}>
            <h2>What changed for our customers</h2>
            <div className={s.time}>
              <h3>Planning 3 difficult jobs</h3>
              <p><span>Before</span><i /><b>4 hours</b></p>
              <p><span>Now</span><i /><b>30 minutes</b></p>
            </div>
            <div className={s.pair}>
              <div>
                <svg viewBox="0 0 500 100" role="img" aria-label="500 dots. Only one is wrong.">{Array.from({ length: 500 }, (_, i) => <circle key={i} cx={(i % 50) * 10 + 5} cy={Math.floor(i / 50) * 10 + 5} r="3.4" className={i === 337 ? s.wrong : undefined} />)}</svg>
                <h3>99.8% correct stock</h3>
                <p>Every dot is one stock record. Out of 500, only one is wrong.</p>
              </div>
              <div>
                <div className={s.saved} role="img" aria-label="15 percent of the sheet is saved"><span>Used</span><span>Saved</span></div>
                <h3>Up to 15% less material</h3>
                <p>The software finds the best way to use each sheet.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className={s.projects}>
          <div className={s.wrap}>
            <h2>Our work, in five businesses</h2>
            <div className={s.grid}>
              <Project id="giftism" className={s.p1}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/clients/giftism-home.webp" alt="Giftism website, home page" width="1600" height="1000" loading="lazy" />
              </Project>
              <Project id="printing-packaging" className={s.p2}>
                <ul className={s.ticks}>{['Enquiry', 'Job card', 'Production', 'Dispatch', 'Invoice'].map((x, i) => <li key={x} className={i < 3 ? s.yes : undefined}>{x}</li>)}</ul>
              </Project>
              <Project id="pcb-electronics" className={s.p3}>
                <div className={s.board}>{Array.from({ length: 24 }, (_, i) => <i key={i} className={i < 15 ? s.yes : i < 18 ? s.now : undefined} />)}<span>15 of 24 boards checked</span></div>
              </Project>
              <Project id="textile-embroidery" className={s.p4}>
                <div className={s.bands}>{['Cloth', 'Yarn', 'Pieces', 'Rate'].map((x) => <span key={x}>{x}</span>)}</div>
              </Project>
              <Project id="iot-embroidery" className={s.p5}>
                <div className={s.heads}>{Array.from({ length: 8 }, (_, i) => <i key={i} className={i === 5 ? s.fault : undefined} />)}<span>Head 6: thread break</span></div>
              </Project>
            </div>
          </div>
        </section>

        <section id="process" className={s.process}>
          <div className={s.wrap}>
            <h2>We start beside your work, not in place of it</h2>
            <ol>{steps.map(([t, d], i) => <li key={t} style={{ '--i': i }}><h3>{t}</h3><p>{d}</p></li>)}</ol>
            <p className={s.present}>Your present work goes on, every day</p>
          </div>
        </section>

        <section id="products" className={s.products}>
          <div className={s.wrap}>
            <h2>Small start? Take a ready product.</h2>
            <ul>{products.map(([t, d, h]) => <li key={t}><a href={h}><h3>{t}</h3><p>{d}</p><strong>See {t}</strong></a></li>)}</ul>
          </div>
        </section>

        <section className={s.questions}><div className={s.wrap}><h2>Questions</h2><Faq /></div></section>

        <section id="contact" className={s.contact}>
          <div className={s.wrap}>
            <div><h2>Show us your plan. We will show you the gaps.</h2><p>We check how you work today and give you a list of ERP gaps, the work that can become automatic, and a step-by-step plan.</p></div>
            <EnquiryForm styles={form} />
          </div>
        </section>
      </main>
      <Footer />
      <OptionBar now={2} />
    </div>
  );
}
