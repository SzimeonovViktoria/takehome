
export type Region =
  | "Dunántúl"
  | "Közép-Magyarország"
  | "Észak és Alföld";

export type UnitSystem = "metric" | "imperial";

export interface City {
  id: number;
  name: string;
  region: Region;
}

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
