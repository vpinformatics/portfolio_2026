'use client';

import { useState } from 'react';
import s from './root.module.css';

const signs = [
  'Our planning is still in Excel',
  'Only some people know how the work is done',
  'Our ERP cannot do everything, so we use other methods',
  'We cannot see production clearly',
  'Follow-up by hand makes our work slow',
  'We want improvement that we can measure',
];
const not = [
  'You want the cheapest vendor',
  'You need only a marketing website',
  'Your present software already solves the problem',
  'Your way of working changes every week',
  'Your work has no delays',
];

export default function FitCheck() {
  const [ticked, setTicked] = useState([]);
  const toggle = (x) => setTicked((t) => (t.includes(x) ? t.filter((y) => y !== x) : [...t, x]));

  return (
    <div className={s.fit}>
      <fieldset>
        <legend>We are right for you if</legend>
        <p>Tick what is true for you.</p>
        {signs.map((x) => (
          <label key={x}><input type="checkbox" checked={ticked.includes(x)} onChange={() => toggle(x)} /><span>{x}</span></label>
        ))}
        <div className={s.meter} aria-hidden="true">{signs.map((x, i) => <i key={x} className={i < ticked.length ? s.full : undefined} />)}</div>
        <div className={s.fitResult}>
          <p role="status">{ticked.length ? `You ticked ${ticked.length} of ${signs.length}. This is the kind of work we do.` : 'You have not ticked anything yet.'}</p>
          <a href="#contact" className={s.button}>Get an ERP gap check</a>
        </div>
      </fieldset>
      <div className={s.not}>
        <h3>We are probably not right for you if</h3>
        <ul>{not.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
    </div>
  );
}
