'use client';

import { Check } from 'lucide-react';
import { useVisited } from './VisitedProvider';

export default function VisitToggle({ slug, name, size = 'md' }) {
  const { visited, toggle, ready } = useVisited();
  const seen = visited.includes(slug);
  return (
    <button
      type="button"
      className="check"
      style={size === 'lg' ? { padding: '11px 16px', fontSize: 14 } : undefined}
      aria-pressed={ready ? seen : false}
      onClick={() => toggle(slug)}
    >
      <Check size={16} strokeWidth={3} aria-hidden="true" />
      {seen ? `You've been to ${name}` : 'I was there'}
    </button>
  );
}
