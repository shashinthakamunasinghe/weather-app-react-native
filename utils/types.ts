export interface WeatherData {
  temperature: number;
  windspeed: number;
  sunrise: string;
  sunset: string;
  weathercode: number;
}

export interface WeatherAPIResponse {
  current_weather: {
    temperature: number;
    windspeed: number;
    weathercode: number;
  };
  daily: {
    sunrise: string[];
    sunset: string[];
  };
}
