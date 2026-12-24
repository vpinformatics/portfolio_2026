import s from './home.module.css';
import Carton from './Carton';
import MachineHeads from './MachineHeads';
import { GiftismScreens } from './Screens';

function Change({ before, now }) {
  return (
    <dl className={s.change}>
      <div><dt>Before</dt><dd>{before}</dd></div>
      <div><dt>Now</dt><dd>{now}</dd></div>
    </dl>
  );
}

const kinds = [
  ['printing', 'Printing and packaging', '#CDA473'],
  ['pcb', 'Electronics and PCB', '#0A5238'],
  ['embroidery', 'Embroidery and job work', '#23275E'],
  ['machines', 'Machine monitoring', '#9AA5AB'],
  ['gifting', 'Gifting and bulk sales', '#F5B93C'],
];

const boardStops = [
  ['Order portal', 'The customer gives the order online'],
  ['Admin review', 'Your team checks it and starts the job'],
  ['Production', 'Every step is given to someone and tracked'],
  ['Quality check', 'The job moves ahead only after it passes'],
  ['Full record', 'Job, batch, and order stay connected'],
  ['Order status', 'The customer gets the update'],
];

function Board() {
  return (
    <div className={s.board}>
      <svg className={s.traces} viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">
        {[0, 5].map((y) => (
          <path key={y} transform={`translate(0 ${y})`} d="M50 24H88L112 66H188L212 24H288L312 66H388L412 24H488L512 66H550" />
        ))}
        <path d="M550 66V97H8V24H50" />
        <path className={s.signal} pathLength="100" d="M50 24H88L112 66H188L212 24H288L312 66H388L412 24H488L512 66H550V97H8V24H50" />
      </svg>
      <ol className={s.chips}>
        {boardStops.map(([name, text]) => <li key={name}><strong>{name}</strong><span>{text}</span></li>)}
      </ol>
    </div>
  );
}

const paisley = 'M160 384C62 384 18 306 30 232C46 134 128 106 190 92C240 80 260 52 246 16C302 58 314 130 298 212C282 302 246 384 160 384Z';
const rings = [['#F2A81D', 1], ['#E5386D', 0.8], ['#2FB5A0', 0.61], ['#F7EBD3', 0.43], ['#F2A81D', 0.25]];

/** Wide strokes with a very short dash look like satin stitch, because each dash lies across the outline. */
function Paisley() {
  return (
    <svg className={s.paisley} viewBox="0 0 330 410" role="img" aria-label="A paisley motif in satin stitch, in marigold, pink, teal, and cream thread">
      {rings.map(([colour, k]) => (
        <g key={k} transform={`translate(${164 * (1 - k)} ${268 * (1 - k)}) scale(${k})`}>
          <path d={paisley} fill="none" stroke={colour} strokeWidth={19 / Math.sqrt(k)} strokeDasharray={`${2.6 / k} ${0.9 / k}`} />
        </g>
      ))}
      <path d="M160 398C110 404 50 392 14 350" fill="none" stroke="#F7EBD3" strokeWidth="3" strokeDasharray="9 6" strokeLinecap="round" />
      <path d="M176 398C240 402 300 366 318 300" fill="none" stroke="#F7EBD3" strokeWidth="3" strokeDasharray="9 6" strokeLinecap="round" />
    </svg>
  );
}

const threads = [
  ['#F2A81D', 'Cloth', 'calculated for each colour'],
  ['#E5386D', 'Yarn', 'calculated for each colour'],
  ['#2FB5A0', 'Pieces', 'counted for every size and step'],
  ['#F7EBD3', 'Rate', 'same rule for every job'],
];

