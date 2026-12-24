import s from './home.module.css';

function Dots() {
  const missing = [[37, 6], [12, 14]]; // 2 of 1,000
  return (
    <svg viewBox="0 0 500 200" className={s.dots} aria-hidden="true">
      <defs><pattern id="vp-dot" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="3.1" className={s.dotOn} /></pattern></defs>
      <rect width="500" height="200" fill="url(#vp-dot)" />
      {missing.map(([x, y]) => <circle key={x} cx={x * 10 + 5} cy={y * 10 + 5} r="4.4" className={s.dotOff} />)}
    </svg>
  );
}

export function Results() {
  return (
    <section id="results" className={`${s.band} ${s.anchor}`}>
      <h2>Three results, drawn to scale</h2>
      <div className={s.tapeBox}>
        <p className={s.tapeLabel}><strong>4 hours</strong> to plan three complex jobs, every day</p>
        <div className={s.tape} aria-hidden="true">{[1, 2, 3, 4].map((h) => <span key={h}>{h} h</span>)}</div>
        <p className={s.tapeLabel}><strong>30 minutes</strong> for the same three jobs, now that the software plans them</p>
        <div className={`${s.tape} ${s.tapeShort}`} aria-hidden="true" />
      </div>
      <div className={s.scaleRow}>
        <figure>
          <Dots />
          <figcaption><strong>99.8% stock accuracy</strong> Each dot is one stock record in a thousand. The two rings are the ones that were off.</figcaption>
        </figure>
        <figure>
          <div className={s.sheets} aria-hidden="true">{Array.from({ length: 100 }, (_, i) => <i key={i} className={i % 20 > 16 ? s.saved : ''} />)}</div>
          <figcaption><strong>Up to 15% less waste</strong> Of every hundred sheets that used to be wasted, up to fifteen now stay in the store.</figcaption>
        </figure>
      </div>
    </section>
  );
}

const ledger = [
  ['Control', 'I call five people to find out where one order is.', 'You open one screen and see what is planned, running, and ready to go.'],
  ['Time', 'My day goes into planning and follow-up.', 'Routine planning, reminders, and approvals follow your rules without you.'],
  ['Money', 'I find out about waste after the job is done.', 'Material and rates are worked out the same way for every job, before it starts.'],
  ['Continuity', 'When one person is away, work slows down.', 'The way you work is kept in the system, so the next person can follow it.'],
  ['Ownership', 'I do not want to depend on a software company for ever.', 'You receive the documentation, the training, and the ownership.'],
  ['Honesty', 'I need to know if this is worth doing at all.', 'You get a reply within one business day, and a plain no if you do not need new software.'],
];

/** A bahi-khata, the red cloth-bound account book Indian businesses have kept for generations. */
export function Ledger() {
  return (
    <section id="promise" className={`${s.band} ${s.khata} ${s.anchor}`}>
      <h2>We owe you more than satisfaction</h2>
      <p className={s.lead}>A satisfied customer is the least we should deliver. A business that runs without you chasing it is the real debt, so we have written it in the book.</p>
      <div className={s.book}>
        <table>
          <thead><tr><th scope="col">Account</th><th scope="col">What you bring us</th><th scope="col">What we owe you</th></tr></thead>
          <tbody>
            {ledger.map(([name, bring, owe]) => (
              <tr key={name}><th scope="row">{name}</th><td data-label="What you bring us">{bring}</td><td data-label="What we owe you">{owe}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
