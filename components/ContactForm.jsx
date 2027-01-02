'use client';

import { useState, useEffect } from 'react';
import s from './home/home.module.css';
import { trackEvent } from '../lib/analytics';

const WEBHOOK_URL = 'https://automation.vpinformatics.in/webhook/ContactUsWeb';

// The first six values match the homepage form, so the automation behind the webhook sees the same names.
// The second value is what the visitor reads.
const challenges = [
  ['Production Planning', 'Production planning'],
  ['Inventory Visibility', 'Stock and material'],
  ['Quality Control', 'Quality check'],
  ['Dispatch Management', 'Dispatch'],
  ['ERP Limitations', 'Something our ERP cannot do'],
  ['Dependency On Key Personnel', 'Work depends on one person'],
  ['WhatsApp Sales And Support', 'Sales and support on WhatsApp'],
  ['Website Or Online Catalogue', 'Website or online catalogue'],
  ['Other', 'Other'],
];

const emptyForm = { name: '', company: '', phone: '', email: '', challenge: challenges[0][0], message: '' };
const newCaptcha = () => ({ a: Math.floor(Math.random() * 9) + 1, b: Math.floor(Math.random() * 9) + 1 });

/** A gap in the letter, with its label printed above it. */
function Blank({ id, label, wide, full, children }) {
  return <span className={`${s.blank} ${wide ? s.wide : ''} ${full ? s.full : ''}`}><label htmlFor={id}>{label}</label>{children}</span>;
}

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [whatsappUrl, setWhatsappUrl] = useState('');
  // Fixed first value, so the server and browser render the same sum.
  const [captcha, setCaptcha] = useState({ a: 1, b: 1 });
  const [answer, setAnswer] = useState('');
  const [answerWrong, setAnswerWrong] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  useEffect(() => { setCaptcha(newCaptcha()); }, []);

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (honeypot) return;
    if (Number(answer) !== captcha.a + captcha.b) {
      setAnswerWrong(true);
      setCaptcha(newCaptcha());
      setAnswer('');
      return;
    }
    setAnswerWrong(false);
    setStatus('sending');
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          source: 'Workflow Review Form',
          page_url: window.location.href,
          submitted_at: new Date().toISOString(),
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      trackEvent('generate_lead', { form_name: 'workflow_review' });
      const text = `Hi, I filled the form on your website.\nName: ${form.name}\nCompany: ${form.company}\nTopic: ${form.challenge}`;
      setWhatsappUrl(`https://wa.me/919664743159?text=${encodeURIComponent(text)}`);
      setStatus('sent');
    } catch {
      setStatus('failed');
      setCaptcha(newCaptcha());
      setAnswer('');
    }
  };

  // The link itself has no name in it, because Analytics records link addresses.
  const openWhatsapp = (e) => {
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  if (status === 'sent') {
    return (
      <div role="status" className={s.sent}>
        <h3>We got your letter</h3>
        <p>We will reply within 1 working day. If it is urgent, send us a WhatsApp message. Your details are already written in it.</p>
        <div className={s.knotEnd}><a href="https://wa.me/919664743159" target="_blank" rel="noopener noreferrer" className={s.button} onClick={openWhatsapp}>Continue on WhatsApp</a></div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={s.form}>
      <div className={s.letter}>
        <p className={s.sentence}>Hello VP Informatics,</p>
        <div className={s.sentence}>
          I am <Blank id="cf-name" label="Your name (required)"><input id="cf-name" name="name" autoComplete="name" required value={form.name} onChange={onChange} /></Blank>
          {' '}from <Blank id="cf-company" label="Company"><input id="cf-company" name="company" autoComplete="organization" value={form.company} onChange={onChange} /></Blank><span className={s.dotEnd}>.</span>
        </div>
        <div className={s.sentence}>
          We need help with <Blank id="cf-challenge" label="Choose one" wide><select id="cf-challenge" name="challenge" value={form.challenge} onChange={onChange}>
            {challenges.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select></Blank><span className={s.dotEnd}>.</span>
        </div>
        <div className={s.sentence}>
          <Blank id="cf-message" label="What is the problem today? What do you want instead?" full><textarea id="cf-message" name="message" rows="4" value={form.message} onChange={onChange} /></Blank>
        </div>
        <div className={s.sentence}>
          My email is <Blank id="cf-email" label="Email (required)" wide><input id="cf-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={onChange} /></Blank>
          {' '}and my phone is <Blank id="cf-phone" label="Phone or WhatsApp"><input id="cf-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={onChange} /></Blank><span className={s.dotEnd}>.</span>
        </div>
        <input type="text" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] w-px h-px opacity-0" />
        <div className={s.sum}>
          <label htmlFor="cf-captcha">To stop spam, please add: <span className={s.nowrap}>{captcha.a} + {captcha.b} =</span></label>
          <input id="cf-captcha" inputMode="numeric" autoComplete="off" required value={answer} onChange={(e) => setAnswer(e.target.value)} aria-invalid={answerWrong} aria-describedby={answerWrong ? 'cf-captcha-error' : undefined} />
        </div>
        {answerWrong && <p id="cf-captcha-error" role="alert" className={s.problem}>This answer is wrong. Please add the new numbers.</p>}
        {status === 'failed' && <p role="alert" className={s.problem}>Your letter was not sent. Check your internet and try again, or email vpinformatics365@gmail.com.</p>}
      </div>
      <div className={s.knotEnd}>
        <button type="submit" disabled={status === 'sending'} className={s.button}>{status === 'sending' ? 'Sending…' : 'Get your process checked'}</button>
      </div>
    </form>
  );
}
