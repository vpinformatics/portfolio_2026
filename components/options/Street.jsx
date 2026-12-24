'use client';

import { useState } from 'react';
import { projects } from './data';
import s from './three.module.css';

const row = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const signs = ['Printing', 'Electronics', 'Textile', 'Embroidery', 'Giftism'];

// One building for each project, each drawn from its own trade.
const buildings = [
  <g key="a">
    <path d="M10 320V120l56-44v44l56-44v44l56-44v44l56-44v244z" fill="#D9542F" /><path d="M10 120l56-44v44zM66 120l56-44v44zM122 120l56-44v44zM178 120l56-44v44z" fill="#F28A5F" />
    <g className="lit">{row(5, (i) => <rect key={i} x={26 + i * 42} y="182" width="28" height="30" rx="2" />)}</g>
    <path d="M28 320v-82h84v82z" fill="#7C2B17" />{row(5, (i) => <path key={i} d={`M28 ${250 + i * 14}h84`} stroke="#9A3A21" strokeWidth="4" />)}
    <g fill="#D9A766" stroke="#A87A3F" strokeWidth="2"><path d="M136 284h36v36h-36zM174 284h36v36h-36zM155 247h36v36h-36z" /></g>
  </g>,
  <g key="b">
    <path d="M14 320V66h212v254z" fill="#16606B" /><path d="M14 66h212v14H14z" fill="#2B8896" /><path d="M172 66V20h5v46zM158 28h34v5h-34zM162 40h26v5h-26z" fill="#BFD6DA" />
    <g className="lit">{row(20, (i) => <rect key={i} x={28 + (i % 5) * 38} y={132 + Math.floor(i / 5) * 32} width="32" height="26" rx="2" />)}</g>
    <path d="M92 320v-46h56v46z" fill="#0C3F47" /><path d="M119 274h2v46h-2z" fill="#2B8896" />
  </g>,
  <g key="c">
    <path d="M190 320l6-290h28l6 290z" fill="#8C3B2A" /><path d="M195 52h30l1 16h-32z" fill="#F6E3D0" />
    <path d="M8 320V140q52-60 104 0 52-60 84-14v194z" fill="#B5583F" /><path d="M8 140q52-60 104 0 52-60 84-14" fill="none" stroke="#F6E3D0" strokeWidth="9" />
    <g className="lit">{row(4, (i) => <path key={i} d={`M${24 + i * 42} 236v-34q14-20 28 0v34z`} />)}</g>
    {['#E7B93C', '#D8232A', '#2C9C8A'].map((c, i) => <g key={c}><rect x={20 + i * 36} y="262" width="30" height="58" rx="4" fill={c} /><ellipse cx={35 + i * 36} cy="262" rx="15" ry="6" fill="#fff" fillOpacity=".55" /></g>)}
    <path d="M136 320v-58h44v58z" fill="#5E2417" />
  </g>,
  <g key="d">
    <path d="M12 320V88h216v232z" fill="#E9E2F4" /><path d="M12 88h216v12H12zM12 206h216v8H12z" fill="#8A74BD" />
    <g className="lit"><rect x="26" y="146" width="188" height="52" rx="3" /><rect x="26" y="226" width="120" height="56" rx="3" /></g>
    {row(6, (i) => <g key={i}><path d={`M${40 + i * 30} 150h16v22l-8 14-8-14z`} fill={i === 4 ? '#D8232A' : '#5B4691'} /></g>)}
    <path d="M26 190h188v8H26z" fill="#5B4691" /><path d="M162 320v-86h48v86z" fill="#5B4691" />
    <circle cx="48" cy="262" r="13" fill="#D8232A" /><circle cx="86" cy="262" r="13" fill="#E7B93C" /><circle cx="124" cy="262" r="13" fill="#2C9C8A" />
  </g>,
  <g key="e">
    <path d="M12 320V84h216v236z" fill="#25307F" /><path d="M4 74h232v14H4z" fill="#3D4BB3" />
    <g className="lit"><rect x="26" y="206" width="120" height="100" rx="3" /></g>
    {row(6, (i) => <path key={i} d={`M${12 + i * 36} 164h36v26q-18 18-36 0z`} fill={i % 2 ? '#fff' : '#D8232A'} />)}
    <g><path d="M40 262h42v44H40z" fill="#D8232A" /><path d="M58 262h7v44h-7zM40 278h42v7H40z" fill="#F5D36B" /><path d="M90 242h40v64H90z" fill="#2C9C8A" /><path d="M107 242h7v64h-7zM90 268h40v7H90z" fill="#fff" /></g>
    <path d="M164 320V208h48v112z" fill="#131A4C" /><circle cx="172" cy="266" r="3" fill="#F5D36B" />
  </g>,
];

/** A street with five businesses. Choosing one turns its lights on. */
export default function Street() {
  const [now, setNow] = useState(0);
  const p = projects[now];
  return (
    <>
      <div className={s.street}>
        <div>
          {projects.map((x, i) => (
            <button key={x.id} type="button" aria-pressed={i === now} onClick={() => setNow(i)}>
              <svg viewBox="0 0 240 320" aria-hidden="true">{buildings[i]}</svg>
              <span>{signs[i]}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={s.shop}>
        <div className={s.wrap} aria-live="polite">
          <div><h3>{p.name}</h3><p>{p.line}</p></div>
          <ul>{p.parts.map((x) => <li key={x}>{x}</li>)}</ul>
          <div><p className={s.res}>{p.result}</p><a href={`/case-studies/${p.id}`} className={s.button}>See this project</a></div>
          {p.id === 'giftism' && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src="/clients/giftism-home.webp" alt="Giftism website, home page" width="1600" height="1000" />
          )}
        </div>
      </div>
      <nav className="sr-only" aria-label="All projects">{projects.map((x) => <a key={x.id} href={`/case-studies/${x.id}`}>{x.name}</a>)}</nav>
    </>
  );
}
