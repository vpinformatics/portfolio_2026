// Line drawings behind the sections of option 4. They only decorate, so screen readers skip them.
// `currentColor` draws the lines and --bk fills the shapes; both come from four.module.css.
const Art = ({ box = '0 0 460 440', className, children }) => (
  <svg viewBox={box} className={className} fill="var(--bk)" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{children}</svg>
);
const soft = { fill: 'currentColor', fillOpacity: 0.22 };
const none = { fill: 'none' };

function gear(cx, cy, r, teeth) {
  const step = (Math.PI * 2) / teeth;
  const at = (a, d) => `${(cx + Math.cos(a) * d).toFixed(1)} ${(cy + Math.sin(a) * d).toFixed(1)}`;
  let d = '';
  for (let i = 0; i < teeth; i++) { const a = i * step; d += `${i ? 'L' : 'M'}${at(a, r)}L${at(a + step * 0.12, r * 1.17)}L${at(a + step * 0.38, r * 1.17)}L${at(a + step * 0.5, r)}`; }
  return `${d}Z`;
}
const Gear = ({ x, y, r, teeth, ...p }) => <><path d={gear(x, y, r, teeth)} {...p} /><circle cx={x} cy={y} r={r * 0.62} {...none} /><circle cx={x} cy={y} r={r * 0.22} /></>;

