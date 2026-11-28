import type { City } from "../types/weather";

const API_BASE_URL = "http://localhost:8080";

/**
 * Lekéri az elérhető városokat a backend API-ból.
 */
export async function getCities(): Promise<City[]> {
  const response = await fetch(`${API_BASE_URL}/cities`);

  if (!response.ok) {
    throw new Error(
      `A városlista lekérése sikertelen (${response.status})`,
    );
  }

  return response.json() as Promise<City[]>;
}