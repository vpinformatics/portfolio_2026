// Drawings for the home page. The example screens keep the same colours in light and dark mode.
const K = '#0C0C0E';
const R = '#D71920';
const G = '#DCDCDA';
const M = '#F1F1EF';
const S = '#55555A';

function T({ x, y, size = 19, fill = K, w = 500, a, children }) {
  return <text x={x} y={y} fontSize={size} fill={fill} fontWeight={w} textAnchor={a}>{children}</text>;
}

function Screen({ label, title, note, children }) {
  return (
    <svg viewBox="0 0 620 440" role="img" aria-label={label}>
      <rect width="620" height="440" rx="6" fill="#fff" />
      <path d="M0 6a6 6 0 0 1 6-6h608a6 6 0 0 1 6 6v52H0z" fill={G} />
      <T x="22" y="37" size="21" w="600">{title}</T>
      {note}
      {children}
    </svg>
  );
}

const bars = [
  [0, 150, 145, K, 'Job 1'], [0, 301, 160, R, 'Job 2'],
  [1, 226, 130, K, 'Job 1'], [1, 420, 150, R, 'Job 2'],
  [2, 150, 150, S, 'Job 3'], [2, 362, 120, K, 'Job 1'],
  [3, 488, 110, K, 'Job 1'],
];

export function PlanScreen() {
  return (
    <Screen label="Example screen: today's production plan for four machines, with stock, quality, and dispatch status" title="Today’s production" note={<><circle cx="540" cy="30" r="6" fill={R} /><T x="554" y="37" w="600">Live</T></>}>
      {['9 am', '11 am', '1 pm', '3 pm', '5 pm'].map((t, i) => <g key={t}><T x={i === 4 ? 598 : 150 + i * 108} y="90" size="17" fill={S} a={i === 4 ? 'end' : undefined}>{t}</T><path d={`M${150 + i * 108} 102v208`} stroke={G} strokeWidth="1.5" /></g>)}
      {['Printing', 'Cutting', 'Pasting', 'Packing'].map((t, i) => <g key={t}><T x="22" y={135 + i * 52} w="600">{t}</T><path d={`M22 ${154 + i * 52}H598`} stroke={G} strokeWidth="1.5" /></g>)}
      {bars.map(([row, x, w, c, t]) => <g key={`${row}${t}`}><rect x={x} y={109 + row * 52} width={w} height="38" rx="3" fill={c} /><T x={x + 13} y={135 + row * 52} fill="#fff" w="600">{t}</T></g>)}
      {[['Stock', 'Ready'], ['Quality', 'Checked'], ['Dispatch', '4:00 pm']].map(([a, b], i) => <g key={a}><rect x={22 + i * 196} y="334" width="184" height="84" rx="3" fill={M} /><T x={38 + i * 196} y="364" size="17" fill={S}>{a}</T><T x={38 + i * 196} y="398" size="25" w="700">{b}</T></g>)}
    </Screen>
  );
}

export function ChatScreen() {
  return (
    <Screen label="Example screen: one WhatsApp inbox where every chat is given to a team" title="One WhatsApp inbox">
      <rect y="58" width="212" height="382" fill={M} />
      {[['New enquiry', 'Sales team'], ['Order status', 'Support team'], ['Repeat order', 'Sales team']].map(([a, b], i) => (
        <g key={a}>
          {i === 0 && <rect y="58" width="212" height="92" fill={K} />}
          <circle cx="38" cy={104 + i * 92} r="17" fill={i === 0 ? R : G} />
          <T x="68" y={99 + i * 92} w="600" fill={i === 0 ? '#fff' : K}>{a}</T>
          <T x="68" y={124 + i * 92} size="17" fill={i === 0 ? '#CFCFD2' : S}>{b}</T>
          {i > 0 && <path d={`M0 ${150 + i * 92}H212`} stroke={G} strokeWidth="1.5" />}
        </g>
      ))}
      <rect x="236" y="84" width="262" height="50" rx="8" fill={M} /><T x="254" y="116">Do you have this in blue?</T>
      <rect x="318" y="152" width="280" height="50" rx="8" fill={R} /><T x="336" y="184" fill="#fff">Yes. Here is the catalogue.</T>
      <rect x="318" y="212" width="280" height="96" rx="8" fill={M} />
      {[0, 1, 2].map((i) => <rect key={i} x={330 + i * 88} y="224" width="80" height="72" rx="3" fill={i === 1 ? K : G} />)}
      <path d="M236 334H598" stroke={G} strokeWidth="1.5" />
      <T x="236" y="372" size="17" fill={S}>Next follow-up</T><T x="236" y="402" size="23" w="700">Friday, 11:00 am</T>
      <rect x="478" y="358" width="120" height="48" rx="3" fill={K} /><T x="538" y="389" fill="#fff" w="600" a="middle">Reminder</T>
    </Screen>
  );
}

