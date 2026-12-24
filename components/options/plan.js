// A small planner for the example on the Option 2 page. The results on the page are calculated, not typed in.
export const START = 8;
export const END = 22;
export const machines = ['Printing 1', 'Printing 2', 'Cutting', 'Pasting'];
const groups = { print: [0, 1], cut: [2], paste: [3] };

const base = [
  { id: 'A', name: 'Tea boxes', due: 13, color: '#F2A71B', work: [['print', 2], ['cut', 1.25], ['paste', 1]] },
  { id: 'B', name: 'Soap cartons', due: 15, color: '#1F9E8C', work: [['print', 2.5], ['cut', 1.25], ['paste', 1.5]] },
  { id: 'C', name: 'Medicine boxes', due: 16.5, color: '#4B63E0', work: [['print', 2], ['cut', 1.25], ['paste', 1.25]] },
  { id: 'D', name: 'Sweet boxes', due: 18, color: '#C2468C', work: [['print', 2], ['cut', 1.5], ['paste', 1.25]] },
  { id: 'E', name: 'Shoe boxes', due: 20, color: '#7D5BD0', work: [['print', 2.25], ['cut', 1.25], ['paste', 1.5]] },
];
const urgent = { id: 'F', name: 'Urgent order', due: 15.5, color: '#E0252E', work: [['print', 1], ['cut', 0.75], ['paste', 0.75]] };

export const events = {
  none: { label: 'Normal day' },
  stop: { label: 'Printing 1 stops', at: 10, until: 13, machine: 0 },
  rush: { label: 'Urgent order comes', at: 10 },
  paper: { label: 'Paper comes late', order: 'B', from: 12 },
};

/** Builds the plan. `sequence` is the order of jobs, `pick` chooses the machine. */
function build(orders, sequence, event, fixed) {
  const blocks = machines.map(() => []);
  if (event.machine !== undefined) blocks[event.machine].push([event.at, event.until]);
  const bars = [];
  const free = machines.map(() => START);
  const slot = (m, from, long) => {
    let t = from;
    for (const [a, b] of [...blocks[m]].sort((x, y) => x[0] - y[0])) if (t < b && t + long > a) t = b;
    return t;
  };
  for (const id of sequence) {
    const o = orders.find((x) => x.id === id);
    let t = Math.max(START, id === 'F' ? events.rush.at : START, event.order === id ? event.from : START);
    o.work.forEach(([kind, long], step) => {
      const choices = fixed && kind === 'print' ? [fixed[id]] : groups[kind];
      const best = choices.map((m) => [slot(m, fixed ? Math.max(t, free[m]) : t, long), m]).sort((a, b) => a[0] - b[0])[0];
      blocks[best[1]].push([best[0], best[0] + long]);
      free[best[1]] = best[0] + long;
      bars.push({ key: `${id}${step}`, id, name: o.name, color: o.color, machine: best[1], from: best[0], long });
      t = best[0] + long;
    });
    o.ready = t;
  }
  return { bars, orders: orders.map((o) => ({ id: o.id, name: o.name, color: o.color, due: o.due, ready: o.ready, late: o.ready > o.due + 0.001 })) };
}

const orderings = (list) => (list.length < 2 ? [list] : list.flatMap((x, i) => orderings([...list.slice(0, i), ...list.slice(i + 1)]).map((r) => [x, ...r])));
const score = (p) => p.orders.reduce((a, o) => a + (o.late ? 100 + (o.ready - o.due) * 10 : 0) + o.ready, 0);

export function makePlan(name, smart) {
  const event = events[name];
  const orders = () => [...base, ...(name === 'rush' ? [urgent] : [])].map((o) => ({ ...o }));
  const ids = orders().map((o) => o.id);
  // By hand: same order of jobs, same machines, and everything after the problem waits.
  if (!smart && name !== 'none') return build(orders(), ids, event, { A: 0, B: 1, C: 0, D: 1, E: 0, F: 1 });
  // Our system: try every order of jobs and keep the best plan.
  let best;
  for (const seq of orderings(ids)) { const p = build(orders(), seq, event); const v = score(p); if (!best || v < best.v) best = { v, p }; }
  return best.p;
}

export const clock = (t) => { const h = Math.floor(t); const m = Math.round((t - h) * 60); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
