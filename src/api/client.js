// src/api - Axios client and low-level API utilities.
import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

if (!API_KEY) {
  // eslint-disable-next-line no-console
  console.warn(
    'VITE_WEATHER_API_KEY is not set. Please configure it in a .env file.'
  );
}

export const apiClient = axios.create({
  baseURL: 'https://api.openweathermap.org',
  timeout: 10000
});

apiClient.interceptors.request.use((config) => {
  const nextConfig = { ...config };
  nextConfig.params = nextConfig.params || {};

  if (API_KEY) {
    nextConfig.params.appid = API_KEY;
  }

  return nextConfig;
});

