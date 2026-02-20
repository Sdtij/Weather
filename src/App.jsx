// App shell: defines global layout and renders route content.
import React from 'react';
import { AppRoutes } from './routes/AppRoutes.jsx';
import { useTheme } from './context/ThemeContext.jsx';
import { Header } from './components/Header.jsx';

export default function App() {
  const { theme } = useTheme();

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors duration-300 dark:bg-slate-900 dark:text-slate-100">
        <Header />
        <main className="mx-auto max-w-6xl px-4 pb-10 pt-4">
          <AppRoutes />
        </main>
      </div>
    </div>
  );
}

