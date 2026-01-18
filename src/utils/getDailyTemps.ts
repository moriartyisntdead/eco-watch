import { ForecastItem } from '@/types/weather';

export function getDailyTemps(forecastList: ForecastItem[], date?: string) {
  const day = date || forecastList[0].dt_txt.slice(0, 10);
  const todayForecasts = forecastList.filter(item => item.dt_txt.startsWith(day));

  if (!todayForecasts.length) {
    return { currentTemp: null, tempMin: null, tempMax: null };
  }

  const temps = todayForecasts.map(f => f.main.temp);

  return {
    currentTemp: temps[0],
    tempMin: Math.min(...temps),
    tempMax: Math.max(...temps),
  };
}
