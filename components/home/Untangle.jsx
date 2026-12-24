'use client';

import { useEffect, useRef } from 'react';
import s from './home.module.css';

const POINTS = 420;
const CHUNKS = 42; // drawn one after another, each with a paper-coloured edge, so the thread crosses over itself

const stops = [
  { name: 'Order', now: 'Entered once', ask: 'Where is this order?' },
  { name: 'Plan', now: 'Set by your rules', ask: 'Who has the latest sheet?' },
  { name: 'Stock', now: 'Reserved for the job', ask: 'Do we have the material?' },
  { name: 'Quality', now: 'Checked and recorded', ask: 'Did quality approve it?' },
  { name: 'Dispatch', now: 'On its way', ask: 'Has it left yet?' },
];

const clamp = (v) => Math.min(1, Math.max(0, v));
const smooth = (v) => { const t = clamp(v); return t * t * (3 - 2 * t); };

/** Sizes that depend on the stage. The thread starts at the page's left edge line, where the next sections pick it up. */
function measure(W, H) {
  const gutter = Math.max(Math.min(80, Math.max(20, W * 0.05)), (W - 1240) / 2) + 0.5;
  const narrow = W < 760;
  return {
    W, H, narrow, x0: gutter, y: H * (narrow ? 0.56 : 0.4),
    from: narrow ? W * 0.66 : gutter + (W - 2 * gutter) * 0.74,
    to: W - gutter - 22,
  };
}

/** The thread at pull p: 0 is the tangle, 1 is straight. The end being pulled straightens first. */
function thread(p, m) {
  const hx = m.from + (m.to - m.from) * p;
  const r = 30;
  const up = Math.max(0, m.H - m.y - r);
  const arc = (Math.PI / 2) * r;
  const along = hx - m.x0 - r;
  const total = up + arc + along;
  const cx = m.x0 + (m.from - m.x0) * 0.53;
  const A = Math.min((m.from - m.x0) * 0.4, 330);
  const B = m.H * (m.narrow ? 0.24 : 0.34);
  const pts = [];
  for (let i = 0; i <= POINTS; i++) {
    const t = i / POINTS;
    const d = t * total;
    let lx = m.x0;
    let ly = m.H - d;
    if (d > up + arc) { lx = m.x0 + r + (d - up - arc); ly = m.y; }
    else if (d > up) { const a = (d - up) / r; lx = m.x0 + r - Math.cos(a) * r; ly = m.y + r - Math.sin(a) * r; }
    const a = t * Math.PI * 2;
    const kx = cx + A * (0.74 * Math.sin(a * 3.1 + 0.4) + 0.3 * Math.sin(a * 7.3 + 1.2));
    const ky = m.y + B * (0.66 * Math.sin(a * 4.3 + 1.9) + 0.4 * Math.cos(a * 6.1));
    const inKnot = smooth((t - 0.1) / 0.14) * smooth((1 - t) / 0.14);
    const pull = smooth(p * 1.75 - (1 - t) * 0.75);
    const k = inKnot * (1 - pull);
    pts.push([lx + (kx - lx) * k, ly + (ky - ly) * k]);
  }
  const step = POINTS / CHUNKS;
  return Array.from({ length: CHUNKS }, (_, c) => 'M' + pts.slice(c * step, (c + 1) * step + 1).map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L'));
}

const firstSize = measure(1440, 380);
const firstPaths = thread(0, firstSize);

export default function Untangle({ children }) {
  const root = useRef(null);
  const stage = useRef(null);
  const svg = useRef(null);
  const range = useRef(null);

  useEffect(() => {
    const paths = [...svg.current.querySelectorAll('path')];
    let m = firstSize;
    let p = 0;
    let frame = 0;
    let touched = false;

    const draw = () => {
      thread(p, m).forEach((d, i) => { paths[i * 2].setAttribute('d', d); paths[i * 2 + 1].setAttribute('d', d); });
      root.current.style.setProperty('--p', p.toFixed(3));
    };
    const size = () => {
      const { width, height } = stage.current.getBoundingClientRect();
      m = measure(width, height);
      svg.current.setAttribute('viewBox', `0 0 ${width} ${height}`);
      range.current.style.left = `${m.from - 26}px`;
      range.current.style.width = `${m.to - m.from + 52}px`;
      root.current.style.setProperty('--x0', `${m.x0}px`);
      draw();
    };
    const onInput = () => {
      touched = true;
      cancelAnimationFrame(frame);
      p = range.current.value / 100;
      draw();
    };

    const watch = new ResizeObserver(size);
    watch.observe(stage.current);
    range.current.addEventListener('input', onInput);

    // Shown once, so everybody sees what the thread does. After that it belongs to the visitor.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      p = 1;
      range.current.value = 100;
      size();
    } else {
      let start;
      const play = (now) => {
        if (touched) return;
        start ??= now + 1100;
        const t = clamp((now - start) / 2800);
        p = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
        range.current.value = Math.round(p * 100);
        draw();
        if (t < 1) frame = requestAnimationFrame(play);
      };
      frame = requestAnimationFrame(play);
    }
    const input = range.current;
    return () => { cancelAnimationFrame(frame); watch.disconnect(); input.removeEventListener('input', onInput); };
  }, []);

  return (
    <section ref={root} id="top" className={s.hero}>
      {children}
      <div ref={stage} className={s.stage}>
        <svg ref={svg} viewBox={`0 0 ${firstSize.W} ${firstSize.H}`} aria-hidden="true" className={s.threadSvg}>
          {firstPaths.map((d, i) => (
            <g key={i}>
              <path d={d} className={s.threadEdge} />
              <path d={d} className={s.threadLine} />
            </g>
          ))}
        </svg>
        <ol className={s.stops}>
          {stops.map((x, i) => (
            <li key={x.name} style={{ '--i': i }}>
              <span className={s.ask}>{x.ask}</span>
              <span className={s.stop}><b>{x.name}</b><span>{x.now}</span></span>
            </li>
          ))}
        </ol>
        <label className={s.pull}>
          <span className={s.pullText}>Pull the thread</span>
          <input ref={range} type="range" min="0" max="100" defaultValue="0" className={s.range} />
        </label>
      </div>
    </section>
  );
}
