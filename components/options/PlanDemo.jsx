'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { START, END, machines, events, makePlan, clock } from './plan';
import s from './two.module.css';

const at = (t) => `${((t - START) / (END - START)) * 100}%`;

/** Visitors break the plan, then see it planned again. All times come from plan.js. */
export default function PlanDemo() {
  const [event, setEvent] = useState('stop');
  const [smart, setSmart] = useState(false);
  const used = useRef(false);
  const box = useRef(null);
  const plan = useMemo(() => makePlan(event, smart), [event, smart]);
  const late = plan.orders.filter((o) => o.late).length;
  const all = plan.orders.length;
  const e = events[event];

  // Shows the answer once by itself, for visitors who only watch.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let timer;
    const io = new IntersectionObserver(([x]) => { clearTimeout(timer); if (x.isIntersecting && !used.current) timer = setTimeout(() => { if (!used.current) { used.current = true; setSmart(true); } }, 4200); }, { threshold: 0.5 });
    io.observe(box.current);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);

  const choose = (name) => { used.current = true; setEvent(name); setSmart(name === 'none'); };
  const flip = (on) => { used.current = true; setSmart(on); };

  return (
    <div className={s.window} ref={box}>
      <div className={s.top}>
        <p><strong>Try it.</strong> What goes wrong today?</p>
        <div className={s.events}>{Object.entries(events).map(([k, v]) => <button key={k} type="button" aria-pressed={k === event} onClick={() => choose(k)}>{v.label}</button>)}</div>
      </div>

      <div className={s.status}>
        <p role="status" className={late ? s.bad : s.good}><b>{all - late}</b> of {all} orders on time</p>
        <div className={s.flip} role="group" aria-label="Who makes the plan">
          <button type="button" aria-pressed={!smart} onClick={() => flip(false)} disabled={event === 'none'}>Plan by hand</button>
          <button type="button" aria-pressed={smart} onClick={() => flip(true)}>Plan again with our system</button>
        </div>
      </div>

      <div className={s.chart} role="img" aria-label={plan.orders.map((o) => `${o.name}: ready ${clock(o.ready)}, ${o.late ? 'late' : 'on time'}`).join('. ')}>
        <div className={s.hours}>{[8, 10, 12, 14, 16, 18, 20].map((h) => <span key={h} style={{ left: at(h) }}>{clock(h).replace(':00', '')}</span>)}</div>
        <div className={s.names}>{machines.map((m) => <span key={m}>{m}</span>)}</div>
        <div className={s.lanes}>
          {e.machine !== undefined && <i className={s.stopped} style={{ left: at(e.at), width: `calc(${at(e.until)} - ${at(e.at)})`, top: 0 }}><span>Stopped</span></i>}
          {plan.bars.map((b) => {
            const lateOne = plan.orders.find((o) => o.id === b.id).late;
            return <b key={b.key} className={lateOne ? s.lateBar : undefined} style={{ left: at(b.from), width: `calc((100% / ${END - START}) * ${b.long} - 4px)`, '--row': b.machine, background: b.color }}><span>{b.name}</span></b>;
          })}
        </div>
      </div>

      <ul className={s.orders}>
        {plan.orders.map((o) => (
          <li key={o.id} className={o.late ? s.late : undefined}>
            <i style={{ background: o.color }} /><strong>{o.name}</strong>
            <span>Promised {clock(o.due)}</span><span>Ready {clock(o.ready)}</span><em>{o.late ? 'Late' : 'On time'}</em>
          </li>
        ))}
      </ul>
      <p className={s.note}>This is an example of a box factory. Your browser calculates the plan now.</p>
    </div>
  );
}
