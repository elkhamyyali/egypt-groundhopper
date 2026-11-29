import { TOTAL, TOTAL_CAPACITY } from '@/lib/stadiums';

export const metadata = { robots: { index: false, follow: false } };

const CSS = `
  header.site-header, footer.site-footer { display: none !important; }
  html, body { background: #060a13 !important; margin: 0 !important; }
  body { background-image: none !important; }
`;

// Full-viewport 1200x630-style card, used to produce the static social preview image.
export default function OgCard() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div
        style={{
          width: '100vw',
          height: '100vh',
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
        <div style={{ position: 'absolute', inset: 0, opacity: 0.55 }}>
          <div style={{ position: 'absolute', width: '52vw', height: '52vw', borderRadius: 999, right: '-12vw', top: '-16vw', background: 'radial-gradient(circle,rgba(46,230,107,0.28),transparent 65%)' }} />
          <div style={{ position: 'absolute', width: '44vw', height: '44vw', borderRadius: 999, left: '-10vw', bottom: '-20vw', background: 'radial-gradient(circle,rgba(56,118,255,0.22),transparent 65%)' }} />
        </div>

        <div style={{ position: 'relative', padding: '7.4vh 5.2vw 0', display: 'flex', alignItems: 'center', gap: '1.1vw' }}>
          <span style={{ width: '1.3vw', height: '1.3vw', borderRadius: 99, background: '#2ee66b' }} />
          <span style={{ fontSize: '1.75vw', letterSpacing: '0.3vw', fontWeight: 700, color: '#2ee66b' }}>EGYPT GROUNDHOPPER</span>
        </div>

        <div style={{ position: 'relative', padding: '0 5.2vw' }}>
          <div style={{ fontSize: '6.2vw', lineHeight: 1.03, fontWeight: 700, letterSpacing: '-0.15vw' }}>Every ground in Egypt.</div>
          <div style={{ fontSize: '6.2vw', lineHeight: 1.03, fontWeight: 700, letterSpacing: '-0.15vw', color: '#2ee66b' }}>Tick them off.</div>
          <div style={{ fontSize: '2.1vw', color: '#93a4c4', marginTop: '2.6vh' }}>
            {TOTAL} grounds · {(TOTAL_CAPACITY / 1_000_000).toFixed(2)}m seats · 17 governorates
          </div>
        </div>

        <div style={{ position: 'relative', padding: '0 5.2vw 6.4vh', display: 'flex', justifyContent: 'space-between', fontSize: '1.8vw', color: '#6c7f9f' }}>
          <span>egypt-groundhopper.vercel.app</span>
          <span>by TacticPulse</span>
        </div>
      </div>
    </>
  );
}
