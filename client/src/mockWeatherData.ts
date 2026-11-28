
export type Region =
  | "Dunántúl"
  | "Közép-Magyarország"
  | "Észak és Alföld";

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

// A városválasztó tesztadatai
export const mockCities: City[] = [
  { id: 1, name: "Budapest", region: "Közép-Magyarország" },
  { id: 2, name: "Debrecen", region: "Észak és Alföld" },
  { id: 3, name: "Keszthely", region: "Dunántúl" },
  { id: 4, name: "Miskolc", region: "Észak és Alföld" },
  { id: 5, name: "Nyíregyháza", region: "Észak és Alföld" },
  { id: 6, name: "Pécs", region: "Dunántúl" },
  { id: 7, name: "Sopron", region: "Dunántúl" },
  { id: 8, name: "Szeged", region: "Észak és Alföld" },
  { id: 9, name: "Szombathely", region: "Dunántúl" },
  { id: 10, name: "Szombathely", region: "Észak és Alföld" },
];

export const mockRegions: Region[] = [
  "Dunántúl",
  "Közép-Magyarország",
  "Észak és Alföld",
];

// Budapest napi időjárási adatai – tesztadatok
export const mockCityWeather: WeatherDay[] = [
  { date: "2023-01-01", minTemperature: -2.4, maxTemperature: 4.2, precipitation: 0.0 },
  { date: "2023-01-02", minTemperature: -1.8, maxTemperature: 5.6, precipitation: 1.2 },
  { date: "2023-01-03", minTemperature: 0.5, maxTemperature: 7.3, precipitation: 0.0 },
  { date: "2023-01-04", minTemperature: 1.2, maxTemperature: 8.1, precipitation: 2.4 },
  { date: "2023-01-05", minTemperature: -0.6, maxTemperature: 6.4, precipitation: 0.8 },
  { date: "2023-01-06", minTemperature: -3.1, maxTemperature: 3.8, precipitation: 0.0 },
  { date: "2023-01-07", minTemperature: -1.2, maxTemperature: 5.1, precipitation: 0.0 },
  { date: "2023-01-08", minTemperature: 0.2, maxTemperature: 6.8, precipitation: 3.6 },
  { date: "2023-01-09", minTemperature: 2.1, maxTemperature: 9.2, precipitation: 1.5 },
  { date: "2023-01-10", minTemperature: 1.4, maxTemperature: 7.7, precipitation: 0.0 },
];

// Dunántúl régió napi átlagos időjárási adatai – tesztadatok
export const mockRegionWeather: WeatherDay[] = [
  { date: "2023-01-01", minTemperature: -3.1, maxTemperature: 3.8, precipitation: 0.2 },
  { date: "2023-01-02", minTemperature: -2.2, maxTemperature: 4.9, precipitation: 1.5 },
  { date: "2023-01-03", minTemperature: -0.4, maxTemperature: 6.7, precipitation: 0.0 },
  { date: "2023-01-04", minTemperature: 0.8, maxTemperature: 7.5, precipitation: 2.1 },
  { date: "2023-01-05", minTemperature: -1.1, maxTemperature: 5.8, precipitation: 0.6 },
  { date: "2023-01-06", minTemperature: -3.6, maxTemperature: 3.2, precipitation: 0.0 },
  { date: "2023-01-07", minTemperature: -1.8, maxTemperature: 4.6, precipitation: 0.0 },
  { date: "2023-01-08", minTemperature: -0.1, maxTemperature: 6.1, precipitation: 3.2 },
  { date: "2023-01-09", minTemperature: 1.7, maxTemperature: 8.4, precipitation: 1.2 },
  { date: "2023-01-10", minTemperature: 0.9, maxTemperature: 7.1, precipitation: 0.0 },
];