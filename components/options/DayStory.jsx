'use client';

import { useEffect, useRef, useState } from 'react';
import Skyline from './Skyline';
import s from './three.module.css';

// Sky colours through the day: [scroll position, top, bottom]
const sky = [
  [0, [120, 193, 238], [255, 232, 196]],
  [0.2, [74, 163, 226], [214, 238, 248]],
  [0.45, [58, 150, 220], [190, 226, 244]],
  [0.62, [92, 104, 176], [255, 170, 98]],
  [0.74, [17, 27, 66], [92, 66, 122]],
  [0.86, [10, 17, 46], [38, 44, 92]],
  [1, [112, 190, 240], [255, 230, 190]],
];
const messages = [
  [1, '8:05 am', 'Supervisor', 'Printing 1 is free. What should I run?'],
  [1, '8:06 am', 'Supervisor', 'There is no paper for this job.'],
  [2, '10:40 am', 'Customer', 'Where is my order?'],
  [2, '10:44 am', 'Planner', 'I am checking Excel. Please wait.'],
  [3, '1:15 pm', 'Store', 'Excel says 400 sheets. I can see 250.'],
  [3, '1:20 pm', 'Purchase', 'Should I buy more?'],
  [4, '4:30 pm', 'Quality', 'Who approved this lot?'],
  [4, '4:35 pm', 'Dispatch', 'The truck is waiting. Can I load?'],
  [5, '9:10 pm', 'Planner', 'I am on leave tomorrow.'],
  [5, '9:12 pm', 'Supervisor', 'Then who will make the plan?'],
];
const clocks = ['7:55 am', '8:06 am', '10:44 am', '1:20 pm', '4:35 pm', '9:12 pm', '11:30 pm', '8:00 am'];

/** The sky, the lights, and the phone follow the scroll. */
export default function DayStory({ children }) {
  const root = useRef(null); const stage = useRef(null); const list = useRef(null);
  const [scene, setScene] = useState(0);
  const [approved, setApproved] = useState(false);

  useEffect(() => {
    let wait = 0;
    const draw = () => {
      wait = 0;
      const b = root.current.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -b.top / (b.height - window.innerHeight)));
      let i = 0; while (i < sky.length - 2 && p > sky[i + 1][0]) i += 1;
      const [a, b2] = [sky[i], sky[i + 1]]; const q = (p - a[0]) / (b2[0] - a[0]);
      const mix = (n) => `rgb(${a[n].map((c, k) => Math.round(c + (b2[n][k] - c) * q)).join()})`;
      const night = Math.min(1, Math.max(0, (p - 0.6) / 0.12)) * Math.min(1, Math.max(0, (0.98 - p) / 0.09));
      const day = p < 0.72 ? p / 0.68 : (p - 0.9) / 0.6;
      const st = stage.current.style;
      st.setProperty('--top', mix(1)); st.setProperty('--low', mix(2)); st.setProperty('--night', night.toFixed(3));
      st.setProperty('--sx', `${(p < 0.72 ? 49 + day * 6 : 50).toFixed(2)}%`); st.setProperty('--sy', `${(p < 0.72 ? 66 - Math.sin(Math.min(1, Math.max(0, day)) * Math.PI) * 46 : 98 - Math.min(1, Math.max(0, day * 6)) * 34).toFixed(2)}%`);
      const scenes = root.current.querySelectorAll('[data-scene]');
      let best = 0; scenes.forEach((el, n) => { if (el.getBoundingClientRect().top < window.innerHeight * 0.55) best = n; });
      setScene(best);
    };
    const go = () => { if (!wait) wait = requestAnimationFrame(draw); };
    draw();
    window.addEventListener('scroll', go, { passive: true }); window.addEventListener('resize', go);
    return () => { cancelAnimationFrame(wait); window.removeEventListener('scroll', go); window.removeEventListener('resize', go); };
  }, []);

  useEffect(() => { list.current?.scrollTo({ top: 9999, behavior: 'smooth' }); }, [scene]);

  const shown = messages.filter(([n]) => n <= scene);
  const calm = scene >= 7;

  return (
    <div ref={root} className={s.day} id="top">
      <div ref={stage} className={`${s.stage} ${scene === 5 || scene === 6 ? s.dark : ''}`}>
        <div className={s.stars} /><div className={s.moon} /><div className={s.sun} />
        <Skyline className={s.skyline} />
        <div className={s.phoneBox}>
          <div className={`${s.phone} ${scene > 0 && scene < 7 ? s.buzz : ''}`} key={scene > 0 && scene < 6 ? scene : 'still'} aria-hidden="true">
            <div className={s.screen}>
              <p className={s.clock}>{clocks[scene]}</p>
              {!calm && (
                <>
                  <p className={s.count}>{shown.length ? <><b>{shown.length}</b> questions for you</> : 'No messages. Enjoy your tea.'}</p>
                  {!shown.length && <svg className={s.tea} viewBox="0 0 120 130"><path d="M34 52h52l-7 66H41z" fill="#fff" stroke="#9FB2C4" strokeWidth="3" /><path d="M37 68h46l-5 47H42z" fill="#C98243" /><path d="M24 122h72" stroke="#9FB2C4" strokeWidth="5" strokeLinecap="round" /><path d="M50 40c-8-10 8-14 0-26M68 40c-8-10 8-14 0-26" fill="none" stroke="#9FB2C4" strokeWidth="4" strokeLinecap="round" /></svg>}
                  <ul ref={list}>{shown.map(([n, t, who, text]) => <li key={text} className={n === scene ? s.fresh : undefined}><span>{who}<i>{t}</i></span>{text}</li>)}</ul>
                </>
              )}
              {calm && (
                <div className={s.calm}>
                  <p className={s.count}>Good morning. <b>1</b> thing for you.</p>
                  <ul>
                    <li>Plan<b>Ready</b></li><li>Stock<b>Correct</b></li><li>Machines<b>Running</b></li><li>Dispatch<b>4:00 pm</b></li>
                  </ul>
                  <div className={s.ask}><p>Lot 12 needs your approval.</p><button type="button" tabIndex={-1} onClick={() => setApproved(true)}>{approved ? 'Approved' : 'Approve'}</button></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className={s.scenes}>{children}</div>
    </div>
  );
}
