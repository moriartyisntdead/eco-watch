import { useAirQuality } from '@/composables/useAirQuality';
import type { WeatherNowResponse, ForecastResponse, DailyWeatherUI } from '@/types/weather';
import { getDailyTemps } from '@/utils/getDailyTemps';

export async function weatherMapper(
  now: WeatherNowResponse,
  forecast: ForecastResponse
): Promise<DailyWeatherUI> {
  const { currentTemp, tempMin, tempMax } = getDailyTemps(forecast.list);
  const { airQuality } = await useAirQuality({ lat: now.coord.lat, lon: now.coord.lon });

  return {
    cityName: now.name,
    temp: currentTemp !== null ? Math.round(currentTemp) : Math.round(now.main.temp),
    feelsLike: Math.round(now.main.feels_like),
    tempMin: tempMin !== null ? Math.round(tempMin) : Math.round(now.main.temp_min),
    tempMax: tempMax !== null ? Math.round(tempMax) : Math.round(now.main.temp_max),
    description: now.weather[0]?.description || '',
    icon: now.weather[0]?.icon || '',
    humidity: now.main.humidity,
    airQuality,
  };
}
