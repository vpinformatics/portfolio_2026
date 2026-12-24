import s from './home.module.css';

const MapArt = () => (
  <svg viewBox="0 0 220 170" aria-hidden="true">
    <path d="M10 22 76 10 144 22 210 10V148L144 160 76 148 10 160Z" fill="#F4EBD8" />
    <path d="M76 10V148M144 22V160" stroke="#D9C9A5" strokeWidth="2" />
    <path d="M26 132C52 136 52 92 84 96S96 52 124 60" fill="none" stroke="#16181D" strokeWidth="3" strokeDasharray="7 6" />
    <path d="M124 60C152 66 150 116 190 104" fill="none" stroke="#16181D" strokeOpacity=".3" strokeWidth="3" strokeDasharray="7 6" />
    <path d="m114 50 20 20m0-20-20 20" stroke="#E0242B" strokeWidth="6" strokeLinecap="round" />
    <circle cx="26" cy="132" r="6" fill="#16181D" />
  </svg>
);
const ScopeArt = () => (
  <svg viewBox="0 0 220 170" aria-hidden="true">
    <path d="M40 6H180V164H40Z" fill="#fff" stroke="#C9CDD4" strokeWidth="1.5" />
    <path d="M56 28H132" stroke="#16181D" strokeWidth="7" />
    {[52, 74, 96].map((y, i) => <g key={y}><path d={`M78 ${y}H${[158, 144, 152][i]}`} stroke={i === 2 ? '#C9CDD4' : '#5B616D'} strokeWidth="5" /><rect x="56" y={y - 7} width="13" height="13" fill="none" stroke="#16181D" strokeWidth="2" />{i < 2 && <path d={`m58 ${y} 4 4 8-11`} fill="none" stroke="#0F8A5F" strokeWidth="3" />}</g>)}
    <rect x="56" y="122" width="48" height="26" rx="5" fill="#16181D" /><text x="80" y="140" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">Yes</text>
    <rect x="112" y="122" width="52" height="26" rx="5" fill="none" stroke="#16181D" strokeWidth="2" /><text x="138" y="140" textAnchor="middle" fontSize="14" fontWeight="700" fill="#16181D">No</text>
  </svg>
);
const ScreenArt = () => (
  <svg viewBox="0 0 220 170" aria-hidden="true">
    <rect x="8" y="14" width="204" height="142" rx="13" fill="#16181D" /><rect x="19" y="25" width="182" height="120" rx="4" fill="#F1F4F6" />
    {[[42, 150, '#0F8A5F'], [70, 96, '#F2A81D'], [98, 128, '#0F8A5F'], [126, 44, '#E0242B']].map(([y, w, c]) => <g key={y}><rect x="30" y={y - 8} width="160" height="14" rx="3" fill="#DDE2E7" /><rect x="30" y={y - 8} width={w} height="14" rx="3" fill={c} /></g>)}
  </svg>
);
export const KeysArt = () => (
  <svg viewBox="0 0 220 170" aria-hidden="true">
    <circle cx="110" cy="36" r="26" fill="none" stroke="#7B838F" strokeWidth="5" />
    <g transform="rotate(16 110 60)"><circle cx="110" cy="82" r="21" fill="none" stroke="#C48A17" strokeWidth="11" /><path d="M110 104V162M110 140H127M110 155H123" stroke="#C48A17" strokeWidth="10" /></g>
    <g transform="rotate(-24 110 60)"><circle cx="110" cy="80" r="18" fill="none" stroke="#A9B0BA" strokeWidth="9" /><path d="M110 99V150M110 132H124M110 145H121" stroke="#A9B0BA" strokeWidth="8" /></g>
    <g transform="rotate(62 110 60)"><path d="M98 66H122L128 78V128H92V78Z" fill="#E0242B" /><circle cx="110" cy="77" r="4" fill="#fff" /></g>
  </svg>
);

const objects = [
  [MapArt, 'A map of where work stops', 'We follow one real order in your business. We mark every delay, phone call, and Excel sheet.'],
  [ScopeArt, 'A plan. You can say yes or no', 'It shows what to make first, what stays in your ERP, and what we should not change.'],
  [ScreenArt, 'Software working on your real jobs', 'We run it together with your present system. Your own team uses it and tests it.'],
  [KeysArt, 'The system is yours', 'You get all the documents. Your team gets the training. You are the owner.'],
];

export function Process() {
  return (
    <section id="process" className={`${s.band} ${s.anchor}`}>
      <h2>Four steps, and what you get in each</h2>
      <p className={s.lead}>After each step, you get something you can see, ask about, and keep.</p>
      <ol className={s.line}>
        {objects.map(([Art, title, text], i) => (
          <li key={title}><div className={s.hung}><Art /></div><p className={s.step}>Step {i + 1}</p><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ol>
    </section>
  );
}

export function Products() {
  return (
    <section id="products" className={`${s.band} ${s.sky} ${s.anchor}`}>
      <h2>Ready products, if you need something fast</h2>
      <div className={s.shelf}>
        <article className={s.crm}>
          <div className={s.chat} role="img" aria-label="Example of a shared WhatsApp inbox: a customer asks a question, it is assigned to a teammate, and a reminder is set">
            <span className={s.them}>Do you have this in blue?</span>
            <span className={s.note}>Assigned to Sales</span>
            <span className={s.us}>Yes, sharing the catalogue now.</span>
            <span className={s.note}>Follow-up set for Friday, 11:00</span>
          </div>
          <h3>WhatsApp CRM</h3>
          <p>Your full team replies from one WhatsApp number. Every chat has one responsible person.</p>
          <a href="/products/whatsapp-crm" className={s.more}>See the WhatsApp CRM</a>
        </article>
        <article className={s.site}>
          <div className={s.tag}><span>Business website</span><strong>₹11,000</strong><span>Domain, hosting, and business email are included for the first year</span></div>
          <h3>Business website</h3>
          <p>One price for a website that works well on mobile. Customers can find you and contact you.</p>
          <a href="/products/static-website" className={s.more}>See what you get in this price</a>
        </article>
        <article className={s.app}>
          <div className={s.phoneCut}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/dayspark/screens/home.webp" alt="DaySpark home screen with the next alarm, timers, and upcoming alarms" width="720" height="1600" loading="lazy" decoding="async" />
          </div>
          <h3>DaySpark</h3>
          <p>Our own Android app for alarms, reminders, timers, and counters. It is free and has no ads. Coming soon on Google Play.</p>
          <a href="/dayspark" className={s.more}>See DaySpark</a>
        </article>
      </div>
    </section>
  );
}
