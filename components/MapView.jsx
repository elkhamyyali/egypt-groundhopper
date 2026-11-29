'use client';

import { useMemo } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Fitted to the grounds themselves (Nile valley, Delta, canal cities and the Red Sea coast).
const EGYPT_BOUNDS = [
  [23.6, 29.2],
  [31.5, 34.3],
];

export default function MapView({ grounds, visited, height }) {
  const visitedSet = useMemo(() => new Set(visited), [visited]);
  const single = grounds.length === 1;

  return (
    <div className="map-shell">
      <MapContainer
        {...(single
          ? { center: [grounds[0].lat, grounds[0].lon], zoom: 13 }
          : { bounds: EGYPT_BOUNDS, boundsOptions: { padding: [20, 20] } })}
        scrollWheelZoom={false}
        className="map-canvas"
        style={height ? { height } : undefined}
        attributionControl
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          maxZoom={18}
        />
        {grounds.map((g) => {
          const seen = visitedSet.has(g.slug);
          return (
            <CircleMarker
              key={g.slug}
              center={[g.lat, g.lon]}
              radius={seen ? 9 : 6}
              pathOptions={{
                color: seen ? '#0b2a17' : '#0b1424',
                weight: 1.5,
                fillColor: seen ? '#2ee66b' : '#7b8db0',
                fillOpacity: seen ? 0.95 : 0.75,
              }}
            >
              <Popup>
                <strong>{g.name}</strong>
                <br />
                {g.city} · {g.capacity.toLocaleString('en-GB')} seats
                <br />
                {seen ? '✅ Visited' : 'Not visited yet'}
                <br />
                <a href={`/grounds/${g.slug}`}>Open ground →</a>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
      <div className="map-legend">
        <span><i className="dot visited" /> Visited</span>
        <span><i className="dot todo" /> Still to go</span>
      </div>
    </div>
  );
}
