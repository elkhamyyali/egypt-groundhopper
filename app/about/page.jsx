import Link from 'next/link';
import STADIUMS, { TOTAL, TOTAL_CAPACITY } from '@/lib/stadiums';
import { SITE_URL, SITE_NAME } from '@/lib/site';

export const metadata = {
  title: 'About & credits',
  description:
    'What Egypt Groundhopper is, where the ground data and photos come from, and what is approximate.',
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  const withPhotos = STADIUMS.filter((s) => s.photo);
  const approx = STADIUMS.filter((s) => s.approx);
  const govs = Array.from(new Set(STADIUMS.map((s) => s.governorate)));

  return (
    <section className="wrap section" style={{ maxWidth: 820 }}>
      <div className="section-head">
        <div>
          <h1 style={{ fontSize: 'clamp(28px, 5vw, 42px)' }}>About {SITE_NAME}</h1>
          <p>A small, free tool for Egyptian groundhoppers.</p>
        </div>
      </div>

      <div className="prose">
        <p>
          Egypt Groundhopper is a map and checklist of the country&apos;s {TOTAL} biggest football grounds across{' '}
          {govs.length} governorates, holding {TOTAL_CAPACITY.toLocaleString('en-GB')} seats between them. Tick the
          ones you have watched football in and share your record with a link.
        </p>
        <p>
          There is no account and no tracking. Your ticks live in your own browser&apos;s storage, and a shared link
          carries only the ground names, never who you are.
        </p>
        <h2 style={{ fontSize: 22, margin: '26px 0 8px' }}>What is included</h2>
        <p>
          Every ground with a listed capacity of 10,000 or more, plus Al Ahly&apos;s historic Mokhtar El Tetsh
          ground, following Wikipedia&apos;s list of football stadiums in Egypt. Capacity and opening years come from
          that list; clubs are the tenants named there.
        </p>
        <h2 style={{ fontSize: 22, margin: '26px 0 8px' }}>What is approximate</h2>
        <p>
          {approx.length > 0 ? (
            <>
              {approx.map((s) => s.name).join(' and ')} have their pin placed at city level rather than at the
              stands, and their pages say so.{' '}
            </>
          ) : null}
          Capacities change with renovation and some listed figures are older than the current ground. Treat the
          numbers as a good guide, not an official register.
        </p>
        <h2 style={{ fontSize: 22, margin: '26px 0 8px' }}>Data &amp; photo sources</h2>
        <p>
          Ground list and capacities:{' '}
          <a href="https://en.wikipedia.org/wiki/List_of_football_stadiums_in_Egypt" target="_blank" rel="noopener noreferrer">
            Wikipedia, List of football stadiums in Egypt
          </a>{' '}
          (CC BY-SA). Coordinates: Wikipedia, Wikidata and OpenStreetMap. Map tiles:{' '}
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
            © OpenStreetMap contributors
          </a>
          . Photos: Wikimedia Commons, credited on each ground page with their licence.
        </p>
      </div>

      <h2 style={{ fontSize: 22, margin: '30px 0 10px' }}>Photo credits</h2>
      <div className="rows">
        {withPhotos.map((s) => (
          <div className="row" key={s.slug}>
            <div className="row-main">
              <b>
                <Link href={`/grounds/${s.slug}`}>{s.name}</Link>
              </b>
              <small>{s.photo.credit}</small>
            </div>
            <div className="row-actions">
              <a className="cap" href={s.photo.page} target="_blank" rel="noopener noreferrer">
                {s.photo.license}
              </a>
            </div>
          </div>
        ))}
      </div>

      <p className="small muted" style={{ marginTop: 26 }}>
        Built by <a href="https://tacticpulse.vercel.app" target="_blank" rel="noopener noreferrer">TacticPulse</a>, a
        football tactics and quiz brand. Free to use, no ads.
      </p>
    </section>
  );
}
