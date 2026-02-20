// Historical weather page with date picker, charts and JSON view.
import React from 'react';
import { useHistoryWeather } from '../hooks/useHistoryWeather.js';
import { useWeatherContext } from '../context/WeatherContext.jsx';
import { HistoryChart } from '../components/HistoryChart.jsx';
import { AdvancedPanel } from '../components/AdvancedPanel.jsx';
import { formatDateInputValue } from '../utils/formatters.js';

export function HistoricalWeatherPage() {
  const today = new Date();
  const defaultDate = today;
  const { units, city } = useWeatherContext();
  const { data, raw, loading, error, date, setDate, refresh } =
    useHistoryWeather(defaultDate);

  const handleDateChange = (event) => {
    const value = event.target.value;
    if (!value) return;
    setDate(new Date(value));
  };

  const formattedLocation = data?.location
    ? `${data.location.name}${
        data.location.country ? `, ${data.location.country}` : ''
      }`
    : city;

  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-lg font-semibold tracking-tight md:text-xl">
            Historical weather
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Select a past date to explore hourly temperature trends and raw API data.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <label className="flex items-center gap-2">
            <span className="text-slate-500 dark:text-slate-400">
              Select date
            </span>
            <input
              type="date"
              max={formatDateInputValue(today)}
              value={formatDateInputValue(date)}
              onChange={handleDateChange}
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs shadow-sm outline-none ring-sky-500/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50 dark:focus:border-sky-500"
            />
          </label>

          <button
            type="button"
            onClick={refresh}
            className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            ⟳ Refresh
          </button>
        </div>
      </div>

      {loading && (
        <div className="card animate-pulse text-sm text-slate-500 dark:text-slate-400">
          Loading historical weather...
        </div>
      )}

      {error && !loading && (
        <div className="card border border-rose-200 bg-rose-50 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </div>
      )}

      {!loading && !error && data && (
        <>
          <section className="card fade-in">
            <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <div className="card-title mb-1 text-xs">Overview</div>
                <div className="text-sm font-medium">
                  {formattedLocation} ·{' '}
                  {date ? new Date(date).toDateString() : 'Selected date'}
                </div>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Units: {units === 'imperial' ? 'Imperial (°F)' : 'Metric (°C)'}
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Chart below visualizes hourly temperature from the One Call API timemachine
              endpoint.
            </p>
          </section>

          <HistoryChart history={data} units={units} />
        </>
      )}

      <AdvancedPanel title="Advanced historical weather data" data={raw} />
    </div>
  );
}

