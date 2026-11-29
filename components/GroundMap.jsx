'use client';

import dynamic from 'next/dynamic';
import { useVisited } from './VisitedProvider';

const MapView = dynamic(() => import('./MapView'), {
  ssr: false,
  loading: () => (
    <div className="map-shell">
      <div className="map-canvas" style={{ display: 'grid', placeItems: 'center', color: '#6c7f9f' }}>Loading map…</div>
    </div>
  ),
});

export default function GroundMap({ ground }) {
  const { visited } = useVisited();
  return <MapView grounds={[ground]} visited={visited} height={320} />;
}
