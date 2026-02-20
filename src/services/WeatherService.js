// src/services - Business-logic services that orchestrate API calls.
import { apiClient } from '../api/client.js';

const CURRENT_ENDPOINT = '/data/2.5/weather';
const GEO_ENDPOINT = '/geo/1.0/direct';
const HISTORY_ENDPOINT = '/data/3.0/onecall/timemachine';

async function geocodeCity(city) {
  if (!city) {
    throw new Error('City name is required');
  }

  const response = await apiClient.get(GEO_ENDPOINT, {
    params: {
      q: city,
      limit: 1
    }
  });

  const [location] = response.data || [];
  if (!location) {
    throw new Error('City not found');
  }

  return {
    name: location.name,
    lat: location.lat,
    lon: location.lon,
    country: location.country,
    state: location.state
  };
}

export async function fetchCurrentWeatherByCity(city, units = 'metric') {
  if (!city) {
    throw new Error('City name is required');
  }

  const response = await apiClient.get(CURRENT_ENDPOINT, {
    params: {
      q: city,
      units
    }
  });

  return response.data;
}

export async function fetchHistoricalWeatherByCityAndDate(
  city,
  date,
  units = 'metric'
) {
  if (!city) {
    throw new Error('City name is required');
  }
  if (!date) {
    throw new Error('Date is required');
  }

  const location = await geocodeCity(city);

  const targetDate = new Date(date);
  const unixTimestamp = Math.floor(targetDate.getTime() / 1000);

  const response = await apiClient.get(HISTORY_ENDPOINT, {
    params: {
      lat: location.lat,
      lon: location.lon,
      dt: unixTimestamp,
      units
    }
  });

  return {
    location,
    data: response.data
  };
}

export const WeatherService = {
  fetchCurrentWeatherByCity,
  fetchHistoricalWeatherByCityAndDate
};

