import type { Metadata } from 'next';
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
} from 'next/font/google';
import { GrainOverlay } from '@/components/effects/GrainOverlay';
import { ScrollProgress } from '@/components/effects/ScrollProgress';
import { Cursor } from '@/components/layout/Cursor';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
});

const instrument = Instrument_Serif({
  subsets: ['latin'],
  display: 'swap',
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-editorial',
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'SODA · Uluwatu',
  description:
    'SODA Cafe — Jimbaran, Uluwatu, Bali. Brunch, coffee, dinner, cocktails. Stay fizzy.',
  metadataBase: new URL('https://soda.bali'),
  openGraph: {
    title: 'SODA · Uluwatu',
    description: 'Brunch, coffee, dinner, cocktails. Stay fizzy.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const fontVars = `${bricolage.variable} ${instrument.variable} ${inter.variable} ${jetbrains.variable}`;
  return (
    <html lang="en" className={fontVars}>
      <body>
        <GrainOverlay />
        <ScrollProgress />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
