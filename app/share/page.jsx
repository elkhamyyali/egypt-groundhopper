import { Suspense } from 'react';
import { SITE_URL } from '@/lib/site';
import { VisitedProvider } from '@/components/VisitedProvider';
import ShareCard from '@/components/ShareCard';

export const metadata = {
  title: 'My groundhopping record',
  description: 'A shareable record of the Egyptian football grounds you have visited.',
  alternates: { canonical: `${SITE_URL}/share` },
  robots: { index: false, follow: true },
};

export default function SharePage() {
  return (
    <section className="wrap section" style={{ maxWidth: 780 }}>
      <VisitedProvider>
        <Suspense fallback={<p className="muted">Loading your record…</p>}>
          <ShareCard />
        </Suspense>
      </VisitedProvider>
    </section>
  );
}
