import { Manrope, Sora } from 'next/font/google';
import './globals.css';
import { siteUrl, orgData } from '../components/siteData';
import Analytics from '../components/Analytics';
import ChatWidget from '../components/ChatWidget';
import WhatsAppButton from '../components/WhatsAppButton';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});
const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sora',
  display: 'swap',
});

const title = `Manufacturing Software Company in India | ${orgData.name}`;
const description = 'VP Informatics builds custom software for manufacturers: production planning, stock, quality, dispatch, and machine monitoring that works with your ERP.';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: '%s | VP Informatics',
  },
  description,
  keywords: [
    'manufacturing software',
    'ERP gap assessment',
    'industrial IoT',
    'production planning software',
    'factory automation',
    'inventory management software',
    'dispatch management system',
    'quality control software',
    'manufacturing execution system',
    'custom software for manufacturers',
  ],
  authors: [{ name: orgData.name, url: siteUrl }],
  creator: orgData.name,
  publisher: orgData.name,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: orgData.name,
    title,
    description,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${sora.variable}`}>
      <body className="bg-white text-slate-800 antialiased selection:bg-red-100 selection:text-red-900">
        {children}
        <WhatsAppButton />
        <ChatWidget />
        <Analytics />
      </body>
    </html>
  );
}
