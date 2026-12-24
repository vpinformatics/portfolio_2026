import { Barlow, IBM_Plex_Sans } from 'next/font/google';

export const barlow = Barlow({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-barlow', display: 'swap' });
export const plex = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex', display: 'swap' });