const Belt = ({ from, to }) => {
  const rolls = []; for (let x = from + 16; x < to - 4; x += 40) rolls.push(x);
  return <><path d={`M${from + 40} 366v64M${to - 40} 366v64`} /><rect x={from} y="340" width={to - from} height="26" rx="13" />{rolls.map((x) => <circle key={x} cx={x} cy="353" r="5" />)}</>;
};
const Box = ({ x, w, h, on }) => <><rect x={x} y={340 - h} width={w} height={h} rx="3" {...(on ? soft : {})} /><path d={`M${x + w * 0.38} ${340 - h}v${h * 0.34}h${w * 0.24}v-${h * 0.34}`} {...none} /></>;
const Bubble = ({ x, y, w, h, right, lines = 2, on }) => (
  <><path d={right ? `M${x + 20} ${y}h${w - 40}a20 20 0 0 1 20 20v${h - 6}l-24-14h-${w - 44}a20 20 0 0 1-20-20v-${h - 40}a20 20 0 0 1 20-20z` : `M${x + 20} ${y}h${w - 40}a20 20 0 0 1 20 20v${h - 40}a20 20 0 0 1-20 20h-${w - 44}l-24 14v-${h - 6}a20 20 0 0 1 20-20z`} {...(on ? soft : {})} />{Array.from({ length: lines }, (_, i) => <path key={i} d={`M${x + 28} ${y + 34 + i * 24}h${i === lines - 1 ? w * 0.4 : w - 64}`} />)}</>
);
const Browser = ({ x, y, w, h }) => <><rect x={x} y={y} width={w} height={h} rx="14" /><path d={`M${x} ${y + 38}h${w}`} />{[0, 1, 2].map((i) => <circle key={i} cx={x + 22 + i * 18} cy={y + 19} r="4" />)}</>;
const Clock = ({ x, y, r, hands }) => <><circle cx={x} cy={y} r={r} /><circle cx={x} cy={y} r={r * 0.82} {...none} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${x} ${y - r * 0.72}v${r * 0.12}`} transform={`rotate(${i * 90} ${x} ${y})`} />)}<path d={`M${x} ${y - r * 0.5}V${y}l${hands || r * 0.36} ${r * 0.2}`} strokeWidth="5" {...none} /></>;
const Piece = ({ x, y, on, s = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0h44c-12-30 44-30 32 0h44v44c30-12 30 44 0 32v44H76c12-30-44-30-32 0H0V76c30 12 30-44 0-32z" {...(on ? soft : {})} />;

// Two drawings for each slide: left and right of the screen.
const sides = {
  belt: [
    <><path d="M250 40v96M400 40v96M225 40h200" /><rect x="235" y="96" width="180" height="104" rx="10" /><rect x="258" y="118" width="62" height="40" rx="4" {...soft} /><path d="M344 124h46M344 142h30" /><path d="M300 200h50l-12 44h-26z" /><Belt from={-20} to={480} /><Box x={284} w={84} h={64} on /><Box x={158} w={76} h={72} /><Box x={30} w={88} h={92} /></>,
    <><Belt from={-20} to={196} /><Box x={62} w={84} h={72} on /><path d="M40 60v170M160 60v170M280 60v170M30 230h260M30 144h260M30 60h260" /><rect x="58" y="96" width="46" height="48" rx="3" /><rect x="110" y="106" width="38" height="38" rx="3" {...soft} /><rect x="178" y="92" width="80" height="52" rx="3" /><rect x="56" y="178" width="84" height="52" rx="3" /><rect x="180" y="184" width="40" height="46" rx="3" {...soft} /><path d="M200 392h260" /><rect x="214" y="262" width="140" height="108" rx="6" /><path d="M354 292h42l34 38v40h-76z" /><circle cx="256" cy="372" r="20" /><circle cx="394" cy="372" r="20" /></>,
  ],
  chat: [
    <><Bubble x={196} y={40} w={234} h={92} lines={2} /><Bubble x={90} y={176} w={250} h={70} right lines={1} on /><Bubble x={210} y={290} w={210} h={92} lines={2} /></>,
    <><rect x="60" y="50" width="180" height="350" rx="28" /><path d="M126 74h48M60 98h180M60 352h180" /><circle cx="150" cy="376" r="9" /><rect x="80" y="122" width="100" height="42" rx="12" /><rect x="116" y="180" width="104" height="42" rx="12" {...soft} /><rect x="80" y="238" width="118" height="42" rx="12" /><rect x="136" y="296" width="84" height="36" rx="12" {...soft} /><Bubble x={280} y={110} w={150} h={70} lines={1} /><path d="M310 250l14 14 28-32M338 260l6 4 28-32" {...none} strokeWidth="5" /></>,
  ],
  web: [
    <><Browser x={110} y={50} w={320} h={210} /><rect x="134" y="112" width="130" height="80" rx="6" {...soft} /><path d="M290 122h112M290 146h112M290 170h60M134 222h268" /><Browser x={210} y={296} w={210} h={120} /><path d="M234 358h100M234 384h160" /></>,
    <><circle cx="150" cy="150" r="104" /><ellipse cx="150" cy="150" rx="46" ry="104" {...none} /><path d="M46 150h208M62 98h176M62 202h176M150 46v208" /><path d="M214 216l84 34-36 14-14 36z" {...soft} /><path d="M50 410v-60h44v60M114 410v-96h44v96M178 410v-74h44v74M242 410V290h44v120M36 410h270" /></>,
  ],
  alarm: [
    <><circle cx="300" cy="230" r="118" /><path d="M206 134a50 50 0 0 1 62-46zM394 134a50 50 0 0 0-62-46z" {...soft} /><path d="M222 322l-30 40M378 322l30 40M300 112V84M280 84h40" /><Clock x={300} y={230} r={112} /><path d="M140 150c-22 30-26 70-14 106M104 126c-34 48-40 106-20 158" {...none} /></>,
    <><rect x="50" y="60" width="190" height="170" rx="14" /><path d="M50 108h190M98 44v32M192 44v32" />{[0, 1, 2, 3].map((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={72 + i * 38} y={128 + j * 44} width="26" height="28" rx="4" {...(i === 2 && j === 0 ? soft : {})} />))}<path d="M88 290h84l-14 120h-56z" /><path d="M94 338h72l-8 72h-56z" {...soft} /><path d="M250 390a60 60 0 0 1 120 0M230 390h160M310 306v-22M250 330l-16-16M370 330l16-16" /></>,
  ],
  people: [
    <><Gear x={310} y={150} r={92} teeth={12} /><Gear x={190} y={318} r={70} teeth={10} {...soft} /><Gear x={376} y={330} r={52} teeth={8} /></>,
    <><rect x="46" y="70" width="210" height="300" rx="16" /><rect x="106" y="50" width="90" height="40" rx="10" {...soft} />{[0, 1, 2, 3].map((i) => <g key={i}><path d={`M74 ${142 + i * 58}l9 9 17-20`} {...none} strokeWidth="5" /><path d={`M122 ${142 + i * 58}h${i % 2 ? 80 : 104}`} /></g>)}<circle cx="356" cy="190" r="36" /><path d="M292 310c0-84 128-84 128 0z" {...soft} /></>,
  ],
  pieces: [
    <><Piece x={280} y={60} s={1.15} /><Piece x={280} y={198} s={1.15} on /><Piece x={120} y={260} s={1.15} /></>,
    <><Piece x={40} y={50} s={1.15} on /><Piece x={40} y={188} s={1.15} /><Piece x={210} y={236} s={1.15} /></>,
  ],
};

export function Sides({ name, styles: f }) {
  return <><Art className={f.sideL}>{sides[name][0]}</Art><Art className={f.sideR}>{sides[name][1]}</Art></>;
}

export const resultArt = [
  <Art key="t" box="0 0 200 120"><Clock x={62} y={60} r={54} /><path d="M62 60V8a52 52 0 0 1 52 52z" {...soft} stroke="none" /><path d="M136 40h56M136 62h40M136 84h50" /></Art>,
  <Art key="s" box="0 0 200 120"><path d="M8 6v110M192 6v110M8 58h184M8 112h184" /><rect x="22" y="24" width="38" height="34" rx="3" /><rect x="66" y="16" width="46" height="42" rx="3" {...soft} /><rect x="120" y="26" width="54" height="32" rx="3" /><rect x="22" y="72" width="56" height="40" rx="3" {...soft} /><rect x="86" y="78" width="36" height="34" rx="3" /><rect x="130" y="70" width="48" height="42" rx="3" /></Art>,
  <Art key="m" box="0 0 200 120"><rect x="6" y="6" width="188" height="108" rx="4" /><path d="M82 6v108M82 62h76M158 6v108M6 48h76M120 6v56" /><rect x="160" y="8" width="32" height="104" {...soft} stroke="none" /></Art>,
];

/** A factory in one long line, for the bottom of a panel. */
export function Skyline({ className }) {
  return (
    <Art box="0 0 1240 220" className={className}>
      <path d="M0 218h1240" /><path d="M40 218V118l70-44v44l70-44v44l70-44v144z" /><path d="M196 74V14h28v44" /><rect x="66" y="150" width="34" height="30" /><rect x="122" y="150" width="34" height="30" {...soft} /><rect x="178" y="150" width="34" height="30" />
      <rect x="280" y="130" width="190" height="88" /><path d="M306 160h40v24h-40zM366 160h40v24h-40zM426 160h20v58h-20" /><path d="M500 218v-96h80v96M500 122c0-26 80-26 80 0M516 122v96M564 122v96" />
      <rect x="620" y="86" width="150" height="132" /><path d="M620 112h150M644 136h24v20h-24zM684 136h24v20h-24zM724 136h24v20h-24zM644 172h24v20h-24zM724 172h24v20h-24z" /><path d="M684 218v-46h24v46" {...soft} />
      <rect x="810" y="150" width="104" height="52" rx="4" /><path d="M914 166h28l22 22v14h-50z" {...soft} /><circle cx="840" cy="204" r="13" /><circle cx="936" cy="204" r="13" />
      <path d="M1000 218v-88l60-36v36l60-36v36l60-36v124z" /><path d="M1140 94V30h26v46" /><rect x="1026" y="158" width="30" height="26" {...soft} /><rect x="1078" y="158" width="30" height="26" /><rect x="1130" y="158" width="30" height="26" />
    </Art>
  );
}

export const Gears = ({ className }) => <Art className={className}><Gear x={270} y={170} r={130} teeth={16} /><Gear x={96} y={336} r={74} teeth={10} {...soft} /></Art>;
export const Chats = ({ className }) => <Art box="80 30 360 370" className={className}>{sides.chat[0]}</Art>;
/** The floor of a factory, seen from above. */
export const Floor = ({ className }) => (
  <Art box="0 0 620 380" className={className}><path d="M4 4h612v372H4zM4 150h180M184 4v96M400 4v210M400 260v116M400 214h70M530 214h86" {...none} /><rect x="30" y="34" width="60" height="36" rx="4" /><rect x="106" y="34" width="50" height="36" rx="4" {...soft} />{[0, 1, 2, 3].map((i) => <rect key={i} x={220 + i * 42} y="34" width="26" height="92" rx="4" {...(i === 1 ? soft : {})} />)}<rect x="436" y="40" width="146" height="70" rx="6" /><path d="M456 60h50v30h-50zM520 60h42v30h-42z" /><path d="M40 260h320M40 292h320" /><path d="M60 260v32M100 260v32M140 260v32M180 260v32M220 260v32M260 260v32M300 260v32M340 260v32" /><rect x="440" y="260" width="60" height="80" rx="6" {...soft} /><rect x="520" y="260" width="60" height="80" rx="6" /></Art>
);
