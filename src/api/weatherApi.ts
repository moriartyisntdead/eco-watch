import axios from 'axios';
import type { WeatherNowResponse, ForecastResponse } from '@/types/weather';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const api = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  params: {
    appid: API_KEY,
    units: 'metric',
    lang: 'uk',
  },
});

const locationParams = (location: string | { lat: number; lon: number }) => {
  if (typeof location === 'string') {
    return { q: location };
  }

  return { lat: location.lat, lon: location.lon };
};

export function getWeatherNow(location: string | { lat: number; lon: number }) {
  return api.get<WeatherNowResponse>('/weather', {
    params: locationParams(location),
  });
}

export function getForecast(location: string | { lat: number; lon: number }) {
  return api.get<ForecastResponse>('/forecast', {
    params: locationParams(location),
  });
}

export function getAirPollution(lat: number, lon: number) {
  return api.get('/air_pollution', {
    params: { lat, lon },
  });
}