export default function Portfolio() {
  return (
    <div id="work" className={s.anchor}>
      <section className={`${s.band} ${s.short}`}>
        <h2>Five businesses, five different problems</h2>
        <p className={s.lead}>Each business had a different problem. So we made different software for each one.</p>
        <nav aria-label="Projects by type of business" className={s.jump}>
          <p>Which one is like your business?</p>
          <ul>{kinds.map(([id, name, colour]) => <li key={id}><a href={`#${id}`} style={{ '--kind': colour }}>{name}</a></li>)}</ul>
        </nav>
      </section>

      <article id="printing" className={`${s.band} ${s.kraft} ${s.anchor}`}>
        <div className={s.split}>
          <div>
            <p className={s.trade}>Printing and packaging</p>
            <h3>One order, one record</h3>
          </div>
          <p>A box is made from one flat sheet. This company’s orders now work in the same way. Enquiry, production, dispatch, and invoice are all in one record.</p>
        </div>
        <Carton />
        <div className={s.foot}>
          <Change before="To know the production status, you had to ask the right person at the right time." now="One record shows everything, from the customer’s order to dispatch and invoice." />
          <a href="/case-studies/printing-packaging" className={s.more}>See the printing project</a>
        </div>
      </article>

      <article id="pcb" className={`${s.band} ${s.pcb} ${s.anchor}`}>
        <div className={s.split}>
          <div>
            <p className={s.trade}>Electronics and PCB</p>
            <h3>See every order at every step</h3>
          </div>
          <p>Customers order online. The order then goes to review, production, and quality check, step by step. The order status goes back to the customer by itself.</p>
        </div>
        <Board />
        <div className={s.foot}>
          <Change before="Orders came online, but production was managed by hand." now="Every order becomes a job, and you can see each step." />
          <a href="/case-studies/pcb-electronics" className={s.more}>See the PCB project</a>
        </div>
      </article>

      <article id="embroidery" className={`${s.band} ${s.cloths} ${s.anchor}`}>
        <div className={s.motifRow}>
          <Paisley />
          <div>
            <p className={s.trade}>Embroidery and job work</p>
            <h3>Same design, same rate, every time</h3>
            <ul className={s.spools}>
              {threads.map(([colour, name, text]) => <li key={name} style={{ '--thread': colour }}><strong>{name}</strong> {text}</li>)}
            </ul>
            <Change before="The cost was different when a different person calculated it." now="Cloth, yarn, and rate use the same rules every time, with a plan for the least waste." />
            <a href="/case-studies/textile-embroidery" className={s.more}>See the embroidery project</a>
          </div>
        </div>
      </article>

      <article id="machines" className={`${s.band} ${s.iot} ${s.anchor}`}>
        <div className={s.split}>
          <div>
            <p className={s.trade}>Machine monitoring</p>
            <h3>The machine tells you why it stopped</h3>
          </div>
          <p>An embroidery machine has many heads and many needles. If one thread breaks, the full machine stops. The system shows the exact head and needle, so the operator can go directly to it.</p>
        </div>
        <MachineHeads />
        <div className={s.foot}>
          <Change before="Each time a machine stopped, the supervisor had to search for the reason." now="The screen shows which head and needle has the broken thread." />
          <a href="/case-studies/iot-embroidery" className={s.more}>See the machine monitoring project</a>
        </div>
      </article>

      <article id="gifting" className={`${s.band} ${s.gift} ${s.anchor}`}>
        <svg className={s.bow} viewBox="0 0 160 110" aria-hidden="true">
          <path d="M80 52C50 4 8 2 6 34S46 72 80 56Z" fill="#D31F2B" />
          <path d="M80 52C110 4 152 2 154 34S114 72 80 56Z" fill="#D31F2B" />
          <path d="M80 54C58 24 34 18 28 32S52 58 80 54ZM80 54C102 24 126 18 132 32S108 58 80 54Z" fill="#9C0F1B" />
          <path d="M74 60 44 108 62 102 70 110 84 64ZM86 60 116 108 98 102 90 110 76 64Z" fill="#B5161F" />
          <rect x="66" y="40" width="28" height="28" rx="8" fill="#EB3A41" />
        </svg>
        <div className={s.split}>
          <div>
            <p className={s.trade}>Giftism, corporate gifting</p>
            <h3>A website for gift orders of 50 or more</h3>
          </div>
          <p>Giftism sells company gifts in bulk, with the buyer’s branding. A normal shopping cart is not right for this. So buyers make one list and ask for the price. The Giftism team manages products, pages, and requests from its own admin panel.</p>
        </div>
        <GiftismScreens />
        <div className={s.foot}>
          <a href="/case-studies/giftism" className={s.more}>See the Giftism project</a>
          <a href="https://giftism.vpinformatics.in/" target="_blank" rel="noopener" className={s.more}>Visit the Giftism website</a>
        </div>
      </article>
    </div>
  );
}