export function SiteScreen() {
  return (
    <Screen label="Example screen: a business website with CRM, work planner, and accounting tools" title="www.yourcompany.in">
      <T x="22" y="96" size="21" w="700">Your Company</T>
      {[330, 420, 510].map((x) => <rect key={x} x={x} y="84" width="68" height="9" rx="2" fill={G} />)}
      <rect y="116" width="620" height="176" fill={K} />
      <T x="30" y="170" size="31" fill="#fff" w="700">Good products,</T><T x="30" y="207" size="31" fill="#fff" w="700">delivered on time</T>
      <rect x="30" y="230" width="136" height="42" rx="3" fill={R} /><T x="98" y="257" fill="#fff" w="600" a="middle">Contact us</T>
      <path d="M370 262V190l52 28v-28l52 28v-28l52 28v-66h30v110z" fill="#3A3A40" /><rect x="392" y="234" width="24" height="28" fill={R} /><rect x="444" y="234" width="24" height="28" fill="#74747A" />
      {[['CRM', 'New lead'], ['Work planner', 'Meeting, 3 pm'], ['Accounting', 'Invoice ready']].map(([a, b], i) => <g key={a}><rect x={22 + i * 196} y="314" width="184" height="104" rx="3" fill={M} /><rect x={22 + i * 196} y="314" width="184" height="6" fill={i === 0 ? R : K} /><T x={38 + i * 196} y="356" size="22" w="700">{a}</T><T x={38 + i * 196} y="390" fill={S}>{b}</T></g>)}
    </Screen>
  );
}

export function RulesScreen() {
  const rows = [118, 206, 294];
  return (
    <Screen label="Example screen: knowledge from the planner, supervisor, and store manager becomes rules in one system" title="Knowledge becomes rules">
      {rows.map((y) => <path key={y} d={`M180 ${y}H214V206H410M410 206H424V${y}H440`} fill="none" stroke={S} strokeWidth="3" />)}
      {['Planner', 'Supervisor', 'Store manager'].map((t, i) => <g key={t}><circle cx="46" cy={rows[i] - 11} r="10" fill={S} /><path d={`M26 ${rows[i] + 22}c0-26 40-26 40 0z`} fill={S} /><T x="78" y={rows[i] + 7} size="18" w="600">{t.split(' ')[0]}</T></g>)}
      <rect x="240" y="124" width="160" height="164" rx="4" fill={R} />
      <T x="320" y="196" size="25" fill="#fff" w="700" a="middle">System</T><T x="320" y="228" size="25" fill="#fff" w="700" a="middle">rules</T>
      {['Plan is ready', 'Approved', 'Goods go out'].map((t, i) => <g key={t}><rect x="440" y={rows[i] - 28} width="158" height="56" rx="3" fill={K} /><T x="519" y={rows[i] + 7} fill="#fff" w="600" a="middle">{t}</T></g>)}
      <rect x="22" y="352" width="576" height="66" rx="3" fill={M} /><T x="42" y="392" fill={S}>Rule</T><T x="100" y="393" size="22" w="700">If stock is low, ask for approval</T>
    </Screen>
  );
}

const tiles = ['Accounts', 'Planning*', 'Sales', 'Purchase', 'Approvals*', 'Billing', 'Items', 'Live status*', 'Reports', 'Payments', 'Tax', 'Dispatch*'];

export function GapScreen() {
  return (
    <Screen label="Example screen: an ERP with four missing parts, planning, approvals, live status, and dispatch, filled by our system" title="Your ERP, with the gaps closed">
      {tiles.map((t, i) => {
        const ours = t.endsWith('*');
        const x = 22 + (i % 4) * 146;
        const y = 78 + Math.floor(i / 4) * 116;
        return <g key={t}><rect x={x} y={y} width="138" height="108" rx="3" fill={ours ? R : M} /><T x={x + 14} y={y + 32} size="16" fill={ours ? '#fff' : S}>{ours ? 'Our system' : 'ERP'}</T><T x={x + 14} y={y + 88} size="21" w="700" fill={ours ? '#fff' : K}>{t.replace('*', '')}</T></g>;
      })}
    </Screen>
  );
}

// Line icons: `currentColor` lines with one red part.
function Icon({ box = '0 0 48 48', children }) {
  return <svg viewBox={box} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
}
const red = { fill: 'var(--red)', stroke: 'none' };

export const workIcons = {
  'Production planning': <Icon><path d="M5 9h38v32H5zM5 18h38M15 5v8M33 5v8" /><path d="M11 24h16v5H11zM20 32h17v5H20z" {...red} /></Icon>,
  'Material saving': <Icon><path d="M6 6h36v36H6zM6 24h22M28 6v36" /><path d="M31 9h8v12h-8z" {...red} /></Icon>,
  'Production forecast': <Icon><path d="M6 5v37h37M12 32l9-9 7 6 12-15" /><circle cx="40" cy="14" r="5" {...red} /></Icon>,
  'Quality control': <Icon><path d="M8 5h24l8 8v30H8zM14 34h20M14 40h12" /><path d="M14 19l7 7 13-13-3-3-10 10-4-4z" {...red} /></Icon>,
  Stock: <Icon><path d="M4 26h18v17H4zM26 26h18v17H26z" /><path d="M15 5h18v17H15z" {...red} /></Icon>,
  Dispatch: <Icon><path d="M31 17h8l6 9v10H31zM3 36h28" /><path d="M3 11h26v22H3z" {...red} /><circle cx="13" cy="38" r="4" fill="var(--mark,#fff)" /><circle cx="36" cy="38" r="4" fill="var(--mark,#fff)" /></Icon>,
};

