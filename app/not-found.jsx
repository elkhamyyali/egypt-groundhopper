import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap section" style={{ maxWidth: 620 }}>
      <h1 style={{ fontSize: 'clamp(30px, 6vw, 48px)' }}>Off target</h1>
      <p className="muted">That ground is not on the map. Try the full list instead.</p>
      <div className="row-flex" style={{ marginTop: 18 }}>
        <Link className="btn btn-primary" href="/">Back to the map</Link>
        <Link className="btn" href="/checklist">The checklist</Link>
      </div>
    </section>
  );
}
