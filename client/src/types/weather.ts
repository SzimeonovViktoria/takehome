export interface WeatherDay {
  date: string;
  minTemperature: number;
  maxTemperature: number;
  precipitation: number;
}

export interface WeatherStatistics {
  minTemperature: number;
  maxTemperature: number;
  averageTemperature: number;
  precipitation: number;
  medianMinTemperature: number;
  medianMaxTemperature: number;
  medianAverageTemperature: number;
  medianPrecipitation: number;
  modeMinTemperature: number;
  modeMaxTemperature: number;
  modeAverageTemperature: number;
  modePrecipitation: number;
}