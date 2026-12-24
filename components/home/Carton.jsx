'use client';

import { useState } from 'react';
import s from './home.module.css';

const panels = [
  ['Enquiry', 'What the customer asked for, written down once.'],
  ['Production', 'Job card, planning, and live status.'],
  ['Dispatch', 'Released when the job is ready, not when someone remembers.'],
  ['Invoice', 'Prepared from the same record. Nothing typed again.'],
];

/** Each panel holds the next one, so folding one crease carries the rest with it, as on a real carton. */
function Panel({ i }) {
  const [name, text] = panels[i];
  return (
    <div className={s.panel}>
      <div className={s.face}>
        <span className={s.flapTop} aria-hidden="true" />
        <strong>{name}</strong>
        <span>{text}</span>
        <span className={s.flapBottom} aria-hidden="true" />
      </div>
      {i < panels.length - 1 && <Panel i={i + 1} />}
    </div>
  );
}

export default function Carton() {
  const [folded, setFolded] = useState(false);
  return (
    <div className={s.cartonArea}>
      <div className={`${s.net} ${folded ? s.folded : ''}`}><Panel i={0} /></div>
      <button type="button" className={s.foldButton} aria-pressed={folded} onClick={() => setFolded(!folded)}>
        {folded ? 'Open it flat' : 'Fold the carton'}
      </button>
    </div>
  );
}
