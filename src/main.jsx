import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { WeatherProvider } from './context/WeatherContext.jsx';

// Entry point: mounts React app and wraps it with global providers.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <WeatherProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </WeatherProvider>
    </ThemeProvider>
  </React.StrictMode>
);

