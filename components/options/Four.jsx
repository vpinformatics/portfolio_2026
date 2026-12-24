import SiteHeader from '../SiteHeader';
import SiteFooter from '../SiteFooter';
import SvgIcon from '../SvgIcon';
import EnquiryForm from '../root/EnquiryForm';
import { workIcons } from '../root/Scenes';
import { businessCards, faqData } from '../siteData';
import { OptionBar } from './Parts';
import { projects, redBtn, steps } from './data';
import Slider from './Slider';
import { Chats, Floor, Gears, Skyline, resultArt } from './Backdrops';
import f from './four.module.css';

/* Option 4: a light page in white and red. Black is for text and the footer only (about a tenth of the page).
   Line drawings from Backdrops.jsx lie behind the sections. */
const links = [
  ['#outcomes', 'Results'],
  ['#solutions', 'What we do'],
  ['#portfolio', 'Projects'],
  ['/products', 'Products'],
  ['#process', 'How we work'],
  ['#decision', 'Questions'],
];
const cta = ['#contact', 'Get an ERP gap check'];

const h2 = 'text-3xl md:text-[42px] md:leading-[1.12] font-black text-slate-950 [text-wrap:balance]';
const lead = 'text-slate-600 text-lg font-medium leading-relaxed';

const results = [
  ['30 minutes', 'for planning, not 4 hours', 'Before, planning 3 difficult jobs took almost 4 hours every day.'],
  ['99.8%', 'correct stock', 'Before, stock was checked by hand.'],
  ['Up to 15%', 'less material waste', 'Before, people decided by hand how much material to use.'],
];
const gaps = [
  ['Planning in Excel', 'Planning inside the system'],
  ['Approvals by hand', 'Automatic quality checks'],
  ['Follow-up by phone', 'Live status for everyone'],
  ['Knowledge with a few people', 'Knowledge in the system'],
  ['Action after a problem', 'You see the problem before it comes'],
];
const products = [
  ['WhatsApp CRM', 'One inbox for leads, support, and sales, with campaigns and automation.', '/products/whatsapp-crm'],
  ['Business website', 'Designed, secured, and put live by our team for ₹11,000.', '/products/static-website'],
  ['DaySpark', 'Our own Android app for alarms, reminders, timers, and counters.', '/dayspark'],
];
const pictures = { giftism: 'gifting', 'printing-packaging': 'printing', 'pcb-electronics': 'pcb', 'textile-embroidery': 'textile', 'iot-embroidery': 'embroidery' };
const productColours = ['green', 'blue', 'gold'];
const productIcons = ['M5 5h22v16H14l-6 6v-6H5zM10 11h12M10 15h8', 'M4 6h24v20H4zM4 12h24M8 17h8v5H8zM20 17h5M20 21h5', 'M16 8a9 9 0 1 0 .01 0zM16 12v6l4 2M7 9L4 6M25 9l3-3'];
const gets = ['A review of how you work', 'A list of your ERP gaps', 'Where you depend too much on one person', 'Work that can become automatic', 'A step-by-step plan'];

// eslint-disable-next-line @next/next/no-img-element
const Picture = ({ id, big }) => <div className={`${f.picture} ${big ? f.big : ''}`}><img src={`/home/light/${pictures[id]}.webp`} alt="" width="970" height="600" loading="lazy" /></div>;

