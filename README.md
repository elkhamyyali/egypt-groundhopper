# Egypt Groundhopper

A map and checklist of Egypt's 33 biggest football grounds — mark the stadiums you have visited, watch your progress, and share your record with a link.

**Live:** https://egypt-groundhopper.vercel.app

## What it does

- **Interactive map** of all 33 grounds (Leaflet + OpenStreetMap, no API key, no cost), with visited grounds highlighted in green.
- **Checklist** of every ground grouped by governorate and ordered by capacity, printable.
- **Per-ground pages**: photo (Wikimedia Commons, credited), capacity, opening year, tenants, location, map, and a visited toggle.
- **Shareable results**: your ticks are encoded into a link (`/share?v=...`) so friends can see your record and compare theirs.
- **No account, no tracking, no ads**: state lives in `localStorage`.

## Stack

Next.js 14 (App Router) · React 18 · Leaflet / react-leaflet · lucide-react · plain CSS design system. Deployed free on Vercel.

## Data

- Ground list, capacities, cities, tenants and opening years: [Wikipedia — List of football stadiums in Egypt](https://en.wikipedia.org/wiki/List_of_football_stadiums_in_Egypt) (CC BY-SA).
- Coordinates: Wikipedia, Wikidata, OpenStreetMap (Nominatim). Two grounds (`qena-stadium`, `arbaeen-sporting-stadium`) use city-level coordinates and are flagged in the UI.
- Photos: Wikimedia Commons, each with author and licence recorded in `lib/stadiums.js` and shown on the ground page and the About page.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Pushed to Vercel; `NEXT_PUBLIC_SITE_URL` can override the canonical URL (defaults to the production domain).

Built by [TacticPulse](https://tacticpulse.vercel.app).
