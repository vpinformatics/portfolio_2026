'use client';

import { useEffect, useRef, useState } from 'react';
import s from './one.module.css';

const places = ['Planning', 'Material cutting', 'Machines', 'Quality', 'Stock', 'Dispatch'];
const waiting = ['Plan is in Excel', 'Cut by guess', 'Waiting for the plan', 'Waiting for approval', 'Counted by hand', 'Truck is waiting'];
const working = ['Plan is ready', 'Best cut found', 'Running', 'Checked', 'Always correct', 'Loading'];

/** The factory stays on the screen. The camera goes to the next place when the next text comes. */
export default function FactoryTour({ children }) {
  const root = useRef(null); const canvas = useRef(null); const pins = useRef([]); const model = useRef(null); const touched = useRef(false);
  const [stage, setStage] = useState(0);
  const [system, setSystem] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let off = false; let clean = () => {}; let timer;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    (async () => {
      let f;
      try {
        const { createFactory } = await import('./factory');
        if (off) return;
        f = createFactory(canvas.current, { still: calm, onLabels: (all) => all.forEach(([x, y], i) => { const el = pins.current[i]; if (el) el.style.transform = `translate(${x}px,${y}px)`; }) });
      } catch { return; } // No 3D on this device: the picture stays.
      model.current = f;
      const size = () => { const b = canvas.current.parentElement.getBoundingClientRect(); f.resize(b.width, b.height); };
      size();
      f.setStage(0, shiftFor(0));
      f.setSystem(calm);
      setSystem(calm);
      if (!calm) { f.start(); timer = setTimeout(() => { if (!touched.current) setSystem(true); }, 3200); }
      setReady(true);
      const ro = new ResizeObserver(size); ro.observe(canvas.current.parentElement);
      const io = new IntersectionObserver(([e]) => f.setSeen(e.isIntersecting)); io.observe(root.current);
      clean = () => { ro.disconnect(); io.disconnect(); f.dispose(); model.current = null; };
    })();
    const scroll = () => {
      const panels = root.current.querySelectorAll('[data-stop]');
      let best = 0; let near = Infinity;
      panels.forEach((p, i) => { const b = p.getBoundingClientRect(); const d = Math.abs(b.top + b.height / 2 - window.innerHeight / 2); if (d < near) { near = d; best = i; } });
      setStage(best);
      if (best > 0 && !touched.current) { touched.current = true; setSystem(true); }
    };
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    return () => { off = true; clearTimeout(timer); window.removeEventListener('scroll', scroll); clean(); };
  }, []);

  useEffect(() => { model.current?.setStage(stage, shiftFor(stage)); }, [stage, ready]);
  useEffect(() => { model.current?.setSystem(system); }, [system, ready]);

  const choose = (on) => { touched.current = true; setSystem(on); };
  const far = stage === 0 || stage === 7;

  return (
    <div className={s.tour} ref={root} id="top">
      <div className={s.stage}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/home/factory.webp" alt="Model of a factory with planning, stock, cutting, machines, quality, and dispatch, all connected by one system" className={ready ? s.gone : ''} width="1600" height="1000" fetchPriority="high" />
        <canvas ref={canvas} aria-hidden="true" className={ready ? '' : s.gone} />
        <div className={`${s.pins} ${far && ready ? '' : s.gone}`} aria-hidden={!far}>
          {places.map((t, i) => (
            <span key={t} ref={(el) => { pins.current[i] = el; }}>
              <a href={`#stop-${i + 1}`} tabIndex={far ? undefined : -1} className={system ? s.ok : ''}><b>{t}</b>{(system ? working : waiting)[i]}</a>
            </span>
          ))}
        </div>
        <div className={`${s.switch} ${stage === 0 ? '' : s.gone}`} role="group" aria-label="Compare the factory">
          <button type="button" aria-pressed={!system} onClick={() => choose(false)}>Today</button>
          <button type="button" aria-pressed={system} onClick={() => choose(true)}>With our system</button>
        </div>
      </div>
      <div className={s.panels}>{children}</div>
    </div>
  );
}

// Moves the model away from the text: to the right on a wide screen, up on a phone.
function shiftFor(stage) {
  const wide = window.innerWidth > 900;
  if (stage === 0) return wide ? [0.2, 0.13] : [0, 0.2];
  if (stage === 7) return wide ? [0.2, 0.07] : [0, 0.2];
  return wide ? [0.17, 0] : [0, -0.2];
}
