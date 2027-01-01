import App from '../components/App';
import { faqData, businessCards } from '../components/liveHomeData';
import { businessId, orgData, logoUrl, siteUrl } from '../components/siteData';

export default function Page() {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': businessId,
    name: orgData.name,
    legalName: orgData.legalName,
    description: orgData.description,
    url: orgData.url,
    email: orgData.email,
    logo: logoUrl,
    image: logoUrl,
    areaServed: 'IN',
    knowsAbout: [
      'Manufacturing Software',
      'ERP Gap Assessment',
      'Industrial IoT',
      'Production Planning',
      'Inventory Management',
      'Dispatch Automation',
      'Quality Control Systems',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Manufacturing Software Solutions',
      itemListElement: businessCards.map((card) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: card.title,
          description: card.solution,
          provider: { '@type': 'ProfessionalService', name: orgData.name },
        },
      })),
    },
  };

  // Tells Google which name to show for the whole site.
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: orgData.name,
    url: siteUrl,
    publisher: { '@id': businessId },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <App />
    </>
  );
}
