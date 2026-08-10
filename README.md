# Windrose — a field almanac for wandering weather

Windrose is a small multi-page React weather dashboard styled like a ship's
instrument panel: brass-bezel dials for temperature, humidity, pressure, and
wind, plus a six-day outlook, for a handful of preset "expedition stations."

## Stack

- **React 18** + **Vite** — component layer and dev/build tooling
- **React Router 6** — client-side routing between three pages (`/`, `/about`, `/contact`)
- **Axios** — all HTTP calls
- **[Open-Meteo](https://open-meteo.com)** — free weather REST API that needs **no API key**
  (forecast, geocoding, and air-quality endpoints)
- **localStorage** (via a small `useLocalStorage` hook) — persists the selected
  station, temperature unit (°C/°F), and day/night theme across refreshes

## Why Open-Meteo instead of OpenWeatherMap?

Open-Meteo is a free, keyless REST API — no signup, no secrets to manage or
accidentally commit. It returns current conditions, a multi-day forecast, and
air quality by latitude/longitude, which is all this app needs. If your
instructor requires OpenWeatherMap specifically, only `src/api/weatherService.js`
needs to change — every component consumes the normalized shape returned by
`WeatherAPI.fetchStation()`, so the rest of the app is unaffected.

## Project structure

```
src/
  api/weatherService.js     API calls (Axios) + WMO weather-code lookup
  components/               Navbar, StationSelect, Gauge, CompassRose,
                             ForecastStrip, WeatherIcon, toggles
  context/ThemeContext.jsx  Theme + unit state, backed by localStorage
  hooks/useLocalStorage.js  Generic localStorage-synced state hook
  hooks/useWeather.js       Fetches + re-fetches a station reading
  pages/                    Home (dashboard), About, Contact, NotFound
  stations.js               Preset list of expedition stations (cities)
  utils/convert.js          °C ⇄ °F conversion
```

## Local setup

```bash
npm install
npm run dev       # starts the Vite dev server (usually http://localhost:5173)
npm run build     # production build to /dist
npm run preview   # preview the production build locally
```

No environment variables or API keys are required — Open-Meteo's endpoints
are public and unauthenticated.

## Deploying to GitHub Pages

This repo is set up to deploy cleanly as a **project site**
(`https://<username>.github.io/weather-app/`):

- `vite.config.js` sets `base: '/weather-app/'` so built asset paths
  (JS/CSS) resolve correctly under the `/weather-app/` subpath instead of
  404ing at the site root — this is the #1 cause of a blank/white screen
  after deploying a Vite app to GitHub Pages.
- The app uses `HashRouter` (URLs like `/#/about`) instead of
  `BrowserRouter`, so refreshing on `/about` or `/contact` doesn't 404 —
  GitHub Pages has no server-side rewrite rules, and everything after the
  `#` is handled entirely client-side.

**If you rename the repo**, update the `base` value in `vite.config.js` to
match (e.g. a repo named `windrose` needs `base: '/windrose/'`).

To deploy:

```bash
npm install
npm run build          # outputs to /dist
npx gh-pages -d dist   # requires: npm install -D gh-pages
```

Then in the repo's Settings → Pages, set the source to the `gh-pages`
branch (if not already configured).

## Notes for the write-up

- **Routing**: `react-router-dom`'s `<BrowserRouter>`, `<Routes>`, and `<NavLink>`
  handle navigation across all three pages without a full page reload.
- **Data fetching**: `useWeather` (a custom hook) calls `WeatherAPI.fetchStation`
  inside a `useEffect`, re-running whenever the selected station's coordinates
  change, and exposes `loading` / `ready` / `error` states.
- **Local storage**: `useLocalStorage` is a single reusable hook used for three
  independent pieces of state — selected station, unit, and theme — so there is
  one persistence mechanism instead of three bespoke ones.
- **Accessibility**: the contact form pairs every input with an explicit
  `<label for>`, the `<select>` and toggles carry `aria-label`s, and focus
  states are visible throughout.
# weather-app
