'use client';

import { useState } from 'react';
import s from './two.module.css';

const names = ['Enquiry', 'Material', 'Quality', 'Dispatch'];
const buttons = ['Make the order', 'Find a better cut', 'Approve the lot', 'Send the goods'];
const said = [
  ['A WhatsApp message comes', 'Nobody types it again. The message becomes an order.'],
  ['The software plans the sheet', 'One more box from the same sheet. Less paper goes to waste.'],
  ['The lot waits for approval', 'The truck cannot leave before quality says yes.'],
  ['The goods go out', 'The customer gets a message, and the invoice is ready.'],
];
// One sheet is 100 x 70. One box is 22 x 30.
const byHand = [0, 1, 2, 3].flatMap((x) => [0, 1].map((y) => [x * 22, y * 30, 22, 30]));
const bySystem = [0, 1, 2].flatMap((y) => [0, 1, 2].map((x) => [x * 30, y * 22, 30, 22]));

export default function OrderDemo() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const cut = done ? bySystem : byHand;
  const go = (n) => { setStep(n); setDone(false); };

  return (
    <div className={s.follow}>
      <ol className={s.path}>
        {names.map((n, i) => <li key={n}><button type="button" aria-current={i === step ? 'step' : undefined} className={i < step || (i === step && done) ? s.past : undefined} onClick={() => go(i)}>{n}</button></li>)}
      </ol>
      <div className={s.desk}>
        <div className={s.say}>
          <h3>{said[step][0]}</h3>
          <p aria-live="polite">{done ? said[step][1] : 'Press the button and see what happens.'}</p>
          {!done && <button type="button" className={s.button} onClick={() => setDone(true)}>{buttons[step]}</button>}
          {done && step < 3 && <button type="button" className={s.button} onClick={() => go(step + 1)}>Next: {names[step + 1]}</button>}
          {done && step === 3 && <a href="#contact" className={s.button}>I want this in my factory</a>}
        </div>

        <div className={`${s.view} ${done ? s.did : ''}`} key={step}>
          {step === 0 && (
            <div className={s.chat}>
              <p className={s.bubble}>Hello, I need <mark>5,000</mark> <mark>sweet boxes</mark>, size <mark>8 × 8 inch</mark>, before <mark>20 October</mark>.</p>
              <dl>{[['Item', 'Sweet boxes'], ['Quantity', '5,000'], ['Size', '8 × 8 inch'], ['Needed by', '20 October']].map(([a, b], i) => <div key={a} style={{ '--i': i }}><dt>{a}</dt><dd><span>{b}</span></dd></div>)}</dl>
            </div>
          )}
          {step === 1 && (
            <div className={s.cut}>
              <svg viewBox="-1 -1 102 72" role="img" aria-label={`${cut.length} boxes on one sheet`}>
                <rect width="100" height="70" rx="1" />
                {Array.from({ length: 9 }, (_, i) => cut[i] || [100, 70, 0, 0]).map(([x, y, w, h], i) => <rect key={i} className={s.piece} style={{ x: x + 0.6, y: y + 0.6, width: Math.max(0, w - 1.2), height: Math.max(0, h - 1.2) }} />)}
              </svg>
              <p><b>{cut.length}</b> boxes from one sheet</p>
              <p><b>{Math.ceil(5000 / cut.length)}</b> sheets for this order</p>
            </div>
          )}
          {step === 2 && (
            <div className={s.check}>
              <ul>{['Colour is correct', 'Size is correct', 'Pasting is strong'].map((x, i) => <li key={x} style={{ '--i': i }}>{x}</li>)}</ul>
              <p>{done ? 'Approved. Dispatch can load.' : 'Not approved. Dispatch is locked.'}</p>
            </div>
          )}
          {step === 3 && (
            <div className={s.send}>
              <svg viewBox="0 0 300 120" aria-hidden="true"><path d="M0 108H300" /><g><rect x="20" y="22" width="130" height="70" rx="5" /><path className={s.cab} d="M156 42h30l22 26v24h-52z" /><path className={s.glass} d="M166 50h16l14 18h-30z" /><circle cx="52" cy="95" r="13" /><circle cx="176" cy="95" r="13" /></g></svg>
              <p className={s.bubble}>Your 5,000 sweet boxes are on the way.</p>
              <p className={s.bill}>Invoice is ready</p>
            </div>
          )}
        </div>
      </div>
      <p className={s.note}>This is an example order.</p>
    </div>
  );
}
