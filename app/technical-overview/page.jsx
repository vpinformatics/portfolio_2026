import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import { siteUrl, socialImages } from '../../components/siteData';
import { anek } from '../../components/home/font';
import { KeysArt } from '../../components/home/Offer';
import s from '../../components/home/home.module.css';
import t from './tech.module.css';

const path = '/technical-overview';
const title = 'Technical Overview: Our Software Stack';
const socialTitle = `${title} | VP Informatics`;
const description = 'The technology VP Informatics works on: web apps, APIs, databases, industrial IoT, WhatsApp, and AI automation, and how we secure and hand over systems.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: 'website', siteName: 'VP Informatics', url: `${siteUrl}${path}`, title: socialTitle, description, images: socialImages },
  twitter: { card: 'summary_large_image', title: socialTitle, description, images: socialImages },
};

const headerLinks = [
  ['/custom-software-solutions#work', 'Our work'],
  ['#layers', 'The five layers'],
  ['#used', 'Where we used it'],
  ['#machines', 'Machines'],
  ['#safety', 'Data safety'],
];
const headerCta = ['/custom-software-solutions#contact', 'Get your process checked'];

// What is engraved on each layer. Every technology listed is used in a VP Informatics project. Add a new one only once it is.
const layers = [
  { name: 'Screens', role: 'What your team and customers use, on a computer, tablet, or phone.', tech: ['Angular', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Android'], colour: '#A9DCF7', art: <><path d="M-62-42H28V42H-62Z" /><path d="M-62-24H28M-48-6H8M-48 10H14M-48 26H-8" /><path d="M42-26H70V42H42Z" /></> },
  { name: 'Business rules', role: 'Your planning, rates, approvals, and permissions, written as software.', tech: ['Node.js', 'NestJS', 'Express', '.NET', 'C#', 'REST APIs'], colour: '#CDA473', art: <><path d="M-70-14H-34V14H-70ZM0-30 30 0 0 30-30 0ZM40-44H72V-16H40ZM40 16H72V44H40Z" /><path d="M-34 0H-30M15-15 40-30M15 15 40 30" /></> },
  { name: 'Live updates and automation', role: 'Alerts, reminders, and background work that run without anyone pressing a button.', tech: ['WebSockets', 'Redis', 'n8n workflows', 'Background workers'], colour: '#FFD02E', art: <path d="M-76 0H-40L-26-38-6 40 12-22 24 0H76" /> },
  { name: 'Data', role: 'One reliable record of orders, stock, customers, and machine events.', tech: ['Microsoft SQL Server', 'MySQL', 'PostgreSQL'], colour: '#8FD3B6', art: <><path d="M-66-44H66V44H-66Z" /><path d="M-66-22H66M-66 0H66M-66 22H66M-26-44V44M20-44V44" /></> },
  { name: 'Hosting and monitoring', role: 'Where the system runs, and how problems are noticed early.', tech: ['Docker', 'GitHub Actions', 'Linux servers', 'Prometheus', 'Grafana'], colour: '#C3CAD0', art: <><path d="M-66-46H66V-20H-66ZM-66-13H66V13H-66ZM-66 20H66V46H-66Z" /><path d="M-52-33H-40M-52 0H-40M-52 33H-40M20-33H52M20 0H52M20 33H52" /></> },
];

const columns = ['Angular', 'Next.js', 'Android', 'Node.js', '.NET', 'MySQL', 'SQL Server', 'Redis', 'IoT hardware'];
const projects = [
  { name: 'Printing and packaging system', use: 'CRM, production, dispatch, and invoicing', tech: ['Angular', '.NET', 'SQL Server'], href: '/case-studies/printing-packaging' },
  { name: 'PCB order and production portal', use: 'Customer orders connected to production stages', tech: ['Angular', 'Node.js', 'MySQL'], href: '/case-studies/pcb-electronics' },
  { name: 'Embroidery machine monitoring', use: 'Thread breaks, needle and head faults, efficiency', tech: ['IoT hardware'], href: '/case-studies/iot-embroidery' },
  { name: 'WhatsApp CRM', use: 'Shared inbox, campaigns, and automation', tech: ['Angular', 'Node.js', 'MySQL', 'Redis'], href: '/products/whatsapp-crm' },
  { name: 'Corporate gifting', use: 'Gift catalogue, quote requests, and admin console', tech: ['Next.js'], href: '/case-studies/giftism' },
  { name: 'DaySpark', use: 'Alarms, reminders, timers, and counters', tech: ['Android'], href: '/dayspark' },
];

const machineSteps = [
  ['Machine', 'A sensor or signal picks up speed, temperature, a count, or a stoppage.'],
  ['Device', 'A small controller reads the signal and sends it on.'],
  ['Server', 'Each event is stored with its machine, time, and reason.'],
  ['Alert', 'The supervisor sees which machine needs attention.'],
  ['Report', 'You see running time, downtime, and repeated faults.'],
];

const connections = [
  ['Your ERP or accounting software', 'We work alongside it. Data moves by API, database, or file import, depending on what it allows.'],
  ['Excel sheets', 'We import what you have, then replace the sheets that slow you down.'],
  ['WhatsApp', 'Messages, templates, and catalogues through the official WhatsApp Business API.'],
  ['Online payments', 'Payment links and subscriptions through Razorpay.'],
  ['AI assistants', 'A chatbot that answers from your own company information, like the one on this website.'],
];

const safeguards = [
  ['Access by role', 'People see and change only what their job needs.'],
  ['Protected sign-in', 'Passwords are stored as hashes, never as readable text, and repeated attempts are limited.'],
  ['Activity log', 'Administrator actions are recorded, so you can check who did what.'],
  ['Backups', 'Your data can be backed up and restored, so a mistake can be put right.'],
  ['Checked input', 'Data is checked before it is saved, not after it causes a problem.'],
  ['Repeatable releases', 'Updates are packaged and released the same way each time, which makes them easier to reverse.'],
];

const handover = ['Documentation of the system and its workflows', 'Training for the people who use it every day', 'Transfer of ownership', 'A plan for what to build next'];

export default function TechnicalOverviewPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Technical Overview', item: `${siteUrl}${path}` },
    ],
  };

  return (
    <div className={`${s.page} ${anek.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <SiteHeader links={headerLinks} cta={headerCta} plain />
      <main>
        <section className={`${s.band} ${t.intro}`}>
          <nav aria-label="Breadcrumb" className={t.crumbs}><a href="/">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">Technical Overview</span></nav>
          <h1>The technology behind our software, in plain language</h1>
          <p className={s.lead}>We choose tools that are proven, widely known, and easy for another team to take over. This page shows what we work with, where we have used it, and how we keep your data safe.</p>
        </section>

        <section id="layers" className={`${t.stack} ${s.anchor}`}>
          <h2>One system, taken apart</h2>
          <p className={s.lead}>Every system we build has the same five layers, from the screen your team touches down to the server it runs on. One order passes through all of them.</p>
          <ol>
            {layers.map((l) => (
              <li key={l.name}>
                <svg viewBox="-190 -112 380 236" aria-hidden="true">
                  <path d="M-180 0 0 104 180 0V14L0 118-180 14Z" fill={l.colour} style={{ filter: 'brightness(.72)' }} />
                  <path d="M0-104 180 0 0 104-180 0Z" fill={l.colour} />
                  <g transform="matrix(.866 .5 -.866 .5 0 0)" fill="none" stroke="#16181D" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">{l.art}</g>
                </svg>
                <div>
                  <h3>{l.name}</h3>
                  <p>{l.role}</p>
                  <p className={t.tech}>{l.tech.join(', ')}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="used" className={`${s.band} ${s.cloths} ${s.anchor}`}>
          <h2>Where we have stitched it in</h2>
          <p className={s.lead}>Read it like a cross-stitch chart. Each red cross is a technology in that project.</p>
          <table className={t.chart}>
            <thead><tr><th scope="col">Project</th>{columns.map((c) => <th key={c} scope="col"><span>{c}</span></th>)}</tr></thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.name}>
                  <th scope="row"><a href={p.href}>{p.name}</a><span>{p.use}</span></th>
                  {columns.map((c) => <td key={c} data-used={p.tech.includes(c) || undefined}>{p.tech.includes(c) && <span>{c}</span>}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section id="machines" className={`${s.band} ${s.iot} ${s.anchor}`}>
          <h2>How a machine tells you it has stopped</h2>
          <p className={s.lead}>Industrial IoT turns a signal on the shop floor into something a supervisor can act on.</p>
          <svg className={t.wave} viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
            <path d={`M0 60${Array.from({ length: 14 }, (_, i) => `Q${i * 28 + 7} -30 ${i * 28 + 14} 60T${i * 28 + 28} 60`).join('')}`} />
            <path className={t.flat} d="M392 60H1000" />
          </svg>
          <ol className={t.steps}>{machineSteps.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ol>
        </section>

        <section className={s.band}>
          <h2>It plugs into what you already have</h2>
          <p className={s.lead}>You do not need to replace everything to improve one part.</p>
          <dl className={t.plugs}>{connections.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
        </section>

        <section id="safety" className={`${s.band} ${t.vault} ${s.anchor}`}>
          <h2>Six locks on your data</h2>
          <p className={s.lead}>These are the practices we use, sized to the system and the people who run it.</p>
          <dl className={t.locks}>{safeguards.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
        </section>

        <section className={`${s.band} ${s.contact}`}>
          <div className={t.end}>
            <div>
              <h2>And at the end, the keys are yours</h2>
              <ul className={t.handover}>{handover.map((x) => <li key={x}>{x}</li>)}</ul>
              <p>You do not have to choose the technology. Tell us the problem, and we will recommend the simplest way to solve it.</p>
            </div>
            <KeysArt />
          </div>
          <div className={s.knotEnd}><a href="/custom-software-solutions#contact" className={s.button}>Get your process checked</a></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
