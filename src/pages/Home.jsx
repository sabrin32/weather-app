import { useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { useWeather } from '../hooks/useWeather.js';
import { STATIONS } from '../stations.js';
import { describeCode } from '../api/weatherService.js';
import { toDisplayTemp } from '../utils/convert.js';
import { useTheme } from '../context/ThemeContext.jsx';
import StationSelect from '../components/StationSelect.jsx';
import { UnitToggle } from '../components/ControlToggles.jsx';
import Gauge from '../components/Gauge.jsx';
import CompassRose from '../components/CompassRose.jsx';
import ForecastStrip from '../components/ForecastStrip.jsx';
import WeatherIcon from '../components/WeatherIcon.jsx';
import './Home.css';

export default function Home() {
  // Selected station id persists across refreshes via localStorage.
  const [stationId, setStationId] = useLocalStorage('windrose:station', STATIONS[0].id);
  const station = useMemo(
    () => STATIONS.find((s) => s.id === stationId) ?? STATIONS[0],
    [stationId]
  );

  const { data, status, error, reload } = useWeather(station);
  const { unit } = useTheme();

  const condition = data ? describeCode(data.current.weather_code) : null;

  return (
    <div className="home">
      <section className="home-intro">
        <span className="eyebrow">Log entry · {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        <h1>Dashboard</h1>
        <p>
          Readings from the field, pulled live from an open weather network.
          Pick a station below — the instrument panel recalibrates automatically.
        </p>
      </section>

      <section className="home-controls panel">
        <StationSelect value={stationId} onChange={setStationId} />
        <div className="home-controls-right">
          <UnitToggle />
        </div>
      </section>

      {status === 'loading' && (
        <div className="home-status panel" role="status">
          <span className="eyebrow">Calibrating instruments…</span>
        </div>
      )}

      {status === 'error' && (
        <div className="home-status home-status-error panel" role="alert">
          <span className="eyebrow">Signal lost</span>
          <p>{error}</p>
          <button className="btn btn-primary" onClick={reload}>
            Retry reading
          </button>
        </div>
      )}

      {status === 'ready' && data && (
        <>
          <section className="bezel main-panel">
            <div className="panel main-panel-inner">
              <div className="main-panel-heading">
                <div>
                  <span className="eyebrow">{station.region}</span>
                  <h2>{station.name}</h2>
                </div>
                <div className="condition-chip">
                  <WeatherIcon family={condition.family} size={28} />
                  <span>{condition.label}</span>
                </div>
              </div>

              <hr className="hairline" />

              <div className="dial-row">
                <Gauge
                  label="Temperature"
                  value={toDisplayTemp(data.current.temperature_2m, unit)}
                  unit={`°${unit}`}
                  min={-20}
                  max={45}
                  accent="brass"
                />
                <Gauge
                  label="Feels like"
                  value={toDisplayTemp(data.current.apparent_temperature, unit)}
                  unit={`°${unit}`}
                  min={-20}
                  max={45}
                  accent="rust"
                />
                <Gauge
                  label="Humidity"
                  value={data.current.relative_humidity_2m}
                  unit="%"
                  min={0}
                  max={100}
                  accent="teal"
                />
                <Gauge
                  label="Pressure"
                  value={data.current.surface_pressure}
                  unit="hPa"
                  min={970}
                  max={1040}
                  accent="brass"
                />
                <CompassRose
                  degrees={data.current.wind_direction_10m}
                  speed={data.current.wind_speed_10m}
                />
              </div>

              {data.aqi !== null && (
                <div className="aqi-line">
                  <span className="tag">European AQI · {Math.round(data.aqi)}</span>
                </div>
              )}
            </div>
          </section>

          <section className="forecast-section">
            <h2>Six-day outlook</h2>
            <ForecastStrip daily={data.daily} unit={unit} />
          </section>
        </>
      )}
    </div>
  );
}
