import './globals.css';
import Link from 'next/link';
import { Inter, Space_Grotesk } from 'next/font/google';
import { MapPin } from 'lucide-react';
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from '@/lib/site';

const sans = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });
const display = Space_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-display' });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — every Egyptian football ground, checked off`,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ['Egypt stadiums', 'football grounds Egypt', 'groundhopping', 'Egyptian Premier League', 'stadium map', 'Cairo International Stadium'],
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — every Egyptian football ground, checked off`,
    description: SITE_DESCRIPTION,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — every Egyptian football ground, checked off`,
    description: SITE_DESCRIPTION,
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/icon.svg' },
};

export const viewport = {
  themeColor: '#060a13',
  width: 'device-width',
  initialScale: 1,
};

const NAV = [
  { href: '/', label: 'Map' },
  { href: '/checklist', label: 'Checklist' },
  { href: '/about', label: 'About' },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <header className="site-header">
          <div className="wrap">
            <Link href="/" className="brand" aria-label={`${SITE_NAME} home`}>
              <span className="brand-mark" aria-hidden="true"><MapPin size={18} strokeWidth={2.4} /></span>
              <span>
                Egypt Groundhopper
                <small>33 grounds · one map</small>
              </span>
            </Link>
            <nav className="nav" aria-label="Main">
              {NAV.map((item) => (
                <Link key={item.href} href={item.href}>{item.label}</Link>
              ))}
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="site-footer">
          <div className="wrap">
            <p style={{ margin: 0 }}>
              Built by <strong>TacticPulse</strong>. Ground data from Wikipedia, photos from Wikimedia Commons
              (credited per ground), map tiles © OpenStreetMap contributors.
            </p>
            <p style={{ margin: 0 }}>
              <Link href="/about">About &amp; credits</Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
