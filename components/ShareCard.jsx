'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import STADIUMS, { TOTAL } from '@/lib/stadiums';
import { decodeVisited, shareText, shareUrl } from '@/lib/share';
import { useVisited } from './VisitedProvider';

export default function ShareCard() {
  const params = useSearchParams();
  const { visited } = useVisited();
  const [copied, setCopied] = useState(false);

  const raw = params.get('v');
  const urlSlugs = useMemo(() => decodeVisited(raw, STADIUMS.map((s) => s.slug)), [raw]);
  const isShared = raw !== null && raw !== '';
  const list = isShared ? urlSlugs : visited;
  const count = list.length;
  const pct = Math.round((count / TOTAL) * 100);
  const done = STADIUMS.filter((s) => list.includes(s.slug));
  const missing = STADIUMS.filter((s) => !list.includes(s.slug));

  async function copy() {
    const url = shareUrl(list);
    try {
      await navigator.clipboard.writeText(`${shareText(count, TOTAL)} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copy this link', url);
    }
  }

  const text = shareText(count, TOTAL);
  const url = shareUrl(list);

  return (
    <div className="stack" style={{ gap: 18 }}>
      <div
        className="progress-card"
        style={{ display: 'block', padding: '26px 22px', textAlign: 'left' }}
      >
        <p className="card-kicker" style={{ margin: 0 }}>Egypt Groundhopper · my record</p>
        <h1 style={{ fontSize: 'clamp(34px, 7vw, 56px)', margin: '8px 0 0' }}>
          {count} <span style={{ color: '#93a4c4', fontSize: '0.55em' }}>of {TOTAL} grounds</span>
        </h1>
        <div
          style={{
            height: 10, borderRadius: 999, background: '#12203a', margin: '16px 0 10px', overflow: 'hidden',
          }}
          role="img"
          aria-label={`${pct} percent complete`}
        >
          <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg,#1a9b47,#2ee66b)' }} />
        </div>
        <p className="muted" style={{ margin: 0 }}>{pct}% complete{count === TOTAL ? ' · every ground. Respect.' : ''}</p>
      </div>

      {done.length > 0 && (
        <div>
          <h2 style={{ fontSize: 20, marginBottom: 10 }}>Ticked off</h2>
          <div className="badges">
            {done.map((g) => (
              <Link className="badge" href={`/grounds/${g.slug}`} key={g.slug}>
                <Check size={13} strokeWidth={3} /> {g.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      {missing.length > 0 && (
        <div>
          <h2 style={{ fontSize: 20, marginBottom: 10 }}>Still to go</h2>
          <div className="badges">
            {missing.map((g) => (
              <Link className="badge miss" href={`/grounds/${g.slug}`} key={g.slug}>{g.name}</Link>
            ))}
          </div>
        </div>
      )}

      <div className="row-flex">
        <button type="button" className="btn btn-primary" onClick={copy}>
          {copied ? <Check size={16} strokeWidth={3} /> : <Copy size={16} strokeWidth={2.4} />}
          {copied ? 'Link copied' : 'Copy share link'}
        </button>
        <a
          className="btn"
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Share2 size={16} strokeWidth={2.4} /> Share on X
        </a>
        <a
          className="btn"
          href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
        {!isShared && <Link className="btn btn-ghost" href="/">Back to the map</Link>}
      </div>

      {isShared && (
        <p className="callout">
          You are looking at someone else&apos;s record from a shared link. Tick your own grounds on the{' '}
          <Link href="/" style={{ textDecoration: 'underline' }}>map</Link> and this page will show yours.
        </p>
      )}
    </div>
  );
}
