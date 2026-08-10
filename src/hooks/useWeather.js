import { useState, useEffect, useCallback } from 'react';
import { WeatherAPI } from '../api/weatherService.js';

/**
 * Fetches a full "station reading" for a { lat, lon } coordinate pair
 * and re-fetches automatically whenever the coordinates change.
 */
export function useWeather(station) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | loading | ready | error
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (!station) return;
    setStatus('loading');
    setError(null);
    try {
      const reading = await WeatherAPI.fetchStation(station.lat, station.lon);
      setData(reading);
      setStatus('ready');
    } catch (err) {
      setError(err.message || 'Could not reach the weather station.');
      setStatus('error');
    }
  }, [station?.lat, station?.lon]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, status, error, reload: load };
}
