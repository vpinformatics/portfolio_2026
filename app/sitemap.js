import { siteUrl, caseStudies, products } from '../components/siteData';

export default function sitemap() {
  const now = new Date();
  return [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/privacy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    ...['/custom-software-solutions', '/technical-overview'].map((page) => ({
      url: `${siteUrl}${page}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    })),
    {
      url: `${siteUrl}/case-studies`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...caseStudies.map((c) => ({
      url: `${siteUrl}/case-studies/${c.id}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    })),
    {
      url: `${siteUrl}/products`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...products.map((p) => ({
      url: `${siteUrl}/products/${p.id}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
    ...['', '/features', '/faq'].map((page) => ({
      url: `${siteUrl}/dayspark${page}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    })),
  ];
}
