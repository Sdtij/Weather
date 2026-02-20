import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';
import { formatTemperature } from '../utils/formatters.js';

export function HistoryChart({ history, units }) {
  if (!history?.data?.hourly || !Array.isArray(history.data.hourly)) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-400">
        No hourly data available for this date. Try another date or city.
      </div>
    );
  }

  const data = history.data.hourly.map((point) => {
    const date = new Date(point.dt * 1000);
    return {
      time: date.toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit'
      }),
      temp: point.temp
    };
  });

  return (
    <section className="card fade-in">
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <div>
          <div className="card-title mb-1 text-xs">Temperature trend</div>
          <div className="text-sm font-medium">Hourly temperature</div>
        </div>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="time"
              tick={{ fontSize: 10, fill: '#64748b' }}
              tickLine={false}
              axisLine={{ stroke: '#cbd5f5' }}
            />
            <YAxis
              tick={{ fontSize: 10, fill: '#64748b' }}
              tickLine={false}
              axisLine={{ stroke: '#cbd5f5' }}
              tickFormatter={(value) => formatTemperature(value, units)}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderRadius: '0.75rem',
                border: '1px solid #1e293b',
                fontSize: '0.75rem'
              }}
              labelStyle={{ color: '#e2e8f0' }}
              itemStyle={{ color: '#e2e8f0' }}
              formatter={(value) => formatTemperature(value, units)}
            />
            <Line
              type="monotone"
              dataKey="temp"
              stroke="#0ea5e9"
              strokeWidth={2}
              dot={{ r: 2, strokeWidth: 1 }}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

