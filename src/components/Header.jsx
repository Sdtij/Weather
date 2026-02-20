// src/components - Reusable UI components (cards, controls, layout, etc.).
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { useWeatherContext } from '../context/WeatherContext.jsx';
import { SearchBar } from './SearchBar.jsx';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { city, setCity, units, setUnits } = useWeatherContext();

  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-sm">
            <span className="text-lg font-semibold">WX</span>
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight">
              Weather Application
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Current &amp; historical insights
            </p>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center gap-3">
          <SearchBar value={city} onSearch={setCity} />

          <div className="hidden items-center gap-1 rounded-full bg-slate-100 p-1 text-xs dark:bg-slate-800 sm:flex">
            <button
              type="button"
              onClick={() => setUnits('metric')}
              className={`rounded-full px-2 py-1 ${
                units === 'metric'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-slate-50'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              °C
            </button>
            <button
              type="button"
              onClick={() => setUnits('imperial')}
              className={`rounded-full px-2 py-1 ${
                units === 'imperial'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-slate-50'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              °F
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <nav className="hidden items-center gap-2 text-sm sm:flex">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `rounded-full px-3 py-1 text-xs font-medium ${
                  isActive
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                }`
              }
            >
              Current
            </NavLink>
            <NavLink
              to="/history"
              className={({ isActive }) =>
                `rounded-full px-3 py-1 text-xs font-medium ${
                  isActive
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                }`
              }
            >
              History
            </NavLink>
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? (
              <span className="text-lg">🌙</span>
            ) : (
              <span className="text-lg">☀️</span>
            )}
          </button>
        </div>
      </div>

      <div className="border-t border-slate-100 px-4 py-2 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:hidden">
        <nav className="flex items-center justify-between">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-full px-3 py-1 font-medium ${
                isActive
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
              }`
            }
          >
            Current
          </NavLink>
          <NavLink
            to="/history"
            className={({ isActive }) =>
              `rounded-full px-3 py-1 font-medium ${
                isActive
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
              }`
            }
          >
            History
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

