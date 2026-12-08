import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Tracking from './components/Tracking';
import './globals.css';
import { withBase } from '@/lib/base';

// Self hosted so the page never waits on a font CDN, the same faces as pantherpatch.com:
// Host Grotesk for the uppercase display headings, Outfit for body text, buttons and the wordmark.
// The CSS variable names are kept from the template.
const display = localFont({ src: './fonts/host-grotesk-latin.woff2', weight: '400 500', variable: '--font-archivo', display: 'swap' });
const body = localFont({ src: './fonts/outfit-latin.woff2', weight: '400 900', variable: '--font-dm', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Panther Patch, Get a Free Quote',
  description:
    'Factory direct custom patches: embroidered, woven, PVC, UV PVC, chenille, printed and leather. From 25 pieces, a free Digital Mockup in 24 hours and a real Production Proof before we make the rest.',
  icons: { icon: withBase('/assets/logo-160.webp') },
  openGraph: { title: 'Panther Patch, Get a Free Quote', images: [withBase('/assets/logo-og.png')] },
};

export const viewport: Viewport = { themeColor: '#0A0A0B', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      style={
        {
          '--img-bg-light': `url(${withBase('/assets/bg-pattern-light.svg')})`,
          '--img-bg-dark': `url(${withBase('/assets/bg-pattern-dark.svg')})`,
          '--img-icons': `url(${withBase('/assets/icons-3d-sprite.svg')})`,
        } as React.CSSProperties
      }
    >
      <body>
        {children}
        <Tracking />
      </body>
    </html>
  );
}
