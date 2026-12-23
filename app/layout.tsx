import type { Metadata } from 'next';
import { Barlow_Condensed, Manrope } from 'next/font/google';

import './globals.css';
import './footer.css';

import Analytics from '@/components/shared/Analytics';
import FunnelTracker from '@/components/shared/FunnelTracker';
import MetaPixel from '@/components/shared/MetaPixel';

/* ₹ (U+20B9) is in Google's latin-ext subset, not latin, so both are loaded.
   The display face has no metric fallback of its own: any glyph it lacks
   falls straight through to Manrope (next in --fh), which carries ₹.
   Variables go on <html>: the tokens that read them are declared on :root. */
const display = Barlow_Condensed({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
  adjustFontFallback: false,
});

const textFont = Manrope({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'The Last Restart™ | The 1-on-1 Permanent Physique Strategy Call with Sandesh Soans',
  description:
    'Lose Up To 10–25 Kgs in 90 Days. Then Never Restart Again! The Permanent Physique Method for working men who travel, work late, eat out, and never have a fixed schedule.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${textFont.variable}`}>
      <body>
        {children}
        {/* Each renders nothing without its env id. MetaPixel captures
            attribution ABOVE its own pixel guard, on every page. */}
        <MetaPixel />
        <Analytics />
        <FunnelTracker />
      </body>
    </html>
  );
}
