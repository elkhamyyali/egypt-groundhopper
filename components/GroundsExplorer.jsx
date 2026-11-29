'use client';

import dynamic from 'next/dynamic';
import { useEffect, useMemo, useState } from 'react';
import { Check, RotateCcw, Search, Share2 } from 'lucide-react';
import STADIUMS, { TOTAL } from '@/lib/stadiums';
import { decodeVisited, shareText, shareUrl } from '@/lib/share';
import { useVisited } from './VisitedProvider';
import ProgressRing from './ProgressRing';
import StadiumCard from './StadiumCard';

const MapView = dynamic(() => import('./MapView'), {
  ssr: false,
  loading: () => (
    <div className="map-shell">
      <div className="map-canvas" style={{ display: 'grid', placeItems: 'center', color: '#6c7f9f' }}>Loading map…</div>
    </div>
  ),
});

const GOVS = Array.from(new Set(STADIUMS.map((s) => s.governorate))).sort();

export default function GroundsExplorer() {
  const { visited, ready, addMany, clear, count } = useVisited();
  const [q, setQ] = useState('');
  const [gov, setGov] = useState('all');
  const [status, setStatus] = useState('all');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const v = params.get('v');
    if (v) {
      const slugs = decodeVisited(v, STADIUMS.map((s) => s.slug));
      if (slugs.length) addMany(slugs);
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, [addMany]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return STADIUMS.filter((s) => {
      if (gov !== 'all' && s.governorate !== gov) return false;
      if (status === 'visited' && !visited.includes(s.slug)) return false;
      if (status === 'todo' && visited.includes(s.slug)) return false;
      if (!needle) return true;
      return (
        s.name.toLowerCase().includes(needle) ||
        s.city.toLowerCase().includes(needle) ||
        s.governorate.toLowerCase().includes(needle) ||
        s.clubs.some((c) => c.toLowerCase().includes(needle))
      );
    });
  }, [q, gov, status, visited]);

  async function copyShare() {
    const url = shareUrl(visited);
    try {
      await navigator.clipboard.writeText(`${shareText(count, TOTAL)} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copy your share link', url);
    }
  }

  const pct = Math.round((count / TOTAL) * 100);

  return (
    <div className="stack" style={{ gap: 22 }}>
      <div className="progress-card" id="progress">
        <div style={{ display: 'grid', placeItems: 'center' }}>
          <ProgressRing value={ready ? count : 0} total={TOTAL} />
        </div>
        <div className="progress-copy">
          <h3>
            {ready && count > 0 ? `${count} of ${TOTAL} grounds ticked off` : 'Start your groundhopping record'}
          </h3>
          <p>
            {ready && count > 0
              ? `${pct}% of Egypt's big grounds. ${count === TOTAL ? 'You absolute groundhopper.' : 'Keep going.'}`
              : 'Tap “I was there” on any ground below. Your record is saved in this browser and you can share it as a link.'}
          </p>
          <div className="progress-actions">
            <button type="button" className="btn btn-sm" onClick={copyShare}>
              {copied ? <Check size={15} strokeWidth={3} /> : <Share2 size={15} strokeWidth={2.4} />}
              {copied ? 'Link copied' : 'Share my record'}
            </button>
            <a className="btn btn-sm btn-ghost" href="/checklist">Open checklist</a>
            {ready && count > 0 && (
              <button type="button" className="btn btn-sm btn-ghost" onClick={clear}>
                <RotateCcw size={14} strokeWidth={2.4} /> Reset
              </button>
            )}
          </div>
        </div>
      </div>

      <MapView grounds={filtered} visited={visited} />

      <div>
        <div className="filters">
          <label className="search">
            <Search size={16} strokeWidth={2.2} aria-hidden="true" />
            <span className="sr-only">Search grounds</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search ground, city or club"
            />
          </label>
          <button type="button" className="chip" aria-pressed={status === 'all'} onClick={() => setStatus('all')}>All grounds</button>
          <button type="button" className="chip" aria-pressed={status === 'visited'} onClick={() => setStatus('visited')}>Visited</button>
          <button type="button" className="chip" aria-pressed={status === 'todo'} onClick={() => setStatus('todo')}>Still to go</button>
        </div>
        <div className="filters" style={{ marginTop: -6 }}>
          <button type="button" className="chip" aria-pressed={gov === 'all'} onClick={() => setGov('all')}>Everywhere</button>
          {GOVS.map((g) => (
            <button key={g} type="button" className="chip" aria-pressed={gov === g} onClick={() => setGov(g)}>{g}</button>
          ))}
        </div>

        <p className="small muted" style={{ margin: '10px 0 14px' }}>
          Showing {filtered.length} of {TOTAL} grounds
        </p>

        <div className="grid">
          {filtered.map((g) => (
            <StadiumCard key={g.slug} ground={g} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="muted" style={{ padding: '20px 0' }}>
            No grounds match that.{' '}
            <button type="button" className="btn btn-sm btn-ghost" onClick={() => { setQ(''); setGov('all'); setStatus('all'); }}>
              Clear filters
            </button>
          </p>
        )}
      </div>

      <noscript>
        <p className="muted">The checklist needs JavaScript. The full ground list is on the <a href="/checklist">checklist page</a>.</p>
      </noscript>
      <span hidden aria-live="polite">{copied ? 'Share link copied to clipboard' : ''}</span>
    </div>
  );
}
