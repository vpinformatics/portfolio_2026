import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import { orgData, siteUrl, socialImages } from '../../components/siteData';

const title = 'Privacy';
const socialTitle = `${title} | VP Informatics`;
const description = 'What VP Informatics collects when you visit this website, fill a form or use the chat, and how to ask us to delete it.';

export const metadata = {
  title,
  description,
  alternates: { canonical: '/privacy' },
  openGraph: { type: 'website', siteName: 'VP Informatics', url: `${siteUrl}/privacy`, title: socialTitle, description, images: socialImages },
  twitter: { card: 'summary_large_image', title: socialTitle, description, images: socialImages },
};

const sections = [
  ['When you fill a form', [
    'We receive what you write, for example your name, company, phone number, email and message. We also receive the page you were on and the time.',
    'We use these details to reply to you.',
    'After you send a form, we may open WhatsApp with a short message already written. Nothing is sent on WhatsApp until you press send.',
  ]],
  ['When you use the chat', [
    'We ask for your name and email. The mobile number is your choice.',
    'Your details and questions go to our server, and an automatic assistant answers them.',
    'Your browser keeps the chat, so you can see it when you come back.',
  ]],
  ['Google Analytics', [
    'We use Google Analytics to learn which pages people read and which buttons they use.',
    'Google Analytics uses cookies. Google receives the pages you visit, your rough location, and the type of device and browser.',
    'We do not send your name, email, phone number or message to Google Analytics.',
    'You can block cookies in your browser. The website will still work.',
  ]],
  ['Other storage in your browser', [
    'We remember if you chose the light or dark design.',
  ]],
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <SiteHeader />
      <main className="pt-32 pb-24 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-black text-slate-950 mb-5">Privacy</h1>
          <p className="text-slate-600 leading-relaxed">This page says what this website collects, and why.</p>

          {sections.map(([heading, lines]) => (
            <section key={heading} className="mt-10">
              <h2 className="text-xl font-black text-slate-950 mb-3">{heading}</h2>
              {lines.map((line) => <p key={line} className="text-slate-600 leading-relaxed mb-3">{line}</p>)}
            </section>
          ))}

          <section className="mt-10">
            <h2 className="text-xl font-black text-slate-950 mb-3">Questions, or delete your details</h2>
            <p className="text-slate-600 leading-relaxed">
              Write to us at <a href={`mailto:${orgData.email}`} className="text-red-600 font-bold underline">{orgData.email}</a>. You can ask what we have about you, or ask us to delete it.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