const Art = ({ children }) => <Icon box="0 0 160 110">{children}</Icon>;
const redLine = { stroke: 'var(--red)', strokeWidth: 4 };

// Three drawings for each project, one for each part of the system.
export const projectArt = {
  'printing-packaging': [
    <Art key="a"><path d="M50 12h44l18 18v68H50zM94 12v18h18M62 44h38M62 58h38M62 72h20" /><path d="M88 78l7 7 13-14" {...redLine} /></Art>,
    <Art key="b"><circle cx="80" cy="33" r="21" /><circle cx="80" cy="79" r="21" /><circle cx="80" cy="33" r="5" /><circle cx="80" cy="79" r="5" /><path d="M14 53h132v6H14z" {...red} /></Art>,
    <Art key="c"><path d="M100 42h26l18 24v20H100zM14 86h86M126 42v24h18" /><path d="M14 24h80v54H14z" {...red} /><circle cx="42" cy="90" r="9" fill="#0C0C0E" /><circle cx="120" cy="90" r="9" fill="#0C0C0E" /></Art>,
  ],
  'pcb-electronics': [
    <Art key="a"><path d="M24 14h112v82H24zM24 32h112M36 48h42v34H36zM92 50h32M92 62h22" /><path d="M92 72h32v12H92z" {...red} /></Art>,
    <Art key="b"><path d="M20 14h120v82H20zM60 14v82M100 14v82M28 26h24v16H28zM28 50h24v16H28zM108 26h24v16h-24z" /><path d="M68 26h24v16H68z" {...red} /></Art>,
    <Art key="c"><path d="M52 27h56v56H52zM64 27V10M80 27V10M96 27V10M64 83v17M80 83v17M96 83v17M52 40H28M52 55H28M52 70H28M108 40h24M108 55h24M108 70h24" /><path d="M67 55l9 9 18-19" {...redLine} /></Art>,
  ],
  'textile-embroidery': [
    <Art key="a"><path d="M22 20h30M22 90h30M27 20v70M47 20v70M108 20h30M108 90h30M113 20v70M133 20v70M65 20h30M65 90h30M27 34h20M27 48h20M27 62h20M27 76h20M113 34h20M113 48h20M113 62h20M113 76h20" /><path d="M69 23h22v64H69z" {...red} /></Art>,
    <Art key="b"><path d="M48 10h64v90H48zM58 20h44v18H58zM58 50h10v10H58zM75 50h10v10H75zM58 74h10v10H58zM75 74h10v10H75z" /><path d="M92 50h11v35H92z" {...red} /></Art>,
    <Art key="c"><path d="M18 14h124v82H18zM18 50h48M66 14v82M66 62h52M118 14v82M92 14v48" /><path d="M122 18h16v74h-16z" {...red} /></Art>,
  ],
  'iot-embroidery': [
    <Art key="a"><path d="M76 8h12v50l-6 36-6-36zM82 20v12" /><path d="M20 30c22-18 36 12 50-4M94 30c10 12 24 6 30 20" {...redLine} /></Art>,
    <Art key="b"><path d="M12 14h136v16H12zM20 30h22v34H20zM56 30h22v34H56zM118 30h22v34h-22zM31 64v28M67 64v28M129 64v28M12 98h136" /><path d="M87 30h22v34H87zM96 64h4v28h-4z" {...red} /></Art>,
    <Art key="c"><path d="M26 84a54 54 0 0 1 108 0M42 84a38 38 0 0 1 76 0M22 96h116" /><path d="M76 84L104 46l6 5-24 38z" {...red} /></Art>,
  ],
  giftism: [
    <Art key="a"><path d="M36 48h88v50H36zM28 30h104v18H28z" /><path d="M73 30h14v68H73z" {...red} /><path d="M80 30C58 30 52 10 64 8s16 14 16 22c0-8 4-24 16-22s6 22-16 22" /></Art>,
    <Art key="b"><path d="M42 10h76v90H42zM54 28h10v10H54zM54 48h10v10H54zM74 33h32M74 53h32" /><path d="M54 74h52v14H54z" {...red} /></Art>,
    <Art key="c"><path d="M20 14h120v82H20zM50 14v82M60 28h68M60 44h68M60 60h68M60 76h40M28 28h14M28 56h14M28 70h14" /><path d="M26 38h18v9H26z" {...red} /></Art>,
  ],
};
