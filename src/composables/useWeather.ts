import { ref } from 'vue';
import { getWeatherNow, getForecast } from '@/api/weatherApi';
import { getWeatherInsights } from '@/api/geminiApi';
import { weatherMapper } from '@/utils/weatherMapper';
import type { DailyWeatherUI } from '@/types/weather';

export function useWeather() {
  const weather = ref<DailyWeatherUI | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function load(location: string | { lat: number; lon: number }) {
    try {
      loading.value = true;
      error.value = null;

      const [nowRes, forecastRes] = await Promise.all([
        getWeatherNow(location),
        getForecast(location),
      ]);

      const baseWeather = await weatherMapper(nowRes.data, forecastRes.data);

      let cityName = nowRes.data.name;

      if (typeof location === 'string' && location.trim().length > 0) {
        cityName = location.trim().charAt(0).toUpperCase() + location.trim().slice(1);
      }

      const cacheKey = `ai-tips-${cityName}`;
      const cached = sessionStorage.getItem(cacheKey);

      if (cached) {
        weather.value = {
          ...baseWeather,
          name: cityName,
          aiTips: JSON.parse(cached),
        };

        return;
      }

      try {
        const aiTips = await getWeatherInsights(cityName, {
          temp: baseWeather.temp,
          description: baseWeather.description,
          airQuality: baseWeather.airQuality 
        });

        weather.value = { ...baseWeather, name: cityName, aiTips };
        sessionStorage.setItem(cacheKey, JSON.stringify(aiTips));
      }
      catch (aiErr: any) {
        console.warn('AI Insights failed, showing basic weather', aiErr);
        weather.value = { ...baseWeather, name: cityName };
      }
    }
    catch (err: any) {
      if (err.response?.status === 404) {
        error.value = 'Місто не знайдено.';
      }
      else {
        error.value = 'Помилка завантаження метеоданих';
      }
      console.error(err);
    }
    finally {
      loading.value = false;
    }
  }

  return { weather, loading, error, load };
}
