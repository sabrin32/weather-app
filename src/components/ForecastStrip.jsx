import { describeCode } from '../api/weatherService.js';
import { toDisplayTemp } from '../utils/convert.js';
import WeatherIcon from './WeatherIcon.jsx';
import './ForecastStrip.css';

export default function ForecastStrip({ daily, unit }) {
  if (!daily) return null;

  const days = daily.time.map((iso, i) => ({
    iso,
    max: daily.temperature_2m_max[i],
    min: daily.temperature_2m_min[i],
    code: daily.weather_code[i]
  }));

  return (
    <div className="forecast-strip">
      {days.map((day, i) => {
        const { label, family } = describeCode(day.code);
        const dayName =
          i === 0 ? 'Today' : new Date(day.iso).toLocaleDateString('en-US', { weekday: 'short' });
        return (
          <div className="forecast-card" key={day.iso}>
            <span className="eyebrow">{dayName}</span>
            <span className="forecast-icon">
              <WeatherIcon family={family} size={26} />
            </span>
            <span className="forecast-condition">{label}</span>
            <span className="forecast-range mono">
              {toDisplayTemp(day.max, unit)}° / {toDisplayTemp(day.min, unit)}°
            </span>
          </div>
        );
      })}
    </div>
  );
}
