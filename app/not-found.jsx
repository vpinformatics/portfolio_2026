import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

// Without `robots` and `alternates` here, this page would take "index" and the home page's canonical address from the layout.
export const metadata = {
  title: 'Page Not Found',
  description: 'This page could not be found. Go to our products, case studies, or contact form.',
  robots: { index: false, follow: true },
  alternates: {},
};

const links = [
  ['/', 'Home', 'What we do for factories and growing businesses'],
  ['/products', 'Products', 'WhatsApp CRM, business websites, and our Android app'],
  ['/case-studies', 'Case studies', 'Problems we solved in printing, PCB, textile, and more'],
  ['/custom-software-solutions', 'Custom software', 'How we connect orders, planning, stock, and dispatch'],
  ['/#contact', 'Contact us', 'Tell us what you need and we will reply'],
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <SiteHeader />
      <main className="pt-32 pb-24 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-black text-slate-950 mb-5">We could not find this page</h1>
          <p className="text-slate-600 text-base md:text-lg font-medium mb-10">The address may have a typing mistake, or the page may have moved. One of these may help:</p>
          <ul className="border-t border-slate-200">
            {links.map(([href, label, text]) => (
              <li key={href} className="border-b border-slate-200">
                <a href={href} className="group block py-5">
                  <span className="block text-lg font-black text-slate-950 group-hover:text-red-600 transition-colors">{label}</span>
                  <span className="block text-slate-600 font-medium">{text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
