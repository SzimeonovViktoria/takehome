
import type { City, Region, WeatherDay } from "../types/weather";

const API_BASE_URL = "http://localhost:8080";

/**
 * Közös HTTP kéréskezelés.
 */
async function apiRequest<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    let message = `A kérés sikertelen (${response.status})`;

    try {
      const errorData = await response.json();

      if (typeof errorData.error === "string") {
        message = errorData.error;
      }
    } catch {
      // Ha nem JSON a hibaüzenet, marad az alapértelmezett üzenet.
    }

    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

/**
 * A backendről érkező időjárási adatok normalizálása.
 */
function normalizeWeatherRows(rows: WeatherDay[]): WeatherDay[] {
  return rows.map((row) => ({
    date: row.date,
    minTemperature: Number(row.minTemperature),
    maxTemperature: Number(row.maxTemperature),
    precipitation: Number(row.precipitation),
  }));
}

/**
 * Lekéri az összes elérhető várost.
 */
export async function getCities(): Promise<City[]> {
  return apiRequest<City[]>(`${API_BASE_URL}/cities`);
}

/**
 * Lekéri egy város időjárási adatait a megadott időszakra.
 */
export async function getCityWeather(
  cityId: number,
  startDate: string,
  endDate: string,
): Promise<WeatherDay[]> {
  const params = new URLSearchParams({
    cityId: String(cityId),
    startDate,
    endDate,
  });

  const rows = await apiRequest<WeatherDay[]>(
    `${API_BASE_URL}/weather/city?${params.toString()}`,
  );

  return normalizeWeatherRows(rows);
}

/**
 * Lekéri egy régió átlagolt időjárási adatait a megadott időszakra.
 */
export async function getRegionWeather(
  region: Region,
  startDate: string,
  endDate: string,
): Promise<WeatherDay[]> {
  const params = new URLSearchParams({
    region,
    startDate,
    endDate,
  });

  const rows = await apiRequest<WeatherDay[]>(
    `${API_BASE_URL}/weather/region?${params.toString()}`,
  );

  return normalizeWeatherRows(rows);
}
