// src/pages - Top-level screens mapped to routes.
import React from 'react';
import { useWeather } from '../hooks/useWeather.js';
import { useWeatherContext } from '../context/WeatherContext.jsx';
import { WeatherCard } from '../components/WeatherCard.jsx';
import { AdvancedPanel } from '../components/AdvancedPanel.jsx';

export function CurrentWeatherPage() {
  const { units } = useWeatherContext();
  const { data, raw, loading, error, refresh, city } = useWeather();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold tracking-tight md:text-xl">
            Current weather
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Live conditions for <span className="font-medium">{city}</span>. Auto-refreshes
            every 5 minutes.
          </p>
        </div>
        <button
          type="button"
          onClick={refresh}
          className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          ⟳ Refresh
        </button>
      </div>

      {loading && (
        <div className="card animate-pulse text-sm text-slate-500 dark:text-slate-400">
          Loading current weather...
        </div>
      )}

      {error && !loading && (
        <div className="card border border-rose-200 bg-rose-50 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </div>
      )}

      {!loading && !error && data && <WeatherCard data={data} units={units} />}

      <AdvancedPanel title="Advanced current weather data" data={raw} />
    </div>
  );
}

