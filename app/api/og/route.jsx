import { ImageResponse } from 'next/og';
import { decodeVisited } from '@/lib/share';
import { SLUGS, TOTAL } from '@/lib/stadiums';

export const runtime = 'edge';

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const v = searchParams.get('v');
  const count = v ? decodeVisited(v, SLUGS).length : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(140deg, #060a13 0%, #0c1a2c 55%, #0b2417 100%)',
          padding: 64,
          color: '#e9effc',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 26, letterSpacing: 2, color: '#2ee66b' }}>
          <div style={{ width: 18, height: 18, borderRadius: 99, background: '#2ee66b' }} />
          EGYPT GROUNDHOPPER
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 82, lineHeight: 1.05, fontWeight: 700 }}>
            Every ground in Egypt.
          </div>
          <div style={{ fontSize: 82, lineHeight: 1.05, fontWeight: 700, color: '#2ee66b' }}>
            {count !== null ? `${count} of ${TOTAL} ticked off.` : 'Tick them off.'}
          </div>
          <div style={{ fontSize: 30, color: '#93a4c4', marginTop: 26 }}>
            A map and checklist of Egypt&apos;s {TOTAL} biggest football stadiums
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, color: '#6c7f9f' }}>
          <span>egypt-groundhopper.vercel.app</span>
          <span>by TacticPulse</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
