import type { WeatherStatistics, UnitSystem } from "../types/weather";
import {
  convertTemperature,
  convertPrecipitation,
  getTemperatureUnit,
  getPrecipitationUnit,
} from "../utils/unitConversions";

interface StatisticsCardsProps {
  statistics: WeatherStatistics;
  unit: UnitSystem;
}

export function StatisticsCards({ statistics, unit }: StatisticsCardsProps) {
  const temperatureUnit = getTemperatureUnit(unit);
  const precipitationUnit = getPrecipitationUnit(unit);

  const cards = [
    {
      label: "Minimum hőmérséklet",
      value: `${convertTemperature(statistics.minTemperature, unit).toFixed(1)} ${temperatureUnit}`,
    },
    {
      label: "Maximum hőmérséklet",
      value: `${convertTemperature(statistics.maxTemperature, unit).toFixed(1)} ${temperatureUnit}`,
    },
    {
      label: "Átlaghőmérséklet",
      value: `${convertTemperature(statistics.averageTemperature, unit).toFixed(1)} ${temperatureUnit}`,
    },
    {
      label: "Összes csapadék",
      value: `${convertPrecipitation(statistics.precipitation, unit).toFixed(2)} ${precipitationUnit}`,
    },
  ];

  return (
    <div className="statistics-grid">
      {cards.map((card) => (
        <div className="stat-card" key={card.label}>
          <span>{card.label}</span>
          <strong>{card.value}</strong>
        </div>
      ))}
    </div>
  );
}