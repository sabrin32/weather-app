import './Gauge.css';

/**
 * A brass-bezel instrument dial. `value` is mapped between `min` and `max`
 * onto a 270° arc, echoing analog barometers/thermometers.
 */
export default function Gauge({ label, value, unit, min, max, accent = 'brass' }) {
  const clamped = Math.max(min, Math.min(max, value ?? min));
  const pct = (clamped - min) / (max - min);
  const angle = -135 + pct * 270; // sweep from -135deg to +135deg

  return (
    <div className="gauge">
      <svg viewBox="0 0 120 120" className="gauge-face" aria-hidden="true">
        <circle cx="60" cy="60" r="52" className="gauge-ring" />
        <path
          d="M 26 94 A 48 48 0 1 1 94 94"
          className="gauge-track"
          fill="none"
        />
        <path
          d="M 26 94 A 48 48 0 1 1 94 94"
          className={`gauge-fill gauge-fill-${accent}`}
          fill="none"
          strokeDasharray={`${pct * 226} 400`}
        />
        <g transform={`rotate(${angle} 60 60)`}>
          <line x1="60" y1="60" x2="60" y2="20" className="gauge-needle" />
        </g>
        <circle cx="60" cy="60" r="4.5" className="gauge-hub" />
      </svg>
      <div className="gauge-readout">
        <span className="gauge-value mono">
          {value === null || value === undefined ? '—' : Math.round(value)}
          <span className="gauge-unit">{unit}</span>
        </span>
        <span className="gauge-label eyebrow">{label}</span>
      </div>
    </div>
  );
}
