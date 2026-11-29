'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Check, MapPin, Ticket } from 'lucide-react';
import { useVisited } from './VisitedProvider';

export default function StadiumCard({ ground }) {
  const { visited, toggle, ready } = useVisited();
  const seen = visited.includes(ground.slug);

  return (
    <article className={`card${seen ? ' is-visited' : ''}`}>
      <Link href={`/grounds/${ground.slug}`} className="card-media" aria-label={`${ground.name} details`}>
        {ground.photo ? (
          <Image
            src={ground.photo.src}
            alt={ground.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1100px) 45vw, 360px"
            style={{ objectFit: 'cover' }}
          />
        ) : (
          <span className="fallback" aria-hidden="true">
            <Ticket size={30} strokeWidth={1.6} />
          </span>
        )}
      </Link>
      <div className="card-body">
        <span className="card-kicker">{ground.governorate}</span>
        <Link href={`/grounds/${ground.slug}`} className="card-title">{ground.name}</Link>
        <div className="card-meta">
          <span className="row-flex" style={{ gap: 4 }}>
            <MapPin size={13} strokeWidth={2.2} aria-hidden="true" /> {ground.city}
          </span>
          <span className="mono">{ground.capacity.toLocaleString('en-GB')} seats</span>
        </div>
        <div className="card-foot">
          <span className={`pill${seen ? ' visited' : ''}`}>{seen ? 'Visited' : ground.opened ? `Opened ${ground.opened}` : 'Ground'}</span>
          <button
            type="button"
            className="check"
            aria-pressed={ready ? seen : false}
            aria-label={seen ? `Mark ${ground.name} as not visited` : `Mark ${ground.name} as visited`}
            onClick={() => toggle(ground.slug)}
          >
            <Check size={14} strokeWidth={3} aria-hidden="true" />
            {seen ? 'Been there' : 'I was there'}
          </button>
        </div>
      </div>
    </article>
  );
}
