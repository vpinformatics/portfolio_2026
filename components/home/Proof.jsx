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
      <h2>Three results you can see</h2>
      <div className={s.tapeBox}>
        <p className={s.tapeLabel}><span>Before</span> <strong>4 hours</strong> every day to plan three difficult jobs</p>
        <div className={s.tape} aria-hidden="true">{[1, 2, 3, 4].map((h) => <span key={h}>{h} h</span>)}</div>
        <p className={s.tapeLabel}><span>Now</span> <strong>30 minutes</strong> for the same three jobs, because the software makes the plan</p>
        <div className={`${s.tape} ${s.tapeShort}`} aria-hidden="true" />
      </div>
      <div className={s.scaleRow}>
        <figure>
          <Dots />
          <figcaption><strong>99.8% correct stock</strong> Each dot is one stock record. In 1,000 records, only the 2 red ones are wrong.</figcaption>
        </figure>
        <figure>
          <div className={s.sheets} aria-hidden="true">{Array.from({ length: 100 }, (_, i) => <i key={i} className={i % 20 > 16 ? s.saved : ''} />)}</div>
          <figcaption><strong>Up to 15% less waste</strong> Think of 100 sheets that were wasted before. Now up to 15 of them are saved. These are the green ones.</figcaption>
        </figure>
      </div>
    </section>
  );
}

const ledger = [
  ['Control', 'I call five people to know where one order is.', 'You open one screen. You see what is planned, what is running, and what is ready.'],
  ['Time', 'My full day goes in planning and follow-up.', 'Daily planning, reminders, and approvals run by your rules, without you.'],
  ['Money', 'I know about waste only after the job is finished.', 'Material and rate are calculated before the job starts, in the same way every time.'],
  ['Non-stop work', 'When one person is on leave, work becomes slow.', 'Your way of working is saved in the system. The next person can follow it.'],
  ['Ownership', 'I do not want to depend on a software company always.', 'You get the documents, the training, and the ownership.'],
  ['Honesty', 'I want to know if I really need this.', 'We reply within 1 working day. If you do not need new software, we will tell you.'],
];

/** A bahi-khata, the red cloth-bound account book Indian businesses have kept for generations. */
export function Ledger() {
  return (
    <section id="promise" className={`${s.band} ${s.khata} ${s.anchor}`}>
      <h2>We promise more than a happy customer</h2>
      <p className={s.lead}>A happy customer is only the minimum. Our real promise is a business that runs without your daily follow-up. So we have written it in our account book.</p>
      <div className={s.book}>
        <table>
          <thead><tr><th scope="col">You want</th><th scope="col">Your problem today</th><th scope="col">Our promise</th></tr></thead>
          <tbody>
            {ledger.map(([name, bring, owe]) => (
              <tr key={name}><th scope="row">{name}</th><td data-label="Your problem today">{bring}</td><td data-label="Our promise">{owe}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
