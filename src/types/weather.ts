export interface WeatherNowResponse {
  coord: {
    lon: number
    lat: number
  }
  weather: {
    id: number
    main: string
    description: string
    icon: string
  }[]
  main: {
    temp: number
    feels_like: number
    temp_min: number
    temp_max: number
    pressure: number
    humidity: number
  }
  wind: {
    speed: number
    deg: number
  }
  sys: {
    country: string
    sunrise: number
    sunset: number
  }
  name: string
}

export interface ForecastResponse {
  city: {
    id: number
    name: string
    coord: {
      lat: number
      lon: number
    }
    country: string
    timezone: number
  }
  list: {
    dt: number
    main: {
      temp: number
      temp_min: number
      temp_max: number
      pressure: number
      humidity: number
    }
    weather: {
      id: number
      main: string
      description: string
      icon: string
    }[]
    dt_txt: string
  }[]
}

export type ForecastItem = {
  dt_txt: string
  main: {
    temp: number
    temp_min: number
    temp_max: number
  }
};

export interface WeatherResponse {
  name: string
  coord: {
    lat: number
    lon: number
  }
  main: {
    temp: number
    feels_like: number
    temp_min: number
    temp_max: number
    pressure: number
    humidity: number
  }
  weather: {
    main: string
    description: string
    icon: string
  }[]
  wind: {
    speed: number
    deg: number
    gust?: number
  }
}

export interface DailyWeatherUI {
  cityName: string;
  name?: string;
  temp: number;
  feelsLike: number;
  tempMin: number;
  tempMax: number;
  description: string;
  icon: string;
  humidity: number;
  airQuality?: {
    aqi: number;
    level: string;
  };
  aiTips?: {
    avgTemp: string;
    recordHigh: { temp: string | number; year: string | number };
    recordLow: { temp: string | number; year: string | number };
    history: string;
    clothing: string;
  };
}
