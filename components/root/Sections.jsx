import { businessCards } from '../siteData';
import ProjectList from './Projects';
import { workIcons } from './Scenes';
import s from './root.module.css';

function Head({ title, children }) {
  return <div className={s.head}><h2>{title}</h2><p>{children}</p></div>;
}

// Seven-segment digits, like the production display board on a factory floor.
const across = (y) => `7,${y} 12,${y - 4.5} 38,${y - 4.5} 43,${y} 38,${y + 4.5} 12,${y + 4.5}`;
const upright = (x, y) => `${x},${y} ${x + 4.5},${y + 5} ${x + 4.5},${y + 31} ${x},${y + 36} ${x - 4.5},${y + 31} ${x - 4.5},${y + 5}`;
const segments = { a: across(5), b: upright(45, 7), c: upright(45, 47), d: across(85), e: upright(5, 47), f: upright(5, 7), g: across(45) };
const lit = { 1: 'bc', 5: 'afgcd', 8: 'abcdefg', 9: 'abcdfg' };

function Digits({ value }) {
  let x = 0;
  const parts = [...value].map((d, i) => {
    const at = x;
    if (d === '.') { x += 14; return <circle key={i} cx={at + 3} cy="85" r="5" className={s.litOn} />; }
    x += 62;
    return <g key={i} transform={`translate(${at} 0)`}>{Object.entries(segments).map(([k, points]) => <polygon key={k} points={points} className={lit[d].includes(k) ? s.litOn : s.litOff} />)}</g>;
  });
  return <svg viewBox={`-2 -1 ${x - 8} 92`} className={s.digits} aria-hidden="true">{parts}</svg>;
}

const readings = [['Planning is', '8', 'times faster'], ['Material saving is up to', '15', '%'], ['Stock records are', '99.8', '% correct']];