export default function Four() {
  const gift = projects[4];
  return (
    <div className="min-h-screen bg-white text-slate-800 text-[17px]">
      <SiteHeader links={links} cta={cta} />
      <main className={f.main}>
        <Slider />

        <section id="outcomes" className="px-4 pb-24">
          <div className={`max-w-7xl mx-auto ${f.panel} rounded-3xl px-6 py-10 md:p-12`}>
            <h2 className="text-2xl md:text-3xl font-black text-slate-950">Results from our projects</h2>
            <div className="grid md:grid-cols-3 gap-8 md:gap-0 mt-9">
              {results.map(([n, what, before], i) => (
                <div key={n} className={`md:px-9 md:first:pl-0 md:last:pr-0 md:border-l ${f.panelLine} md:first:border-0`}>
                  <div className={f.resultArt}>{resultArt[i]}</div>
                  <p className="font-serif text-4xl lg:text-[46px] leading-none font-black tracking-tighter text-slate-950">{n}</p>
                  <p className={`text-red-600 mt-3 text-lg font-extrabold`}>{what}</p>
                  <p className={`text-slate-600 mt-3 leading-relaxed`}>{before}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="solutions" className={`${f.dots} bg-slate-50 border-y border-slate-200 py-24 px-4`}>
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.5fr)] gap-12 lg:gap-20">
            <div className="lg:sticky lg:top-32 self-start">
              <h2 className={h2}>What we do in a factory</h2>
              <p className={`${lead} mt-5`}>Every project starts with one problem in your work. It ends with a result you can measure.</p>
              <a href="#contact" className={`${redBtn} mt-8`}>Tell us your problem</a>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/light/factory.webp" alt="Model of a factory: planning office, store, machines, quality check, and dispatch" width="791" height="429" loading="lazy" className={f.factory} />
            </div>
            <ul className="bg-white border border-slate-200 rounded-3xl px-6 md:px-9">
              {businessCards.map((c) => (
                <li key={c.title} className="grid sm:grid-cols-[56px_minmax(0,1fr)] gap-4 sm:gap-7 py-8 border-b border-slate-200 last:border-0">
                  <span className={`${f.icon} text-slate-950`}>{workIcons[c.title]}</span>
                  <div>
                    <h3 className="text-[22px] font-black text-slate-950">{c.title}</h3>
                    <p className="mt-2 text-slate-600 leading-relaxed">{c.problem} <span className="text-slate-950 font-bold">{c.solution}</span></p>
                    <p className="mt-3 text-red-600 font-extrabold">{c.outcome}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="relative isolate overflow-hidden py-24 px-4">
          <Gears className={f.gears} />
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-5 lg:gap-16 items-end mb-12">
              <h2 className={h2}>You do not need another ERP. You need to close the gaps.</h2>
              <p className={`${lead} max-w-md`}>Most factories already have software. But some work is still in Excel, on phone calls, or only in someone’s mind. We bring this work into one system.</p>
            </div>
            <table className={f.gaps}>
              <thead><tr><th scope="col">Today</th><th scope="col">With our system</th></tr></thead>
              <tbody>{gaps.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section id="portfolio" className={`${f.dots} bg-slate-50 border-y border-slate-200 py-24 px-4`}>
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-12">
              <h2 className={h2}>Our projects</h2>
              <p className={`${lead} mt-5`}>Each project page shows the problem, our solution, and the work before and after.</p>
            </div>
            <a href={`/case-studies/${gift.id}`} className={`${f.card} grid lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.3fr)] bg-white rounded-3xl border border-slate-200 overflow-hidden mb-8`}>
              <div className="p-7 md:p-10 flex flex-col">
                <h3 className="text-[28px] leading-tight font-black text-slate-950">{gift.name}</h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{gift.line}</p>
                <ul className="mt-5 mb-7 text-slate-700 font-semibold">{gift.parts.map((x) => <li key={x} className="py-2.5 border-t border-slate-200">{x}</li>)}</ul>
                <span className={f.more}>See this project <SvgIcon name="ArrowRight" className="w-4 h-4" /></span>
              </div>
              <Picture id={gift.id} big />
            </a>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.slice(0, 4).map((p) => (
                <a key={p.id} href={`/case-studies/${p.id}`} className={`${f.card} flex flex-col bg-white rounded-3xl border border-slate-200 overflow-hidden`}>
                  <Picture id={p.id} />
                  <div className="p-7 md:p-8 flex flex-col flex-1">
                    <h3 className="text-2xl font-black text-slate-950">{p.name}</h3>
                    <p className="mt-3 mb-5 text-slate-600 leading-relaxed">{p.line}</p>
                    <p className="mb-6 text-slate-950 font-extrabold">{p.result}</p>
                    <span className={f.more}>See this project <SvgIcon name="ArrowRight" className="w-4 h-4" /></span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="relative isolate overflow-hidden py-24 px-4">
          <Floor className={f.floor} />
          <div className="max-w-7xl mx-auto">
            <h2 className={h2}>How we work with you</h2>
            <ol className={f.steps}>
              {steps.map(([t, d], i) => <li key={t}><span>{i + 1}</span><h3 className="text-xl font-black text-slate-950">{t}</h3><p className="mt-2 text-slate-600 leading-relaxed">{d}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="px-4 pb-24">
          <div className="max-w-7xl mx-auto border-t border-slate-200 pt-20 grid lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.5fr)] gap-10 lg:gap-20">
            <div>
              <h2 className={h2}>Ready products</h2>
              <p className={`${lead} mt-5`}>For any business, not only factories.</p>
            </div>
            <ul className="border-t border-slate-200">
              {products.map(([t, d, href], i) => (
                <li key={t} className="border-b border-slate-200">
                  <a href={href} className={`${f.product} ${f[productColours[i]]} grid grid-cols-[56px_minmax(0,1fr)] sm:grid-cols-[56px_minmax(0,.8fr)_minmax(0,1.3fr)_24px] gap-x-6 gap-y-2 items-center py-6`}>
                    <span className={`${f.fill} grid place-items-center w-14 h-14 rounded-2xl`}><svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={productIcons[i]} /></svg></span>
                    <h3 className="text-[22px] font-black text-slate-950">{t}</h3>
                    <p className="text-slate-600 col-start-2 sm:col-start-auto">{d}</p>
                    <SvgIcon name="ArrowRight" className="w-5 h-5 text-red-600 hidden sm:block" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="decision" className={`${f.dots} bg-slate-50 border-y border-slate-200 py-24 px-4`}>
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.5fr)] gap-10 lg:gap-20">
            <div><h2 className={h2}>Questions owners ask us</h2><Chats className={f.chats} /></div>
            <div className={f.faq}>
              {faqData.map(([q, a], i) => <details key={q} open={i === 0} className="bg-white border border-slate-200 rounded-2xl mb-3"><summary className="text-slate-950">{q}</summary><p className="text-slate-600">{a}</p></details>)}
            </div>
          </div>
        </section>

        <section id="contact" className="py-24 px-4">
          <div className={`relative isolate overflow-hidden max-w-7xl mx-auto ${f.panel} rounded-3xl px-5 pt-12 pb-40 md:px-14 md:pt-14 md:pb-44 grid lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] gap-12 lg:gap-16`}>
            <Skyline className={f.skyline} />
            <div>
              <h2 className="text-3xl md:text-[42px] md:leading-[1.12] font-black text-slate-950">Get an ERP gap check</h2>
              <p className={`text-slate-600 mt-5 text-lg leading-relaxed`}>Tell us about your work. We find where it still depends on Excel, phone calls, and a few key people.</p>
              <h3 className="mt-10 mb-3 text-xl font-black text-slate-950">What you will get</h3>
              <ul className={f.gets}>{gets.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <EnquiryForm styles={f} />
          </div>
        </section>
      </main>
      <SiteFooter />
      <OptionBar now={4} />
    </div>
  );
}
