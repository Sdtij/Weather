// src/hooks - Historical weather fetching and transformation.
import { useEffect, useState } from 'react';
import { WeatherService } from '../services/WeatherService.js';
import { useWeatherContext } from '../context/WeatherContext.jsx';

export function useHistoryWeather(initialDate) {
  const { city, units } = useWeatherContext();
  const [date, setDate] = useState(initialDate);
  const [data, setData] = useState(null);
  const [raw, setRaw] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function loadHistory(targetDate = date) {
    if (!city || !targetDate) return;
    setLoading(true);
    setError(null);
    try {
      const response = await WeatherService.fetchHistoricalWeatherByCityAndDate(
        city,
        targetDate,
        units
      );
      setData(response);
      setRaw(response);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          'Failed to fetch historical weather.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (date) {
      loadHistory(date);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city, units, date]);

  return {
    city,
    units,
    date,
    setDate,
    data,
    raw,
    loading,
    error,
    refresh: () => loadHistory()
  };
}

