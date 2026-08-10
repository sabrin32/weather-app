import { STATIONS } from '../stations.js';
import './StationSelect.css';

export default function StationSelect({ value, onChange }) {
  return (
    <label className="station-select">
      <span className="eyebrow">Expedition station</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Choose a weather station"
      >
        {STATIONS.map((station) => (
          <option key={station.id} value={station.id}>
            {station.name} — {station.region}
          </option>
        ))}
      </select>
    </label>
  );
}
