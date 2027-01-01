import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/SiteHeader';
import SiteFooter from '../../../components/SiteFooter';
import CaseStudyArticle from '../../../components/CaseStudyArticle';
import { businessRef, caseStudies, getCaseStudy, siteUrl, socialImages } from '../../../components/siteData';

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.id }));
}

// Any other address gets the 404 page (app/not-found.jsx), complete in the HTML.
export const dynamicParams = false;

export function generateMetadata({ params }) {
  const project = getCaseStudy(params.slug);
  if (!project) return {};

  const title = project.metaTitle || `${project.title} — Case Study`;
  const socialTitle = `${title} | VP Informatics`;
  const description = project.metaDescription || `${project.outcome}. ${project.intro}`;
  const url = `${siteUrl}/case-studies/${project.id}`;

  return {
    title,
    description,
    alternates: { canonical: `/case-studies/${project.id}` },
    openGraph: {
      type: 'article',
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

export default function CaseStudyPage({ params }) {
  const project = getCaseStudy(params.slug);
  if (!project) notFound();

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Case Studies', item: `${siteUrl}/case-studies` },
      { '@type': 'ListItem', position: 3, name: project.label, item: `${siteUrl}/case-studies/${project.id}` },
    ],
  };

  // No dates here, because the page does not show any. Add datePublished and dateModified once it does.
  const url = `${siteUrl}/case-studies/${project.id}`;
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: project.title,
    description: project.intro,
    articleSection: 'Case Studies',
    about: project.label,
    image: `${siteUrl}${socialImages[0].url}`,
    mainEntityOfPage: url,
    inLanguage: 'en',
    author: businessRef,
    publisher: businessRef,
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <SiteHeader />
      <main className="pt-32 pb-24 px-4">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs font-bold uppercase tracking-widest text-slate-400">
            <a href="/" className="hover:text-red-600">Home</a>
            <span className="mx-2">/</span>
            <a href="/case-studies" className="hover:text-red-600">Case Studies</a>
            <span className="mx-2">/</span>
            <span className="text-slate-600">{project.label}</span>
          </nav>
          <CaseStudyArticle project={project} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
