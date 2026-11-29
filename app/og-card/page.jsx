import { TOTAL, TOTAL_CAPACITY } from '@/lib/stadiums';

export const metadata = { robots: { index: false, follow: false } };

// A 1200x630 card used to produce the static social preview image.
export default function OgCard() {
  return (
    <div
      style={{
        width: 1200,
        height: 630,
        margin: 0,
        padding: 0,
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(140deg,#060a13 0%,#0c1a2c 55%,#0b2417 100%)',
        color: '#e9effc',
        fontFamily: 'var(--font-display), system-ui, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, opacity: 0.5 }}>
        <div style={{ position: 'absolute', width: 620, height: 620, borderRadius: 999, right: -140, top: -180, background: 'radial-gradient(circle,rgba(46,230,107,0.28),transparent 65%)' }} />
        <div style={{ position: 'absolute', width: 520, height: 520, borderRadius: 999, left: -120, bottom: -220, background: 'radial-gradient(circle,rgba(56,118,255,0.22),transparent 65%)' }} />
      </div>

      <div style={{ position: 'relative', padding: '56px 64px 0', display: 'flex', alignItems: 'center', gap: 14 }}>
        <span style={{ width: 16, height: 16, borderRadius: 99, background: '#2ee66b' }} />
        <span style={{ fontSize: 22, letterSpacing: 4, fontWeight: 700, color: '#2ee66b' }}>EGYPT GROUNDHOPPER</span>
      </div>

      <div style={{ position: 'relative', padding: '0 64px' }}>
        <div style={{ fontSize: 76, lineHeight: 1.03, fontWeight: 700, letterSpacing: -2 }}>Every ground in Egypt.</div>
        <div style={{ fontSize: 76, lineHeight: 1.03, fontWeight: 700, letterSpacing: -2, color: '#2ee66b' }}>Tick them off.</div>
        <div style={{ fontSize: 26, color: '#93a4c4', marginTop: 22 }}>
          {TOTAL} grounds · {(TOTAL_CAPACITY / 1_000_000).toFixed(2)}m seats · 17 governorates
        </div>
      </div>

      <div style={{ position: 'relative', padding: '0 64px 52px', display: 'flex', justifyContent: 'space-between', fontSize: 22, color: '#6c7f9f' }}>
        <span>egypt-groundhopper.vercel.app</span>
        <span>by TacticPulse</span>
      </div>
    </div>
  );
}
