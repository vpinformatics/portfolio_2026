// One example screen for each slide. Same look as the cards on /products, so dark mode comes from globals.css.
const head = 'font-serif text-slate-950 tracking-tight';
const small = 'text-sm text-slate-600 font-medium';

const jobs = [
  ['Tea boxes', 'Dispatch', 100, 'Ready'],
  ['Soap cartons', 'Quality check', 80, 'On time'],
  ['Medicine boxes', 'Cutting', 55, 'On time'],
  ['Sweet boxes', 'Printing', 30, 'Needs you'],
];

function Orders({ s }) {
  return (
    <div className="grid h-full grid-rows-[1fr_auto] md:grid-rows-1 md:grid-cols-[minmax(0,1fr)_250px]">
      <ul className="px-5 md:px-8 py-1 flex flex-col justify-around">
        {jobs.map(([name, stage, done, state]) => (
          <li key={name} className="grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_92px] gap-x-6 items-center py-[13px] border-b border-slate-100 last:border-0">
            <div><b className="block text-slate-950 font-extrabold leading-tight">{name}</b><span className={small}>{stage}</span></div>
            <div className="hidden md:block h-2 rounded-full bg-slate-200 overflow-hidden"><div className={`h-full rounded-full ${state === 'Needs you' ? 'bg-red-600' : s.bar}`} style={{ width: `${done}%` }} /></div>
            <span className={`text-sm font-extrabold text-right ${state === 'Needs you' ? 'text-red-600' : 'text-slate-700'}`}>{state}</span>
          </li>
        ))}
      </ul>
      <dl className="grid grid-cols-3 md:grid-cols-1 bg-slate-50 border-t md:border-t-0 md:border-l border-slate-200">
        {[['Machines', '4 of 4'], ['Stock', 'Correct'], ['Dispatch', '4:00 pm']].map(([a, b]) => <div key={a} className="px-4 md:px-7 py-4 md:content-center md:border-b last:border-0 border-slate-200"><dt className={small}>{a}</dt><dd className="text-slate-950 font-extrabold md:text-xl">{b}</dd></div>)}
      </dl>
    </div>
  );
}

function Inbox({ s }) {
  return (
    <div className="grid md:grid-cols-[240px_minmax(0,1fr)_230px] h-full">
      <ul className="hidden md:block bg-slate-50 border-r border-slate-200">
        {[['New enquiry', 'Sales team'], ['Order status', 'Support team'], ['Repeat order', 'Sales team'], ['Price request', 'Sales team']].map(([a, b], i) => (
          <li key={a} className={`px-6 py-3.5 border-b border-slate-200 ${i ? '' : s.softFill}`}><b className={`block font-extrabold leading-tight text-slate-950`}>{a}</b><span className={small}>{b}</span></li>
        ))}
      </ul>
      <div className="p-5 md:p-7 flex flex-col justify-center gap-3 font-semibold">
        <p className="self-start bg-slate-100 text-slate-950 rounded-2xl rounded-bl-sm px-4 py-2.5">Do you have this in blue?</p>
        <p className={`self-end ${s.fill} rounded-2xl rounded-br-sm px-4 py-2.5`}>Yes. Here is the catalogue.</p>
        <p className="self-start bg-slate-100 text-slate-950 rounded-2xl rounded-bl-sm px-4 py-2.5">Good. I need 200 pieces.</p>
      </div>
      <div className="border-t md:border-t-0 md:border-l border-slate-200 p-5 md:p-7 flex md:flex-col justify-between md:justify-center gap-x-4 gap-y-6">
        <div><span className={small}>Lead</span><b className="block text-slate-950 font-extrabold md:text-xl">Wants a price</b></div>
        <div><span className={small}>Next follow-up</span><b className="block text-slate-950 font-extrabold md:text-xl">Friday, 11 am</b></div>
      </div>
    </div>
  );
}

function Website({ s }) {
  return (
    <div className="grid md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] h-full">
      <div className={`m-3 md:m-4 md:mr-0 rounded-xl ${s.fill} px-6 md:px-9 py-8 flex flex-col justify-center items-start`}>
        <p className="font-serif text-2xl md:text-[34px] leading-tight font-black tracking-tight">Good products,<br />delivered on time</p>
        <span className={`mt-5 bg-white text-slate-950 rounded-lg px-5 py-2.5 text-sm font-extrabold`}>Contact us</span>
      </div>
      <ul className="px-6 md:px-8 flex flex-col justify-center">
        {[['CRM', 'New lead'], ['Work planner', 'Meeting, 3 pm'], ['Accounting', 'Invoice ready']].map(([a, b]) => <li key={a} className="flex justify-between items-baseline gap-4 py-4 border-b border-slate-200 last:border-0"><b className="text-slate-950 font-extrabold md:text-lg">{a}</b><span className={small}>{b}</span></li>)}
      </ul>
    </div>
  );
}

const day = [
  ['6:30 am', 'Wake up', 'Rings on silent too'],
  ['9:50 am', 'Meeting', '10 minutes before'],
  ['4:00 pm', 'Tea', 'Timer'],
  ['6:30 pm', 'Water', 'Counter with a goal'],
];

