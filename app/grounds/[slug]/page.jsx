import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ExternalLink, MapPin, Users } from 'lucide-react';
import STADIUMS, { bySlug, TOTAL } from '@/lib/stadiums';
import { SITE_URL } from '@/lib/site';
import { VisitedProvider } from '@/components/VisitedProvider';
import VisitToggle from '@/components/VisitToggle';
import ShareRow from '@/components/ShareRow';
import GroundMap from '@/components/GroundMap';

export function generateStaticParams() {
  return STADIUMS.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const g = bySlug(params.slug);
  if (!g) return { title: 'Ground not found' };
  const clubs = g.clubs.length ? ` Home of ${g.clubs.join(', ')}.` : '';
  return {
    title: `${g.name}, ${g.city}`,
    description: `${g.name} in ${g.city}, ${g.governorate}: ${g.capacity.toLocaleString('en-GB')} seats${g.opened ? `, opened ${g.opened}` : ''}.${clubs} Mark it visited on Egypt Groundhopper.`,
    alternates: { canonical: `${SITE_URL}/grounds/${g.slug}` },
    openGraph: {
      title: `${g.name} · Egypt Groundhopper`,
      description: g.note,
      url: `${SITE_URL}/grounds/${g.slug}`,
      images: g.photo ? [{ url: g.photo.src, alt: g.name }] : undefined,
    },
  };
}

export default function GroundPage({ params }) {
  const g = bySlug(params.slug);
  if (!g) notFound();
  const idx = STADIUMS.findIndex((s) => s.slug === g.slug);
  const prev = STADIUMS[(idx - 1 + TOTAL) % TOTAL];
  const next = STADIUMS[(idx + 1) % TOTAL];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'StadiumOrArena',
    name: g.name,
    url: `${SITE_URL}/grounds/${g.slug}`,
    description: g.note,
    maximumAttendeeCapacity: g.capacity,
    address: {
      '@type': 'PostalAddress',
      addressLocality: g.city,
      addressRegion: g.governorate,
      addressCountry: 'EG',
    },
    geo: { '@type': 'GeoCoordinates', latitude: g.lat, longitude: g.lon },
    ...(g.photo ? { image: `${SITE_URL}${g.photo.src}` } : {}),
  };

  return (
    <VisitedProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="wrap section" style={{ maxWidth: 900 }}>
        <p className="small muted" style={{ marginTop: 0 }}>
          <Link href="/" className="row-flex" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
            <ArrowLeft size={14} strokeWidth={2.4} /> All grounds
          </Link>
        </p>

        <div className="detail-hero">
          {g.photo ? (
            <Image
              src={g.photo.src}
              alt={g.name}
              width={1600}
              height={900}
              sizes="(max-width: 900px) 100vw, 900px"
              priority
              style={{ width: '100%', height: 'auto', maxHeight: 420, objectFit: 'cover' }}
            />
          ) : (
            <div style={{ height: 260, display: 'grid', placeItems: 'center', color: '#6c7f9f' }}>
              No free-licensed photo for this ground yet
            </div>
          )}
          {g.photo && (
            <span className="credit">
              Photo: {g.photo.credit} · {g.photo.license} ·{' '}
              <a href={g.photo.page} target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>
            </span>
          )}
        </div>

        <h1 className="detail-title">{g.name}</h1>
        <div className="detail-sub">
          <span className="row-flex" style={{ gap: 6 }}>
            <MapPin size={15} strokeWidth={2.2} aria-hidden="true" />{' '}
            {g.city === g.governorate ? g.city : `${g.city}, ${g.governorate}`}
          </span>
          <span className="row-flex" style={{ gap: 6 }}>
            <Users size={15} strokeWidth={2.2} aria-hidden="true" /> {g.capacity.toLocaleString('en-GB')} seats
          </span>
          <span className="small">{g.nameAr}</span>
        </div>

        <div className="facts">
          <div className="fact">
            <span>Capacity</span>
            <b className="mono">{g.capacity.toLocaleString('en-GB')}</b>
          </div>
          <div className="fact">
            <span>Opened</span>
            <b>{g.opened || '—'}</b>
          </div>
          <div className="fact">
            <span>Governorate</span>
            <b style={{ fontSize: 15 }}>{g.governorate}</b>
          </div>
          <div className="fact">
            <span>Home of</span>
            <b style={{ fontSize: 15 }}>{g.clubs.length ? g.clubs.join(', ') : '—'}</b>
          </div>
        </div>

        <div className="prose">
          <p>{g.note}</p>
        </div>

        <div className="row-flex" style={{ margin: '18px 0 26px' }}>
          <VisitToggle slug={g.slug} name={g.name} size="lg" />
          <ShareRow />
        </div>

        {g.approx && (
          <p className="callout" style={{ marginBottom: 20 }}>
            The pin for this ground is placed at city level rather than the exact stand, so treat the map location
            as approximate.
          </p>
        )}

        <GroundMap ground={g} />

        <div className="row-flex" style={{ marginTop: 18 }}>
          <a
            className="btn btn-sm btn-ghost"
            href={`https://www.google.com/maps/search/?api=1&query=${g.lat},${g.lon}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink size={14} strokeWidth={2.4} /> Open in Google Maps
          </a>
          <a
            className="btn btn-sm btn-ghost"
            href={`https://www.openstreetmap.org/?mlat=${g.lat}&mlon=${g.lon}#map=15/${g.lat}/${g.lon}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink size={14} strokeWidth={2.4} /> OpenStreetMap
          </a>
        </div>

        <nav className="row-flex" style={{ marginTop: 34, justifyContent: 'space-between', gap: 12 }} aria-label="More grounds">
          <Link className="btn btn-sm btn-ghost" href={`/grounds/${prev.slug}`}>
            <ArrowLeft size={14} strokeWidth={2.4} /> {prev.name}
          </Link>
          <Link className="btn btn-sm btn-ghost" href={`/grounds/${next.slug}`}>
            {next.name} <ArrowRight size={14} strokeWidth={2.4} />
          </Link>
        </nav>
      </article>
    </VisitedProvider>
  );
}
