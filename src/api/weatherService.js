import axios from 'axios';

/* --------------------------------------------------------------------------
   WEATHER SERVICE
   Talks to Open-Meteo (https://open-meteo.com) — a free, no-API-key REST
   weather service. Three endpoints are used: forecast, geocoding, and
   air quality.
   -------------------------------------------------------------------------- */

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const AIR_QUALITY_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality';

// WMO weather codes -> a short label + our own condition family,
// used for icon/gauge selection instead of a raw numeric code.
export const WMO_CODES = {
  0: { label: 'Clear sky', family: 'clear' },
  1: { label: 'Mostly clear', family: 'clear' },
  2: { label: 'Partly cloudy', family: 'clouds' },
  3: { label: 'Overcast', family: 'clouds' },
  45: { label: 'Fog', family: 'fog' },
  48: { label: 'Rime fog', family: 'fog' },
  51: { label: 'Light drizzle', family: 'drizzle' },
  53: { label: 'Drizzle', family: 'drizzle' },
  55: { label: 'Dense drizzle', family: 'drizzle' },
  61: { label: 'Light rain', family: 'rain' },
  63: { label: 'Rain', family: 'rain' },
  65: { label: 'Heavy rain', family: 'rain' },
  71: { label: 'Light snow', family: 'snow' },
  73: { label: 'Snow', family: 'snow' },
  75: { label: 'Heavy snow', family: 'snow' },
  80: { label: 'Rain showers', family: 'rain' },
  81: { label: 'Rain showers', family: 'rain' },
  82: { label: 'Violent showers', family: 'rain' },
  95: { label: 'Thunderstorm', family: 'thunder' },
  96: { label: 'Thunder + hail', family: 'thunder' },
  99: { label: 'Thunder + hail', family: 'thunder' }
};

export function describeCode(code) {
  return WMO_CODES[code] ?? { label: 'Unknown', family: 'clear' };
}

export const WeatherAPI = {
  // Search a place name and return matching coordinate suggestions.
  async searchPlace(query) {
    if (!query || query.trim().length < 2) return [];
    const { data } = await axios.get(GEOCODE_URL, {
      params: { name: query.trim(), count: 5, language: 'en', format: 'json' }
    });
    return data.results ?? [];
  },

  // Full station reading: current conditions, hourly wind, 5-day outlook, AQI.
  async fetchStation(lat, lon) {
    const [forecastRes, airRes] = await Promise.all([
      axios.get(FORECAST_URL, {
        params: {
          latitude: lat,
          longitude: lon,
          current: [
            'temperature_2m',
            'relative_humidity_2m',
            'apparent_temperature',
            'weather_code',
            'wind_speed_10m',
            'wind_direction_10m',
            'surface_pressure',
            'is_day'
          ].join(','),
          daily: ['weather_code', 'temperature_2m_max', 'temperature_2m_min'].join(','),
          timezone: 'auto',
          forecast_days: 6
        }
      }),
      axios
        .get(AIR_QUALITY_URL, {
          params: { latitude: lat, longitude: lon, current: 'european_aqi' }
        })
        .catch(() => null) // AQI is a bonus reading — station still works without it
    ]);

    return {
      current: forecastRes.data.current,
      daily: forecastRes.data.daily,
      timezone: forecastRes.data.timezone,
      aqi: airRes?.data?.current?.european_aqi ?? null
    };
  }
};
