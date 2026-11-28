import type { UnitSystem } from "../types/weather";

export function convertTemperature(
  value: number,
  unit: UnitSystem,
): number {
  return unit === "imperial" ? (value * 9) / 5 + 32 : value;
}

export function convertPrecipitation(
  value: number,
  unit: UnitSystem,
): number {
  return unit === "imperial" ? value / 25.4 : value;
}

export function getTemperatureUnit(unit: UnitSystem): string {
  return unit === "imperial" ? "°F" : "°C";
}

export function getPrecipitationUnit(unit: UnitSystem): string {
  return unit === "imperial" ? "in" : "mm";
}