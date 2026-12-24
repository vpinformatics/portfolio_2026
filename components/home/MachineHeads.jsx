'use client';

import { useState } from 'react';
import s from './home.module.css';

const HEADS = 12;
const NEEDLES = 9;
const needleOf = (head) => (head * 5 + 3) % NEEDLES;

/** An example machine. Pressing a head breaks its thread, and pressing it again fixes it. */
export default function MachineHeads() {
  const [broken, setBroken] = useState(6);

  return (
    <div className={s.machine}>
      <div className={s.beam}>
        {Array.from({ length: HEADS }, (_, head) => {
          const bad = broken === head;
          return (
            <button key={head} type="button" onClick={() => setBroken(bad ? null : head)} aria-pressed={bad} className={`${s.head} ${bad ? s.headBad : ''}`} aria-label={`Thread break on head ${head + 1}`}>
              <i className={s.lamp} />
              <span className={s.headNo}>{head + 1}</span>
              <span className={s.needles} aria-hidden="true">
                {Array.from({ length: NEEDLES }, (_, n) => <i key={n} className={n === needleOf(head) ? s.needleOn : ''} />)}
              </span>
              <span className={s.cloth} aria-hidden="true" />
            </button>
          );
        })}
      </div>
      <div className={s.readout} role="status">
        {broken === null ? (
          <><strong>All 12 heads are running</strong><span>Machine efficiency is being recorded</span></>
        ) : (
          <><strong>Head {broken + 1}, needle {needleOf(broken) + 1}: thread broken</strong><span>Machine stopped. Supervisor gets an alert</span></>
        )}
      </div>
      <p className={s.tryIt}>This is only an example. Press any number to break its thread. Press it again to fix it.</p>
    </div>
  );
}
