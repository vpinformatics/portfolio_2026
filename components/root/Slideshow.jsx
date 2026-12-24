'use client';

import { useEffect, useRef, useState } from 'react';
import { PlanScreen, ChatScreen, SiteScreen, RulesScreen, GapScreen } from './Scenes';
import s from './root.module.css';

const wa = (text) => `https://wa.me/919664743159?text=${encodeURIComponent(text)}`;
const check = ['Get an ERP gap check', '#contact'];
const meeting = ['Book a meeting on WhatsApp', wa("Hi, I'd like to schedule a strategy consultation.")];
const most = 'Most factories do not need another ERP. They need fewer manual decisions, less dependence on a few people, and a clear view of the work.';

const slides = [
  { tab: 'Production delays', kind: 'Factory software', title: 'Remove production delays', red: 'with custom software', copy: 'Do less work by hand and see your work clearly. We make planning, stock, quality control, dispatch, and daily work simple.', sub: most, links: [check, meeting], Scene: PlanScreen },
  { tab: 'WhatsApp CRM', kind: 'Ready product', title: 'Turn WhatsApp chats', red: 'into paying customers', copy: 'Manage leads, support, and sales in one place. You get one inbox, campaigns, automation, and online selling.', sub: 'Make work simple, make it automatic, and grow. Your customers already use this app.', links: [['See WhatsApp CRM', '/products/whatsapp-crm'], ['Ask on WhatsApp', wa("Hi, I'd like to know more about the WhatsApp CRM.")]], Scene: ChatScreen },
  { tab: 'Business website', kind: 'Ready product', title: 'A professional business website,', red: 'live in days', copy: 'Our team designs it, makes it secure, and puts it live for ₹11,000. It comes with CRM, work planner, accounting, and more.', sub: 'Customers trust you, you get more leads, and it is open 24 hours. You do not need technical knowledge.', links: [['See the website package', '/products/static-website'], ['Ask for a free quote', '#contact']], Scene: SiteScreen },
  { tab: 'Key people', kind: 'Factory software', title: 'Put production knowledge into a system', red: 'that keeps work moving', copy: 'Depend less on planners, supervisors, Excel sheets, and follow-up by hand. Your knowledge becomes clear steps that can grow with you, and you see the work live.', sub: most, links: [check, meeting], Scene: RulesScreen },
  { tab: 'ERP gaps', kind: 'Factory software', title: 'Most factories already have software.', red: 'Few can see their work clearly.', copy: 'We do not replace your ERP. We close the gaps around it: planning in Excel, approvals by hand, production you cannot see, and dependence on key people.', sub: most, links: [check, meeting], Scene: GapScreen },
];

const Play = ({ on }) => <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">{on ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4l13 8-13 8z" />}</svg>;
const Arrow = ({ back }) => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d={back ? 'M15 4l-8 8 8 8' : 'M9 4l8 8-8 8'} /></svg>;

/** The next slide comes when the red line on the current tab is full. It waits while someone points at or uses the slide. */
export default function Slideshow() {
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hold, setHold] = useState(false);
  const touch = useRef(null);

  // Starts only in the browser, and never for people who asked their device for less motion.
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true);
  }, []);

  const next = (step) => setNow((n) => (n + step + slides.length) % slides.length);
  const choose = (i) => { setNow(i); setPlaying(false); };
  const swipe = (e) => {
    const move = e.changedTouches[0].clientX - (touch.current ?? e.changedTouches[0].clientX);
    if (Math.abs(move) > 60) { next(move < 0 ? 1 : -1); setPlaying(false); }
  };

  return (
    <section id="home" className={s.hero} aria-roledescription="slideshow" aria-label="What we do">
      <div className={s.wrap}>
        <div
          className={s.slides}
          onMouseEnter={() => setHold(true)}
          onMouseLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={() => setHold(false)}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={swipe}
        >
          {slides.map(({ tab, title, red, copy, sub, links, Scene }, i) => {
            const Title = i === 0 ? 'h1' : 'h2';
            return (
              <div key={tab} className={`${s.slide} ${i === now ? s.show : ''}`} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
                <div>
                  <Title>{title} <em>{red}</em></Title>
                  <p className={s.copy}>{copy}</p>
                  <div className={s.actions}>
                    {links.map(([label, href], n) => <a key={label} href={href} className={n ? s.button2 : s.button} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}</a>)}
                  </div>
                  <p className={s.sub}>{sub}</p>
                </div>
                <figure><Scene /><figcaption>Example screen</figcaption></figure>
              </div>
            );
          })}
        </div>

        <div className={`${s.tabs} ${hold ? s.hold : ''}`}>
          <button type="button" className={s.play} onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Stop the slideshow' : 'Play the slideshow'}><Play on={playing} /></button>
          {slides.map(({ tab, kind }, i) => (
            <button key={tab} type="button" className={`${s.tab} ${i === now ? s.on : ''}`} aria-current={i === now ? 'true' : undefined} onClick={() => choose(i)}>
              <i className={i === now && playing ? s.run : undefined} onAnimationEnd={() => next(1)} />
              <strong>{tab}</strong><span>{kind}</span>
            </button>
          ))}
          <p className={s.count} aria-hidden="true">{now + 1} of {slides.length}: {slides[now].tab}</p>
          <button type="button" className={s.step} onClick={() => choose((now + slides.length - 1) % slides.length)} aria-label="Slide before this"><Arrow back /></button>
          <button type="button" className={s.step} onClick={() => choose((now + 1) % slides.length)} aria-label="Next slide"><Arrow /></button>
        </div>
      </div>
    </section>
  );
}
