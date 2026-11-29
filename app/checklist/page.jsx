import { SITE_URL } from '@/lib/site';
import { VisitedProvider } from '@/components/VisitedProvider';
import ChecklistView from '@/components/ChecklistView';

export const metadata = {
  title: 'The checklist',
  description:
    'Every one of Egypt’s 33 biggest football grounds in one printable checklist, grouped by governorate. Tick off the ones you have visited.',
  alternates: { canonical: `${SITE_URL}/checklist` },
};

export default function ChecklistPage() {
  return (
    <section className="wrap section" style={{ maxWidth: 860 }}>
      <div className="section-head">
        <div>
          <h1 style={{ fontSize: 'clamp(28px, 5vw, 42px)' }}>The checklist</h1>
          <p>All 33 grounds, grouped by governorate and ordered by capacity. Tap to tick.</p>
        </div>
      </div>
      <VisitedProvider>
        <ChecklistView />
      </VisitedProvider>
    </section>
  );
}
