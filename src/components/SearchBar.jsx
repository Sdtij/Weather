// Debounced search input for querying weather by city name.
import React, { useEffect, useState } from 'react';

const DEBOUNCE_MS = 500;

export function SearchBar({ value, onSearch }) {
  const [input, setInput] = useState(value || '');

  useEffect(() => {
    setInput(value || '');
  }, [value]);

  useEffect(() => {
    const id = setTimeout(() => {
      if (input && input.trim()) {
        onSearch?.(input.trim());
      }
    }, DEBOUNCE_MS);
    return () => clearTimeout(id);
  }, [input, onSearch]);

  return (
    <div className="w-full max-w-xs">
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
          🔍
        </span>
        <input
          type="search"
          className="w-full rounded-full border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs shadow-sm outline-none ring-sky-500/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-500"
          placeholder="Search city (e.g. London)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </div>
    </div>
  );
}

