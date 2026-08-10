import './CompassRose.css';

const POINTS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

function cardinal(deg) {
  const idx = Math.round(deg / 45) % 8;
  return POINTS[idx];
}

export default function CompassRose({ degrees = 0, speed = 0 }) {
  return (
    <div className="compass">
      <svg viewBox="0 0 140 140" className="compass-face" aria-hidden="true">
        <circle cx="70" cy="70" r="62" className="compass-ring" />
        {POINTS.map((p, i) => (
          <text
            key={p}
            x={70 + 50 * Math.sin((i * Math.PI) / 4)}
            y={70 - 50 * Math.cos((i * Math.PI) / 4) + 4}
            textAnchor="middle"
            className={`compass-point ${p.length === 1 ? 'compass-point-major' : ''}`}
          >
            {p}
          </text>
        ))}
        <g transform={`rotate(${degrees} 70 70)`} className="compass-needle-group">
          <path d="M70 22 L78 76 L70 68 L62 76 Z" className="compass-needle" />
          <path d="M70 118 L76 82 L70 88 L64 82 Z" className="compass-needle-tail" />
        </g>
        <circle cx="70" cy="70" r="4" className="compass-hub" />
      </svg>
      <div className="compass-readout">
        <span className="mono compass-speed">
          {Math.round(speed)}
          <span className="gauge-unit"> km/h</span>
        </span>
        <span className="eyebrow">wind · {cardinal(degrees)} ({Math.round(degrees)}°)</span>
      </div>
    </div>
  );
}
