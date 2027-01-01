import NewHome, { newHomeFaq } from '../../components/NewHome';
import { logoUrl, orgData, siteUrl, socialImages } from '../../components/siteData';

const path = '/custom-software-solutions';
const title = 'Custom Software for Manufacturers in India';
const socialTitle = `${title} | VP Informatics`;
const description = 'Custom software that connects orders, planning, stock, quality, and dispatch. It works with your present ERP. Get your process checked by VP Informatics.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: 'website', siteName: 'VP Informatics', url: `${siteUrl}${path}`, title: socialTitle, description, images: socialImages },
  twitter: { card: 'summary_large_image', title: socialTitle, description, images: socialImages },
};

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: title,
  serviceType: 'Custom software development',
  description,
  url: `${siteUrl}${path}`,
  areaServed: { '@type': 'Country', name: 'India' },
  provider: {
    '@type': 'ProfessionalService',
    name: orgData.name,
    url: orgData.url,
    email: orgData.email,
    telephone: '+91 96647 43159',
    logo: logoUrl,
    image: logoUrl,
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: newHomeFaq.map(([question, answer]) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

export default function CustomSoftwareSolutionsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <NewHome />
    </>
  );
}
