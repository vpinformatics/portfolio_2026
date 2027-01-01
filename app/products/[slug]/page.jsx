import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/SiteHeader';
import SiteFooter from '../../../components/SiteFooter';
import ProductArticle from '../../../components/ProductArticle';
import { businessRef, products, getProduct, siteUrl, socialImages } from '../../../components/siteData';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.id }));
}

// Any other address gets the 404 page (app/not-found.jsx), complete in the HTML.
export const dynamicParams = false;

export function generateMetadata({ params }) {
  const product = getProduct(params.slug);
  if (!product) return {};

  const title = product.metaTitle || product.label;
  const socialTitle = `${title} | VP Informatics`;
  const description = product.metaDescription || `${product.outcome}. ${product.intro}`;
  const url = `${siteUrl}/products/${product.id}`;

  return {
    title,
    description,
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      type: 'website',
      siteName: 'VP Informatics',
      url,
      title: socialTitle,
      description,
      images: socialImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: socialImages,
    },
  };
}

export default function ProductPage({ params }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${siteUrl}/products` },
      { '@type': 'ListItem', position: 3, name: product.label, item: `${siteUrl}/products/${product.id}` },
    ],
  };

  // `Service`, not `SoftwareApplication` or `Product`: Google reports those as errors without reviews.
  const url = `${siteUrl}/products/${product.id}`;
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: product.label,
    serviceType: product.label,
    description: product.intro,
    url,
    image: `${siteUrl}${socialImages[0].url}`,
    provider: businessRef,
    audience: product.perfectFor.map((name) => ({ '@type': 'Audience', audienceType: name })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: product.pricing ? `${product.label}: what is included` : `${product.label}: features`,
      itemListElement: (product.pricing ? product.pricing.includes.map((name) => ({ name })) : product.features.map((f) => ({ name: f.title, description: f.desc })))
        .map((item) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', ...item } })),
    },
    // The price comes from the text on the page, so the two cannot differ.
    ...(product.pricing && {
      offers: {
        '@type': 'Offer',
        name: product.pricing.name,
        description: product.pricing.priceNote,
        price: product.pricing.price.replace(/[^\d.]/g, ''),
        priceCurrency: 'INR',
        url,
      },
    }),
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <SiteHeader />
      <main className="pt-32 pb-24 px-4">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs font-bold uppercase tracking-widest text-slate-400">
            <a href="/" className="hover:text-red-600">Home</a>
            <span className="mx-2">/</span>
            <a href="/products" className="hover:text-red-600">Products</a>
            <span className="mx-2">/</span>
            <span className="text-slate-600">{product.label}</span>
          </nav>
          <ProductArticle product={product} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
