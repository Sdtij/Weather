// src/context - Global weather-related state shared across pages.
import React, { createContext, useContext, useState } from 'react';

const WeatherContext = createContext(null);

export function WeatherProvider({ children }) {
  const [city, setCity] = useState('New York');
  const [units, setUnits] = useState('metric'); // 'metric' | 'imperial'

  const value = {
    city,
    setCity,
    units,
    setUnits
  };

  return (
    <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>
  );
}

export function useWeatherContext() {
  const ctx = useContext(WeatherContext);
  if (!ctx) {
    throw new Error('useWeatherContext must be used within WeatherProvider');
  }
  return ctx;
}

