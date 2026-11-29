import Link from 'next/link';
import { ArrowRight, MapPinned, Trophy } from 'lucide-react';
import STADIUMS, { TOTAL, TOTAL_CAPACITY } from '@/lib/stadiums';
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from '@/lib/site';
import { VisitedProvider } from '@/components/VisitedProvider';
import GroundsExplorer from '@/components/GroundsExplorer';

const GOVS = Array.from(new Set(STADIUMS.map((s) => s.governorate)));
const OLDEST = STADIUMS.filter((s) => s.opened).sort((a, b) => a.opened - b.opened)[0];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  about: {
    '@type': 'ItemList',
    numberOfItems: TOTAL,
    itemListElement: STADIUMS.slice(0, 10).map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'StadiumOrArena',
        name: s.name,
        url: `${SITE_URL}/grounds/${s.slug}`,
        address: { '@type': 'PostalAddress', addressLocality: s.city, addressRegion: s.governorate, addressCountry: 'EG' },
      },
    })),
  },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="wrap hero">
        <div>
          <span className="eyebrow">
            <MapPinned size={13} strokeWidth={2.6} aria-hidden="true" /> {TOTAL} grounds · {GOVS.length} governorates
          </span>
          <h1>
            Every ground in Egypt.<br />
            <em>Tick them off.</em>
          </h1>
          <p className="lede">
            From the 93,940 seats of Misr Stadium to the 3,000 of Al Ahly&apos;s 1917 training pitch: a map and
            checklist of Egypt&apos;s biggest football grounds. Mark the ones you&apos;ve stood in, see what&apos;s left,
            and share your record.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#progress">
              Start the checklist <ArrowRight size={16} strokeWidth={2.6} aria-hidden="true" />
            </a>
            <Link className="btn" href="/checklist">The full list</Link>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <b>{TOTAL}</b>
            <span>Grounds mapped</span>
          </div>
          <div className="stat">
            <b>{GOVS.length}</b>
            <span>Governorates</span>
          </div>
          <div className="stat">
            <b>{(TOTAL_CAPACITY / 1_000_000).toFixed(2)}m</b>
            <span>Seats in total</span>
          </div>
          <div className="stat">
            <b>{OLDEST.opened}</b>
            <span>Oldest ground</span>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <VisitedProvider>
          <GroundsExplorer />
        </VisitedProvider>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <div>
            <h2>How it works</h2>
            <p>Three taps, no account, nothing to install.</p>
          </div>
        </div>
        <div className="grid">
          <div className="stat">
            <b><Trophy size={20} strokeWidth={2.4} aria-hidden="true" /></b>
            <span>1 · Find a ground</span>
            <p className="small muted" style={{ margin: '8px 0 0' }}>
              Filter by governorate, or search for a club like Al Ahly, Zamalek or Ismaily.
            </p>
          </div>
          <div className="stat">
            <b><MapPinned size={20} strokeWidth={2.4} aria-hidden="true" /></b>
            <span>2 · Mark it visited</span>
            <p className="small muted" style={{ margin: '8px 0 0' }}>
              Tap “I was there”. The map turns green and your count goes up. Saved in your browser only.
            </p>
          </div>
          <div className="stat">
            <b><ArrowRight size={20} strokeWidth={2.4} aria-hidden="true" /></b>
            <span>3 · Share the record</span>
            <p className="small muted" style={{ margin: '8px 0 0' }}>
              Get a link with your grounds encoded, so friends can see your map and compare theirs.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