export function Results() {
  return (
    <section id="outcomes" className={`${s.band} ${s.tint} ${s.results}`}>
      <div className={s.wrap}>
        <h2>Results</h2>
        <div className={s.board}>
          {readings.map(([a, n, b]) => <p key={n}><span>{a}</span><Digits value={n} /><span className="sr-only">{n}</span> <strong>{b}</strong></p>)}
          <ul>
            {['You depend less on a few key people', 'You see production live', 'Dispatch is faster'].map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

const gaps = [
  ['Planning in Excel', 'Planning inside the system'],
  ['Approvals by hand', 'Automatic quality checks'],
  ['Follow-up by phone', 'Live status'],
  ['Knowledge with people', 'Knowledge in the system'],
  ['ERP and Excel used separately', 'All work in one place'],
  ['Action after a problem', 'You see the problem before it comes'],
];

export function ErpGap() {
  return (
    <section className={s.band}>
      <div className={s.wrap}>
        <Head title="Most factories already have software. But what work is still done outside it?">
          Why are planning, approvals, stock checks, production tracking, and dispatch still done in Excel, on WhatsApp, on phone calls, or only in someone’s mind? You do not need to buy one more system. You need to close the gaps between your people, your Excel sheets, and your software.
        </Head>
        <div className={s.plugs}>
          <div className={s.plugHead}><h3>Today</h3><h3>Your ERP stays</h3><h3>With our system</h3></div>
          <ul>
            {gaps.map(([a, b]) => <li key={a}><span className={s.loose}>{a}</span><span className={s.erp} aria-hidden="true" /><span className={s.fixed}>{b}</span></li>)}
          </ul>
        </div>
        <div className={s.look}>
          <div>
            <p className={s.say}>We do not replace your ERP. We close the gaps around it.</p>
            <a href="#contact" className={s.button}>Get an ERP gap check</a>
          </div>
          <div>
            <h3>In an ERP gap check, we look for</h3>
            <ul>
              {['Work that depends on Excel', 'Approvals done by hand', 'Production you cannot see', 'Work that waits for one person', 'Same data typed again and again', 'Work that can become automatic'].map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const roles = ['Production manager', 'Planner', 'Supervisor', 'Store manager', 'Dispatch coordinator', 'QC head'];
const down = ['Questions wait for answers', 'Work waits for managers', 'Production becomes slow', 'Owner must do daily follow-up', 'Growth stops'];
const up = ['Work continues', 'Decisions follow rules', 'You can always see the work', 'Managers improve the work', 'Business can grow'];

export function People() {
  return (
    <section className={`${s.band} ${s.black}`}>
      <div className={s.wrap}>
        <Head title="Your business should not depend on a few people">
          Sometimes only the planner, supervisor, store manager, QC head, or dispatch coordinator knows how the work is done. Then growth is risky. We put this knowledge into a system. The work is done the same way every time, and production keeps moving.
        </Head>
        <div className={s.roles}>
          <h3>Work often waits for</h3>
          <ul>{roles.map((x) => <li key={x}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="5" /><path d="M2 23c0-12 20-12 20 0z" /></svg>{x}</li>)}</ul>
        </div>
        <div className={s.chart}>
          <div>
            <h3>When only people know the work</h3>
            <ol className={s.down}>{down.map((x, i) => <li key={x} style={{ '--i': i }}>{x}</li>)}</ol>
          </div>
          <div>
            <h3>When the system knows the work</h3>
            <ol className={s.up}>{up.map((x, i) => <li key={x} style={{ '--i': i }}>{x}</li>)}</ol>
          </div>
        </div>
      </div>
    </section>
  );
}

const before = ['Production manager', 'Production planning', 'Stock check', 'Quality approval', 'Dispatch planning', 'Goods go out'];
const after = ['System rules', 'Automatic planning', 'Automatic stock check', 'Quality check in system', 'Automatic dispatch', 'Goods go out'];

export function Flow() {
  return (
    <section className={s.band}>
      <div className={s.wrap}>
        <Head title="From work run by people to work run by a system">
          Every factory owner knows this flow. Before, each step waits for someone. After, the steps follow clear rules, so your business can grow.
        </Head>
        <div className={s.lanes}>
          <div className={s.laneBefore}>
            <h3>Before VP Informatics</h3>
            <ol>{before.map((x, i) => <li key={x}><span>{x}</span>{i < 5 && <em>wait</em>}</li>)}</ol>
            <ul>{['Planning waits for certain people', 'Knowledge stays with a few people', 'You must call to know the status', 'It is hard to manage decisions as you grow'].map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className={s.laneAfter}>
            <h3>After VP Informatics</h3>
            <ol>{after.map((x) => <li key={x}><span>{x}</span></li>)}</ol>
            <ul>{['Same rules for every decision', 'Less dependence on key people', 'Faster planning and approvals', 'Managers have time to improve work'].map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section className={`${s.band} ${s.tint}`}>
      <div className={s.wrap}>
        <Head title="Custom software made for business results">
          Every project starts with one problem in your work. It ends with a result you can measure.
        </Head>
        <table className={s.work}>
          <thead><tr><th scope="col">Work</th><th scope="col">Problem</th><th scope="col">What we made</th><th scope="col">Result</th></tr></thead>
          <tbody>
            {businessCards.map((c) => (
              <tr key={c.title}>
                <th scope="row"><span>{workIcons[c.title]}{c.title}</span></th>
                <td data-label="Problem">{c.problem}</td>
                <td data-label="What we made">{c.solution}</td>
                <td data-label="Result"><strong>{c.outcome}</strong><ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

// Left half of each picture is today, right half is with our system.
function Pic({ label, children }) {
  return <svg viewBox="0 0 340 130" role="img" aria-label={label}>{children}<path d="M158 65h20m-7-7 7 7-7 7" className={s.arrow} /></svg>;
}
const dots = [[24, 24], [120, 24], [24, 106], [120, 106]];

const reasons = [
  ['Remove delays in work', 'Production planning, approvals, dispatch, stock movement, costing, and automatic workflows.', ['Faster planning', 'Less follow-up by hand', 'More output'], 'Custom software, workflow engines, dashboards',
    <Pic key="path" label="A narrow path becomes a wide path">
      <path d="M4 25H45L62 56H88L105 25H146V105H105L88 74H62L45 105H4Z" className={s.old} /><path d="M192 25H336V105H192Z" className={s.new} />
    </Pic>],
  ['Depend less on key people', 'We put people’s knowledge into a system. Production continues even when a key person is not there.', ['Less dependence on planners', 'Same rules for every decision', 'New people learn faster'], 'Rules engines, approval flows, role-based systems',
    <Pic key="people" label="Everyone depends on one person. Then everyone uses one system.">
      {dots.map(([x, y]) => <g key={`${x}-${y}`}><path d={`M${x} ${y}L72 65M${x + 192} ${y}L264 65`} className={s.wire} /><circle cx={x} cy={y} r="11" className={s.dot} /><circle cx={x + 192} cy={y} r="11" className={s.dot} /></g>)}
      <circle cx="72" cy="65" r="23" className={s.old} /><path d="M236 42h56v46h-56z" className={s.new} />
    </Pic>],
  ['See production clearly', 'Live dashboards, forecasts, alerts, machine monitoring, and work reports.', ['Find delays earlier', 'Managers decide faster', 'Clearer view of production'], 'Industrial IoT, AI automation, reports',
    <Pic key="chart" label="Unknown numbers become a clear chart">
      {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M${8 + i * 35} 20h24v88h-24z`} className={s.dash} /><text x={20 + i * 35} y="72" className={s.ask}>?</text></g>)}
      {[52, 74, 38, 88].map((h, i) => <path key={h} d={`M${196 + i * 35} ${108 - h}h24v${h}h-24z`} className={s.new} />)}
      <path d="M4 110H146M190 110H334" className={s.wire} />
    </Pic>],
];

export function Reasons() {
  return (
    <section id="solutions" className={s.band}>
      <div className={s.wrap}>
        <Head title="Three reasons customers come to us">
          Technology is only the support. The real value is control, work that does not stop, and a clear view.
        </Head>
        <div className={s.reasons}>
          {reasons.map(([title, text, points, tech, pic]) => (
            <article key={title}>
              <div className={s.pic}>{pic}<p aria-hidden="true"><span>Today</span><span>With our system</span></p></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
              <p className={s.tech}>Made with: {tech}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="portfolio" className={`${s.band} ${s.tint}`}>
      <div className={s.wrap}>
        <Head title="Our projects: business, problem, result">
          Each project page shows real work: the problem, the risk, our solution, the work before and after, and the business value you can measure.
        </Head>
        <ProjectList />
      </div>
    </section>
  );
}

const steps = [
  ['We study your work', 'We learn your planning, approvals, stock movement, reports, and what your production depends on.'],
  ['We plan the system', 'We find the delays, the ERP gaps, the work that depends on Excel, and what can become automatic.'],
  ['We start it and test it', 'The software runs together with your present work. Your real users test it on real production jobs.'],
  ['We hand it over to you', 'You get the documents, the training, and the ownership. We also plan for your future growth.'],
];

export function Process() {
  return (
    <section id="process" className={s.band}>
      <div className={s.wrap}>
        <Head title="How we reduce the risk in your work">
          A calm and clear process. We look at how you work, who the work depends on, what you can see, and how we hand over.
        </Head>
        <ol className={s.files}>
          {steps.map(([title, text], i) => (
            <li key={title} style={{ '--i': i }}><span>Step {i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
