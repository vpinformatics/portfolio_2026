'use client';

import { useState, useEffect } from 'react';
import rootStyles from './root.module.css';
import { trackEvent } from '../../lib/analytics';

// The first value is what the webhook receives. The second is only what the visitor reads.
const challenges = [
  ['Production Planning', 'Production planning'],
  ['Inventory Visibility', 'Stock'],
  ['Quality Control', 'Quality control'],
  ['Dispatch Management', 'Dispatch'],
  ['ERP Limitations', 'Work our ERP cannot do'],
  ['Dependency On Key Personnel', 'Work depends on a few people'],
  ['Other', 'Other'],
];
const empty = { name: '', company: '', phone: '', email: '', challenge: 'ERP Limitations', message: '' };
const newSum = () => ({ a: Math.floor(Math.random() * 9) + 1, b: Math.floor(Math.random() * 9) + 1 });

/** `styles` lets each page give the form its own look. */
export default function EnquiryForm({ styles: s = rootStyles }) {
  const [data, setData] = useState(empty);
  const [state, setState] = useState('idle');
  const [captcha, setCaptcha] = useState({ a: 1, b: 1 });
  const [answer, setAnswer] = useState('');
  const [honeypot, setHoneypot] = useState('');

  // Set after mount, so the server and browser render the same numbers first.
  useEffect(() => { setCaptcha(newSum()); }, []);

  const input = (e) => setData((d) => ({ ...d, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!data.name || !data.email || honeypot) return;
    if (Number(answer) !== captcha.a + captcha.b) {
      setState('wrong');
      setCaptcha(newSum());
      setAnswer('');
      return;
    }
    setState('sending');
    try {
      const res = await fetch('https://automation.vpinformatics.in/webhook/ContactUsWeb', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          source: 'ERP Gap Assessment Form',
          page_url: window.location.href,
          submitted_at: new Date().toISOString(),
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      trackEvent('generate_lead', { form_name: 'enquiry' });
      const text = `Hi, I just submitted an ERP Gap Assessment request.\nName: ${data.name}\nCompany: ${data.company}\nChallenge: ${data.challenge}`;
      setData(empty);
      setCaptcha(newSum());
      setAnswer('');
      setState('done');
      setTimeout(() => setState('idle'), 5000);
      window.location.href = `https://wa.me/919664743159?text=${encodeURIComponent(text)}`;
    } catch {
      setState('failed');
    }
  };

  if (state === 'done') {
    return (
      <div className={s.done} role="status">
        <h3>We got your request</h3>
        <p>We will check your details and reply within 1 working day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={s.form}>
      <div className={s.cells}>
        <div><label htmlFor="ef-name">Your name (must fill)</label><input id="ef-name" name="name" value={data.name} onChange={input} required autoComplete="name" /></div>
        <div><label htmlFor="ef-company">Company</label><input id="ef-company" name="company" value={data.company} onChange={input} autoComplete="organization" /></div>
        <div><label htmlFor="ef-phone">Phone</label><input id="ef-phone" type="tel" name="phone" value={data.phone} onChange={input} autoComplete="tel" /></div>
        <div><label htmlFor="ef-email">Email (must fill)</label><input id="ef-email" type="email" name="email" value={data.email} onChange={input} required autoComplete="email" /></div>
        <div className={s.wide}>
          <label htmlFor="ef-challenge">What do you need help with?</label>
          <select id="ef-challenge" name="challenge" value={data.challenge} onChange={input}>{challenges.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        </div>
        <div className={s.wide}><label htmlFor="ef-message">Tell us your problem in a few words</label><textarea id="ef-message" name="message" rows="4" value={data.message} onChange={input} /></div>
        <div className={s.wide}><label htmlFor="ef-captcha">To stop spam, please add these numbers: {captcha.a} + {captcha.b}</label><input id="ef-captcha" inputMode="numeric" value={answer} onChange={(e) => setAnswer(e.target.value)} required autoComplete="off" /></div>
      </div>
      <input type="text" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] w-px h-px opacity-0" />
      {state === 'wrong' && <p role="alert" className={s.error}>This answer is wrong. Please add the new numbers.</p>}
      {state === 'failed' && <p role="alert" className={s.error}>Your request was not sent. Please try again, or email us at <a href="mailto:vpinformatics365@gmail.com">vpinformatics365@gmail.com</a>.</p>}
      <div className={s.send}>
        <button type="submit" disabled={state === 'sending'} className={s.button}>{state === 'sending' ? 'Sending…' : 'Send my request'}</button>
        <p>After you send, WhatsApp opens with your details.</p>
      </div>
      <p className={s.links}><a href="https://wa.me/919664743159?text=Hi%2C%20I%27d%20like%20to%20schedule%20a%20strategy%20consultation." target="_blank" rel="noopener noreferrer">Book a meeting on WhatsApp</a></p>
    </form>
  );
}
