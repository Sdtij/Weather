import React from 'react';
import {
  formatPressure,
  formatSpeed,
  formatTemperature,
  formatTimeFromUnix
} from '../utils/formatters.js';

export function WeatherCard({ data, units }) {
  if (!data) return null;

  const {
    name,
    sys,
    main,
    weather: weatherArr,
    wind,
    timezone
  } = data || {};
  const weather = weatherArr?.[0];

  const iconUrl = weather?.icon
    ? `https://openweathermap.org/img/wn/${weather.icon}@2x.png`
    : null;

  return (
    <section className="card fade-in">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          {iconUrl && (
            <img
              src={iconUrl}
              alt={weather?.description || 'Weather icon'}
              className="h-16 w-16"
            />
          )}
          <div>
            <h2 className="text-xl font-semibold leading-tight md:text-2xl">
              {name}
              {sys?.country ? (
                <span className="ml-2 text-base text-slate-500 dark:text-slate-400">
                  {sys.country}
                </span>
              ) : null}
            </h2>
            <p className="text-sm capitalize text-slate-500 dark:text-slate-400">
              {weather?.description || 'Current conditions'}
            </p>
          </div>
        </div>

        <div className="flex items-end gap-6">
          <div className="text-5xl font-semibold leading-none md:text-6xl">
            {formatTemperature(main?.temp, units)}
          </div>
          <div className="space-y-1 text-xs text-slate-500 dark:text-slate-400">
            <div>
              Feels like{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {formatTemperature(main?.feels_like, units)}
              </span>
            </div>
            <div>
              Min{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {formatTemperature(main?.temp_min, units)}
              </span>{' '}
              · Max{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {formatTemperature(main?.temp_max, units)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <MetricTile
          label="Humidity"
          value={main?.humidity != null ? `${main.humidity}%` : '-'}
        />
        <MetricTile
          label="Wind"
          value={formatSpeed(wind?.speed, units)}
          helper={wind?.deg != null ? `${wind.deg}°` : undefined}
        />
        <MetricTile label="Pressure" value={formatPressure(main?.pressure)} />
        <MetricTile
          label="Sunrise / Sunset"
          value={
            sys?.sunrise
              ? `${formatTimeFromUnix(sys.sunrise, timezone)} · ${formatTimeFromUnix(
                  sys?.sunset,
                  timezone
                )}`
              : '-'
          }
        />
      </div>
    </section>
  );
}

function MetricTile({ label, value, helper }) {
  return (
    <div className="rounded-xl bg-slate-50 px-4 py-3 text-xs ring-1 ring-slate-100 dark:bg-slate-900/60 dark:ring-slate-700">
      <div className="card-title mb-1 text-[0.7rem]">{label}</div>
      <div className="card-value text-base">{value}</div>
      {helper ? (
        <div className="mt-0.5 text-[0.7rem] text-slate-500 dark:text-slate-400">
          {helper}
        </div>
      ) : null}
    </div>
  );
}

