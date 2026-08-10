import './About.css';

const STACK = [
  {
    part: 'React 18',
    role: 'View layer',
    note: 'Function components and hooks drive every screen — no class components.'
  },
  {
    part: 'React Router 6',
    role: 'Navigation',
    note: 'Client-side routing across the Dashboard, About Us, and Contact Us pages — no full reloads.'
  },
  {
    part: 'Axios',
    role: 'Data fetching',
    note: 'Wraps every call to the Open-Meteo REST API for readings, geocoding, and air quality.'
  },
  {
    part: 'Open-Meteo API',
    role: 'Weather data',
    note: 'A free, no-key REST service supplying live conditions and a six-day outlook by coordinate.'
  },
  {
    part: 'Vite',
    role: 'Build tool',
    note: 'Dev server and production bundling.'
  },
  {
    part: 'localStorage',
    role: 'Persistence',
    note: 'Remembers your chosen station, temperature unit, and day/night theme between visits.'
  }
];

export default function About() {
  return (
    <div className="about">
      <section className="about-intro">
        <span className="eyebrow">About Us</span>
        <h1>The traveler behind Windrose</h1>
        <p>
          Windrose is built and maintained by <strong>Sabrin Manandhar</strong>, a student
          project exploring how a weather dashboard could feel less like a template and more
          like a field notebook. It reads live conditions from an open weather network and
          keeps every preference — station, unit, theme — right in your browser.
        </p>
      </section>

      <section className="about-stack-heading">
        <h2>What it's built from</h2>
      </section>

      <section className="stack-list panel">
        {STACK.map((item, i) => (
          <div className="stack-row" key={item.part}>
            <span className="stack-index mono">{String(i + 1).padStart(2, '0')}</span>
            <div className="stack-copy">
              <div className="stack-heading">
                <h2>{item.part}</h2>
                <span className="tag">{item.role}</span>
              </div>
              <p>{item.note}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="about-how panel">
        <h2>How a reading is taken</h2>
        <ol className="about-steps">
          <li>Choose a station from the dropdown on the Dashboard.</li>
          <li>
            The app looks up that station's coordinates and calls Open-Meteo's forecast and
            air-quality endpoints with Axios.
          </li>
          <li>Results are held in component state while the dials and outlook redraw.</li>
          <li>Your station, unit, and theme choices are written to localStorage as you change them.</li>
        </ol>
      </section>
    </div>
  );
}
