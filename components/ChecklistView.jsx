'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Check, Printer, Share2 } from 'lucide-react';
import STADIUMS, { TOTAL } from '@/lib/stadiums';
import { decodeVisited, shareText, shareUrl } from '@/lib/share';
import { useVisited } from './VisitedProvider';
import ProgressRing from './ProgressRing';

export default function ChecklistView() {
  const { visited, toggle, ready, addMany, count } = useVisited();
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

  const groups = STADIUMS.reduce((acc, s) => {
    (acc[s.governorate] = acc[s.governorate] || []).push(s);
    return acc;
  }, {});
  const govs = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length || a.localeCompare(b));

  async function copy() {
    const url = shareUrl(visited);
    try {
      await navigator.clipboard.writeText(`${shareText(count, TOTAL)} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copy your share link', url);
    }
  }

  return (
    <div className="stack" style={{ gap: 20 }}>
      <div className="progress-card no-print">
        <div style={{ display: 'grid', placeItems: 'center' }}>
          <ProgressRing value={ready ? count : 0} total={TOTAL} />
        </div>
        <div className="progress-copy">
          <h3>{ready && count > 0 ? `${count} of ${TOTAL} ticked off` : 'Nothing ticked yet'}</h3>
          <p>Tick the grounds you have watched football in. Everything is stored on this device only.</p>
          <div className="progress-actions">
            <button type="button" className="btn btn-sm" onClick={copy}>
              <Share2 size={15} strokeWidth={2.4} /> {copied ? 'Link copied' : 'Share my record'}
            </button>
            <button type="button" className="btn btn-sm btn-ghost" onClick={() => window.print()}>
              <Printer size={15} strokeWidth={2.4} /> Print checklist
            </button>
          </div>
        </div>
      </div>

      {govs.map((gov) => {
        const list = groups[gov].sort((a, b) => b.capacity - a.capacity);
        const done = list.filter((s) => visited.includes(s.slug)).length;
        return (
          <section className="gov-block" key={gov}>
            <div className="gov-head">
              <h3>{gov}</h3>
              <span>{done}/{list.length}</span>
            </div>
            <div className="rows">
              {list.map((g) => {
                const seen = visited.includes(g.slug);
                return (
                  <div className="row" key={g.slug}>
                    <div className="row-main">
                      <b>
                        <Link href={`/grounds/${g.slug}`}>{g.name}</Link>
                      </b>
                      <small>
                        {g.city} · {g.clubs.length ? g.clubs.join(', ') : 'no permanent tenant'}
                      </small>
                    </div>
                    <div className="row-actions">
                      <span className="cap mono">{g.capacity.toLocaleString('en-GB')}</span>
                      <button
                        type="button"
                        className="check no-print"
                        aria-pressed={ready ? seen : false}
                        aria-label={`${seen ? 'Unmark' : 'Mark'} ${g.name}`}
                        onClick={() => toggle(g.slug)}
                      >
                        <Check size={14} strokeWidth={3} aria-hidden="true" />
                        {seen ? 'Done' : 'Tick'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
