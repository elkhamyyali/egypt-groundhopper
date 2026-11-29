'use client';

import { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { useVisited } from './VisitedProvider';
import { shareText, shareUrl } from '@/lib/share';
import { TOTAL } from '@/lib/stadiums';

export default function ShareRow() {
  const { visited, count } = useVisited();
  const [copied, setCopied] = useState(false);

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

  const url = shareUrl(visited);
  const text = shareText(count, TOTAL);

  return (
    <div className="row-flex">
      <button type="button" className="btn btn-sm" onClick={copy}>
        {copied ? <Check size={15} strokeWidth={3} /> : <Copy size={15} strokeWidth={2.4} />}
        {copied ? 'Copied' : 'Copy my record'}
      </button>
      <a
        className="btn btn-sm btn-ghost"
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Share2 size={15} strokeWidth={2.4} /> Share on X
      </a>
      <a className="btn btn-sm btn-ghost" href="/share">Preview my share card</a>
    </div>
  );
}
