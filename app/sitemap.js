import STADIUMS from '@/lib/stadiums';
import { SITE_URL } from '@/lib/site';

export default function sitemap() {
  const now = new Date();
  const pages = ['', '/checklist', '/about'].map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : 0.8,
  }));
  const grounds = STADIUMS.map((s) => ({
    url: `${SITE_URL}/grounds/${s.slug}`,
    lastModified: now,
    changeFrequency: 'yearly',
    priority: 0.6,
  }));
  return [...pages, ...grounds];
}
