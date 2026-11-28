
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
      icon: "❄️",
      className: "stat-blue",
    },
    {
      label: "Maximum hőmérséklet",
      value: `${convertTemperature(statistics.maxTemperature, unit).toFixed(1)} ${temperatureUnit}`,
      icon: "☀️",
      className: "stat-orange",
    },
    {
      label: "Átlaghőmérséklet",
      value: `${convertTemperature(statistics.averageTemperature, unit).toFixed(1)} ${temperatureUnit}`,
      icon: "🌡️",
      className: "stat-sky",
    },
    {
      label: "Összes csapadék",
      value: `${convertPrecipitation(statistics.precipitation, unit).toFixed(2)} ${precipitationUnit}`,
      icon: "🌧️",
      className: "stat-green",
    },
  ];

  return (
    <div className="weather-section">
      <h3>Időjárási statisztikák</h3>

      <div className="weather-stats-grid">
        {cards.map((card) => (
          <div className="weather-stat-card" key={card.label}>
            <div className="weather-stat-top">
              <span className="weather-stat-label">{card.label}</span>
              <span className="weather-stat-icon">{card.icon}</span>
            </div>

            <div className={`weather-stat-value ${card.className}`}>
              {card.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