// The only slide with real pictures: DaySpark is our own app.
function Alarm({ s }) {
  return (
    <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] h-full">
      <ul className="px-5 md:px-8 py-1 flex flex-col justify-center">
        {day.map(([time, what, how], i) => (
          <li key={time} className={`${i === 2 ? 'hidden md:grid' : 'grid'} grid-cols-[84px_minmax(0,1fr)] gap-x-4 items-center py-[13px] border-b border-slate-100 last:border-0`}>
            <b className={`${s.tint} font-extrabold md:text-lg whitespace-nowrap`}>{time}</b>
            <div><b className="block text-slate-950 font-extrabold leading-tight">{what}</b><span className={small}>{how}</span></div>
          </li>
        ))}
      </ul>
      <div className={`${s.fill} relative overflow-hidden min-h-[210px] rounded-xl m-3 md:m-4 md:ml-0`}>
        <div className="absolute inset-x-0 top-5 flex justify-center gap-3 md:gap-4 px-4">
          {[['home', 'DaySpark alarms, with the next alarm at 6:30 AM', 'mt-7'], ['ring', 'DaySpark alarm ringing, with Snooze and Dismiss', ''], ['counters', 'DaySpark counters for water, push-ups, and pages', 'mt-7']].map(([name, alt, drop]) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={name} src={`/dayspark/screens/${name}.webp`} alt={alt} width="720" height="1600" loading="lazy" className={`${drop} flex-1 min-w-0 max-w-[132px] h-auto self-start rounded-2xl border-4 border-white`} />
          ))}
        </div>
      </div>
    </div>
  );
}

const rules = [
  ['Planner', 'Urgent orders run first', 'Plan is ready'],
  ['Supervisor', 'Every job gets a quality check', 'Job is approved'],
  ['Store manager', 'If stock is low, ask to buy', 'Stock is ready'],
];

function Rules() {
  return (
    <table className="w-full h-full text-left">
      <thead><tr className={`${small} border-b border-slate-200`}><th scope="col" className="font-medium pl-5 md:pl-8 py-3">Knowledge from</th><th scope="col" className="font-medium px-3 md:px-8">Rule in the system</th><th scope="col" className="font-medium pr-8 hidden md:table-cell">Result</th></tr></thead>
      <tbody>
        {rules.map(([a, b, c]) => (
          <tr key={a} className="border-b border-slate-100 last:border-0">
            <td className="pl-5 md:pl-8 py-4 text-slate-600 font-semibold">{a}</td>
            <td className="px-3 md:px-8 text-slate-950 font-extrabold md:text-lg"><i className="inline-block w-2.5 h-2.5 rounded-full bg-red-600 mr-3" />{b}</td>
            <td className="pr-8 hidden md:table-cell text-slate-700 font-extrabold">{c}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const parts = ['Accounts', 'Planning*', 'Sales', 'Purchase', 'Approvals*', 'Billing', 'Items', 'Live status*', 'Reports', 'Payments', 'Tax', 'Dispatch*'];

function Gaps() {
  return (
    <ul className="grid grid-cols-3 md:grid-cols-4 gap-2 md:gap-3 p-4 md:p-6 h-full">
      {parts.map((p) => {
        const ours = p.endsWith('*');
        return <li key={p} className={`rounded-xl px-3 md:px-5 py-2.5 flex flex-col justify-center ${ours ? 'bg-red-600 text-white' : 'bg-slate-100'}`}><span className={ours ? 'text-[13px] md:text-sm font-medium' : `${small} max-md:text-[13px]`}>{ours ? 'Our system' : 'ERP'}</span><b className={`font-extrabold leading-tight max-md:text-[15px] ${ours ? '' : 'text-slate-950'}`}>{p.replace('*', '')}</b></li>;
      })}
    </ul>
  );
}

const screens = [
  ['Today’s orders', 'Live', Orders],
  ['One WhatsApp inbox', 'Live', Inbox],
  ['www.yourcompany.in', '', Website],
  ['A day with DaySpark', '', Alarm, 'Real app screens'],
  ['Knowledge becomes rules', '', Rules],
  ['Your ERP, with the gaps closed', '', Gaps],
];

export default function SliderScreen({ n, styles }) {
  const [title, live, Body, kind = 'Example screen'] = screens[n];
  return (
    <div className={`${styles.frame} h-full rounded-3xl p-3 md:p-4 text-left`}>
      <div className="h-full flex flex-col bg-white rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-5 md:px-8 py-3.5 border-b border-slate-200">
          <strong className={`${head} md:text-lg`}>{title}</strong>
          <span className="flex items-center gap-4 text-sm font-bold text-slate-600 whitespace-nowrap">{live && <span className="hidden sm:flex items-center gap-2"><i className={`w-2.5 h-2.5 rounded-full ${styles.fill}`} />{live}</span>}<span className="font-medium">{kind}</span></span>
        </div>
        <div className="flex-1"><Body s={styles} /></div>
      </div>
    </div>
  );
}
