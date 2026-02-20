// src/hooks - Custom React hooks for encapsulating reusable logic.
import { useEffect, useState } from 'react';
import { WeatherService } from '../services/WeatherService.js';
import { useWeatherContext } from '../context/WeatherContext.jsx';

const REFRESH_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes

export function useWeather() {
  const { city, units } = useWeatherContext();
  const [data, setData] = useState(null);
  const [raw, setRaw] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function loadWeather(activeCity = city) {
    if (!activeCity) return;
    setLoading(true);
    setError(null);
    try {
      const response = await WeatherService.fetchCurrentWeatherByCity(
        activeCity,
        units
      );
      setData(response);
      setRaw(response);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          'Failed to fetch current weather.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWeather(city);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city, units]);

  useEffect(() => {
    const id = setInterval(() => {
      loadWeather();
    }, REFRESH_INTERVAL_MS);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city, units]);

  return {
    city,
    units,
    data,
    raw,
    loading,
    error,
    refresh: () => loadWeather()
  };
}

