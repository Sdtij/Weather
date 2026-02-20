// src/routes - Centralized route configuration using React Router.
import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { CurrentWeatherPage } from '../pages/CurrentWeatherPage.jsx';
import { HistoricalWeatherPage } from '../pages/HistoricalWeatherPage.jsx';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<CurrentWeatherPage />} />
      <Route path="/history" element={<HistoricalWeatherPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

