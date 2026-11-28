import type { WeatherDay, WeatherStatistics } from "../types/weather";

export function getAverage(values: number[]): number {
  if (values.length === 0) return 0;

  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function getMedian(values: number[]): number {
  if (values.length === 0) return 0;

  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);

  return sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle];
}

export function getMode(values: number[]): number {
  if (values.length === 0) return 0;

  const frequencies = new Map<number, number>();

  values.forEach((value) => {
    const rounded = Math.round(value * 10) / 10;
    frequencies.set(rounded, (frequencies.get(rounded) ?? 0) + 1);
  });

  let mode = values[0];
  let maxFrequency = 0;

  frequencies.forEach((frequency, value) => {
    if (frequency > maxFrequency) {
      maxFrequency = frequency;
      mode = value;
    }
  });

  return mode;
}

export function getStatistics(data: WeatherDay[]): WeatherStatistics {
  const minTemperatures = data.map((item) => item.minTemperature);
  const maxTemperatures = data.map((item) => item.maxTemperature);
  const averageTemperatures = data.map(
    (item) => (item.minTemperature + item.maxTemperature) / 2,
  );
  const precipitation = data.map((item) => item.precipitation);

  return {
    minTemperature: Math.min(...minTemperatures),
    maxTemperature: Math.max(...maxTemperatures),
    averageTemperature: getAverage(averageTemperatures),
    precipitation: precipitation.reduce((sum, value) => sum + value, 0),

    medianMinTemperature: getMedian(minTemperatures),
    medianMaxTemperature: getMedian(maxTemperatures),
    medianAverageTemperature: getMedian(averageTemperatures),
    medianPrecipitation: getMedian(precipitation),

    modeMinTemperature: getMode(minTemperatures),
    modeMaxTemperature: getMode(maxTemperatures),
    modeAverageTemperature: getMode(averageTemperatures),
    modePrecipitation: getMode(precipitation),
  };
}