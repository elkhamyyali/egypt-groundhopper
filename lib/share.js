export function encodeVisited(slugs) {
  return slugs.join(',');
}

export function decodeVisited(raw, allSlugs) {
  if (!raw) return [];
  const known = new Set(allSlugs);
  return Array.from(
    new Set(
      String(raw)
        .split(',')
        .map((s) => s.trim())
        .filter((s) => known.has(s))
    )
  );
}

export function shareUrl(slugs) {
  const base = typeof window !== 'undefined' ? window.location.origin : '';
  return `${base}/share?v=${encodeURIComponent(encodeVisited(slugs))}`;
}

export function shareText(count, total) {
  return `I've stood in ${count} of Egypt's ${total} biggest football grounds. How many have you done?`;
}
