import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import SvgIcon from '../../components/SvgIcon';
import { products, siteUrl, socialImages, websitePrice } from '../../components/siteData';

const title = 'WhatsApp CRM, Websites & Business Software';
const socialTitle = `${title} | VP Informatics`;
const description = `See our products: WhatsApp CRM for sales and support, business websites for ${websitePrice}, custom business software, and DaySpark, our free Android alarm app.`;

export const metadata = {
  title,
  description,
  alternates: { canonical: '/products' },
  openGraph: { type: 'website', siteName: 'VP Informatics', url: `${siteUrl}/products`, title: socialTitle, description, images: socialImages },
  twitter: { card: 'summary_large_image', title: socialTitle, description, images: socialImages },
};

export default function ProductsIndexPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${siteUrl}/products` },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SiteHeader />
      <main className="pt-32 pb-24 px-4">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs font-bold uppercase tracking-widest text-slate-400">
            <a href="/" className="hover:text-red-600">Home</a>
            <span className="mx-2">/</span>
            <span className="text-slate-600">Products</span>
          </nav>

          <div className="max-w-3xl mb-16">
            <span className="text-red-600 font-extrabold text-xs uppercase tracking-[0.22em] mb-3 block">Products</span>
            <h1 className="text-3xl md:text-5xl font-black text-slate-950 mb-5">WhatsApp CRM & Customized Software.</h1>
            <p className="text-slate-600 text-base md:text-lg font-medium">Beyond manufacturing case studies, these are the two ways we work with businesses directly — a ready-to-run WhatsApp CRM, and websites plus custom software built around your workflow, in any industry. We also make an app of our own: DaySpark.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {products.map((p) => (
              <div key={p.id} className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm hover:shadow-xl hover:border-red-200 transition-all h-full flex flex-col">
                <div className="flex-grow">
                  <div className="text-[10px] font-black uppercase tracking-[0.22em] text-red-600 mb-3">{p.kicker}</div>
                  <h2 className="text-2xl font-black text-slate-950 mb-3">{p.label}</h2>
                  <p className="text-sm font-bold text-slate-600 leading-relaxed mb-5">{p.summary}</p>
                  <div className="bg-slate-950 text-white rounded-2xl p-5 mb-6">
                    <div className="text-[10px] font-black uppercase tracking-widest text-red-300 mb-2">Outcome</div>
                    <div className="text-xl font-black">{p.outcome}</div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {p.perfectFor.slice(0, 4).map((x) => (
                      <span key={x} className="bg-slate-50 border border-slate-100 rounded-full px-3 py-1.5 text-xs font-black text-slate-700">{x}</span>
                    ))}
                  </div>
                </div>
                <a href={`/products/${p.id}`} className="mt-6 inline-flex items-center justify-center bg-red-600 text-white px-5 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-950 transition-all">
                  View Details <SvgIcon name="ArrowRight" className="w-4 h-4 ml-2" />
                </a>
              </div>
            ))}

            {/* Our own app. Its pages are plain HTML in public/dayspark, so it is not in `products`. */}
            <div className="md:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-red-200 transition-all overflow-hidden grid lg:grid-cols-2 lg:gap-8">
              <div className="p-7 flex flex-col items-start">
                <div className="text-[10px] font-black uppercase tracking-[0.22em] text-red-600 mb-3">Free Android App</div>
                <h2 className="text-2xl font-black text-slate-950 mb-3">DaySpark</h2>
                <p className="text-sm font-bold text-slate-600 leading-relaxed mb-5">Alarms, reminders, timers and counters for your whole day, in one app. No ads, no sign-up, and it works offline.</p>
                <div className="bg-slate-950 text-white rounded-2xl p-5 mb-6 w-full">
                  <div className="text-[10px] font-black uppercase tracking-widest text-red-300 mb-2">Outcome</div>
                  <div className="text-xl font-black">Alarms That Ring, Even On Silent</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Alarms', 'Birthday Reminders', 'Several Timers', 'Habit Counters'].map((x) => (
                    <span key={x} className="bg-slate-50 border border-slate-100 rounded-full px-3 py-1.5 text-xs font-black text-slate-700">{x}</span>
                  ))}
                </div>
                <a href="/dayspark" className="mt-6 w-full lg:w-auto inline-flex items-center justify-center bg-red-600 text-white px-5 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-950 transition-all">
                  See DaySpark <SvgIcon name="ArrowRight" className="w-4 h-4 ml-2" />
                </a>
                <p className="mt-4 text-xs font-bold text-slate-500">Coming soon to Google Play</p>
              </div>
              <div className="relative h-72 lg:h-auto overflow-hidden bg-slate-100">
                <div className="absolute inset-x-0 top-8 flex justify-center gap-4 px-6">
                  {[
                    ['home', 'DaySpark alarms screen with the next alarm at 6:30 AM', 'mt-10'],
                    ['ring', 'DaySpark alarm ringing, with Snooze and Dismiss', ''],
                    ['counters', 'DaySpark counters for water, push-ups and pages read', 'mt-10'],
                  ].map(([name, alt, drop]) => (
                    <img key={name} src={`/dayspark/screens/${name}.webp`} alt={alt} width="720" height="1600" loading="lazy" className={`${drop} flex-1 min-w-0 max-w-[180px] h-auto self-start rounded-2xl border-4 border-slate-950 shadow-lg`} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
