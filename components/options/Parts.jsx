import { faqData } from '../siteData';
import { footerLinks, phone } from './data';
import p from './parts.module.css';

/* Shared by the three options. Each option gives its own colours and type through CSS variables. */
export function Header({ links, cta = 'Get an ERP gap check', className = '' }) {
  return (
    <header className={`${p.header} ${className}`}>
      <div className={p.bar}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <a href="#top" className={p.logo}><img src="/VPInformatics-logo.png" alt="VP Informatics" width="2037" height="427" /></a>
        <nav aria-label="Main">{links.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
        <a href="#contact" className={p.cta}>{cta}</a>
      </div>
    </header>
  );
}

export function Faq() {
  return (
    <div className={p.faq}>
      {faqData.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
    </div>
  );
}

export function Footer() {
  return (
    <footer className={p.footer}>
      <div>
        <p><strong>VP Informatics</strong> Custom software for factories and growing businesses.</p>
        <p><a href={phone[1]}>{phone[0]}</a></p>
      </div>
      <nav aria-label="Footer">{footerLinks.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
    </footer>
  );
}

/** Only for choosing a design. Remove it, and the other options, when one is chosen. */
export function OptionBar({ now }) {
  return (
    <nav className={p.options} aria-label="Design options">
      <span>Design</span>
      {[1, 2, 3, 4].map((n) => <a key={n} href={`/option-${n}`} aria-current={n === now ? 'page' : undefined}>{n}</a>)}
    </nav>
  );
}
