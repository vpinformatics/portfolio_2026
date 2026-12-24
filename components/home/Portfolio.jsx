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

const boardStops = [
  ['Order portal', 'The customer places the order online'],
  ['Admin review', 'Details are checked and released'],
  ['Production', 'Each stage is assigned and tracked'],
  ['Quality check', 'Nothing moves on until it passes'],
  ['Traceability', 'Job, batch, and order stay linked'],
  ['Order status', 'The answer goes back to the customer'],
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
  ['#F2A81D', 'Cloth', 'worked out for each colour'],
  ['#E5386D', 'Yarn', 'worked out for each colour'],
  ['#2FB5A0', 'Pieces', 'counted for every size and step'],
  ['#F7EBD3', 'Rate', 'the same rule for every job'],
];

export default function Portfolio() {
  return (
    <div id="work" className={s.anchor}>
      <section className={`${s.band} ${s.short}`}>
        <h2>Five businesses, five different tangles</h2>
        <p className={s.lead}>No two were stuck in the same place, so no two got the same software. Here is each one, drawn in the material it works with.</p>
      </section>

      <article className={`${s.band} ${s.kraft}`}>
        <div className={s.split}>
          <div>
            <p className={s.trade}>Printing and packaging</p>
            <h3>One order, one sheet</h3>
          </div>
          <p>A carton starts as one flat sheet, and every panel is already part of it. This company’s orders now work the same way. The enquiry, the job, the dispatch, and the invoice are one connected record.</p>
        </div>
        <Carton />
        <div className={s.foot}>
          <Change before="Production status depended on asking the right person at the right time." now="One record runs from the customer’s order to dispatch and invoice." />
          <a href="/case-studies/printing-packaging" className={s.more}>Read the printing project</a>
        </div>
      </article>

      <article className={`${s.band} ${s.pcb}`}>
        <div className={s.split}>
          <div>
            <p className={s.trade}>Electronics and PCB</p>
            <h3>Every order leaves a trace</h3>
          </div>
          <p>Customers order online. The order then travels through review, production, and quality like a signal on a board, and the status finds its own way back to the customer.</p>
        </div>
        <Board />
        <div className={s.foot}>
          <Change before="Orders arrived online, then production was coordinated by hand." now="Every order becomes a job that can be followed stage by stage." />
          <a href="/case-studies/pcb-electronics" className={s.more}>Read the PCB project</a>
        </div>
      </article>

      <article className={`${s.band} ${s.cloths}`}>
        <div className={s.motifRow}>
          <Paisley />
          <div>
            <p className={s.trade}>Embroidery and job work</p>
            <h3>Same design, same rate, whoever calculates it</h3>
            <ul className={s.spools}>
              {threads.map(([colour, name, text]) => <li key={name} style={{ '--thread': colour }}><strong>{name}</strong> {text}</li>)}
            </ul>
            <Change before="Costing changed depending on who calculated it." now="Cloth, yarn, and rates follow the same rules every time, planned for the least waste." />
            <a href="/case-studies/textile-embroidery" className={s.more}>Read the embroidery project</a>
          </div>
        </div>
      </article>

      <article className={`${s.band} ${s.iot}`}>
        <div className={s.split}>
          <div>
            <p className={s.trade}>Machine monitoring</p>
            <h3>The machine says what stopped it</h3>
          </div>
          <p>An embroidery machine has many heads and many needles, and one broken thread stops them all. The system names the head and the needle, so the operator walks straight to it.</p>
        </div>
        <MachineHeads />
        <div className={s.foot}>
          <Change before="Supervisors searched for the cause each time a machine stopped." now="The screen shows which head and needle had the thread break." />
          <a href="/case-studies/iot-embroidery" className={s.more}>Read the machine monitoring project</a>
        </div>
      </article>

      <article className={`${s.band} ${s.gift}`}>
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
            <h3>A shop window for orders of fifty or more</h3>
          </div>
          <p>Giftism brands and delivers gifts in bulk, so an ordinary shopping cart would not fit. Buyers fill one quote list instead, and the team looks after products, pages, and requests from its own admin console.</p>
        </div>
        <GiftismScreens />
        <div className={s.foot}>
          <a href="/case-studies/giftism" className={s.more}>Read the Giftism project</a>
          <a href="https://giftism.vpinformatics.in/" target="_blank" rel="noopener" className={s.more}>Visit the Giftism website</a>
        </div>
      </article>
    </div>
  );
}
