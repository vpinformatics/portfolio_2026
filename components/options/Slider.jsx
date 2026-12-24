'use client';

import { useEffect, useRef, useState } from 'react';
import SvgIcon from '../SvgIcon';
import WhatsAppIcon from '../WhatsAppIcon';
import { Sides } from './Backdrops';
import SliderScreen from './SliderScreens';
import { btn, lineBtn, waMeeting } from './data';
import f from './four.module.css';

const check = ['Get an ERP gap check', '#contact'];
const meeting = ['Meet us on WhatsApp', waMeeting];
const most = 'Most factories do not need another ERP. They need fewer manual decisions, less dependence on a few people, and a clear view of the work.';

// The five slides of the original home page, with the same meaning in simple English, and one for our own app.
// `colour` is a class in four.module.css. Factory slides stay red.
const slides = [
  { tab: 'Production delays', art: 'belt', title: 'Remove production delays', red: 'with custom software', copy: 'Do less work by hand and see your work clearly. We make planning, stock, quality control, dispatch, and daily work simple.', sub: most, links: [check, meeting] },
  { tab: 'WhatsApp CRM', art: 'chat', badge: 'Product', colour: 'green', Icon: WhatsAppIcon, title: 'Turn WhatsApp chats', red: 'into paying customers', copy: 'Manage leads, support, and sales in one place. You get one inbox, campaigns, automation, and online selling.', sub: 'Make work simple, make it automatic, and grow. Your customers already use this app.', links: [['See WhatsApp CRM', '/products/whatsapp-crm'], ['Ask on WhatsApp', `https://wa.me/919664743159?text=${encodeURIComponent("Hi, I'd like to know more about the WhatsApp CRM.")}`]] },
  { tab: 'Business website', art: 'web', badge: 'Product', colour: 'blue', title: 'A professional business website,', red: 'live in days', copy: 'Our team designs it, makes it secure, and puts it live for ₹11,000. It comes with CRM, work planner, accounting, and more.', sub: 'Customers trust you, you get more leads, and it is open 24 hours. You do not need technical knowledge.', links: [['See the website package', '/products/static-website'], ['Ask for a free quote', '#contact']] },
  { tab: 'DaySpark alarm app', art: 'alarm', badge: 'Free app', colour: 'gold', title: 'Alarms that ring,', red: 'even on silent', copy: 'Alarms, reminders, timers, and counters for your whole day, in one Android app. No ads, no sign-up, and it works without internet.', sub: 'Made by our own team. Coming soon to Google Play.', links: [['See DaySpark', '/dayspark'], ['See every feature', '/dayspark/features']] },
  { tab: 'Key people', art: 'people', title: 'Put production knowledge into a system', red: 'that keeps work moving', copy: 'Depend less on planners, supervisors, Excel sheets, and follow-up by hand. Your knowledge becomes clear steps, and you see the work live.', sub: most, links: [check, meeting] },
  { tab: 'ERP gaps', art: 'pieces', title: 'Most factories already have software.', red: 'Few can see their work clearly.', copy: 'We do not replace your ERP. We close the gaps around it: planning in Excel, approvals by hand, production you cannot see, and dependence on key people.', sub: most, links: [check, meeting] },
];

const icons = { back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', stop: 'M9 6v12M15 6v12', play: 'M8 5l11 7-11 7z' };
const Round = ({ icon, label, onClick }) => (
  <button type="button" onClick={onClick} aria-label={label} className="shrink-0 grid place-items-center w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-slate-300 bg-white text-slate-950 hover:border-slate-950 transition-colors">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[icon]} /></svg>
  </button>
);

/** The next slide comes when the red line of the current slide is full. It waits while someone points at the slider. */
export default function Slider() {
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hold, setHold] = useState(false);
  const touch = useRef(0);

  // Starts only in the browser, and never for people who asked their device for less motion.
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true);
  }, []);

  const go = (i) => setNow((i + slides.length) % slides.length);
  const swipe = (e) => {
    const move = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(move) > 60) go(now + (move < 0 ? 1 : -1));
  };
  const colour = (i) => f[slides[i].colour || 'red'];
  const show = (i) => `${f.slide} ${colour(i)} ${i === now ? f.now : ''}`;

  return (
    <section
      id="home"
      className="relative isolate bg-white pt-28 lg:pt-32 pb-20 px-4 overflow-hidden"
      aria-roledescription="slideshow"
      aria-label="What we do"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setHold(true)}
      onBlur={() => setHold(false)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={swipe}
    >
      <div className={f.backs} aria-hidden="true">{slides.map(({ tab, art }, i) => <div key={tab} className={`${show(i)} ${f.back}`}><Sides name={art} styles={f} /></div>)}</div>
      <div className="max-w-7xl mx-auto text-center">
        <div className={f.stack}>
          {slides.map(({ tab, badge, Icon, title, red, copy, links }, i) => {
            const Title = i === 0 ? 'h1' : 'h2';
            return (
              <div key={tab} className={show(i)} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
                <p className="flex items-center justify-center gap-3 text-sm font-extrabold text-slate-600"><span className="flex items-center gap-2">{Icon && <Icon className={`w-5 h-5 ${f.tint}`} />}{tab}</span>{badge && <span className={`${f.fill} rounded-full px-3 py-1 text-xs`}>{badge}</span>}</p>
                <Title className="mt-4 text-[32px] leading-[1.12] md:text-[52px] lg:text-[58px] font-black text-slate-950 [text-wrap:balance]">{title} <span className={`${f.tint} md:block`}>{red}</span></Title>
                <p className="mt-5 max-w-3xl mx-auto text-slate-600 text-[17px] md:text-xl font-medium leading-relaxed [text-wrap:pretty]">{copy}</p>
                <div className="flex flex-col sm:flex-row justify-center gap-3 mt-7">
                  {links.map(([label, href], n) => <a key={label} href={href} className={n ? lineBtn : `${btn} ${f.fill} ${f.press}`} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}{n === 0 && <SvgIcon name="ArrowRight" className="w-4 h-4" />}</a>)}
                </div>
              </div>
            );
          })}
        </div>

        <div className={`${colour(now)} flex items-center justify-center gap-2 sm:gap-5 mt-7 mb-7`}>
          <Round icon="back" label="Slide before this" onClick={() => go(now - 1)} />
          <div className="flex items-center">
            {slides.map(({ tab }, i) => (
              <button key={tab} type="button" onClick={() => go(i)} aria-label={`Slide ${i + 1}: ${tab}`} aria-current={i === now ? 'true' : undefined} className={`${f.dash} ${i === now ? f.wide : ''}`}>
                <span className="bg-slate-300">{i === now && <i key={now} className={`${f.fill} ${playing ? f.run : ''} ${hold ? f.hold : ''}`} onAnimationEnd={() => go(now + 1)} />}</span>
              </button>
            ))}
          </div>
          <Round icon="next" label="Next slide" onClick={() => go(now + 1)} />
          <Round icon={playing ? 'stop' : 'play'} label={playing ? 'Stop the slider' : 'Play the slider'} onClick={() => setPlaying((p) => !p)} />
        </div>

        <div className={`${f.stack} max-w-5xl mx-auto`}>
          {slides.map(({ tab, sub }, i) => (
            <div key={tab} className={`${show(i)} flex flex-col`}>
              <div className="flex-1"><SliderScreen n={i} styles={f} /></div>
              <p className="mt-6 max-w-3xl mx-auto text-slate-950 font-bold leading-relaxed [text-wrap:balance] md:min-h-[56px]">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
