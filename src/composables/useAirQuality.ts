import { getAirPollution } from '@/api/weatherApi';

interface Coordinates {
  lat: number;
  lon: number;
}

interface AirPollutionResponse {
  list: Array<{
    main: {
      aqi: number;
    };
  }>;
}

export async function useAirQuality(coordinates: Coordinates) {
  const { lat, lon } = coordinates;

  const airRes = await getAirPollution(lat, lon) as { data: AirPollutionResponse };
  const aqiValue = airRes.data.list[0].main.aqi;

  const aqiLevels = ['Хороше', 'Задовільне', 'Помірне', 'Погане', 'Дуже погане'];
  const airQuality = { aqi: aqiValue, level: aqiLevels[aqiValue - 1] || 'Невідомо' };

  return { airQuality };
}
