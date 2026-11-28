import type { UnitSystem, WeatherDay } from "../types/weather";
import {
  convertTemperature,
  getTemperatureUnit,
} from "../utils/unitConversions";

interface WeatherChartProps {
  data: WeatherDay[];
  unit: UnitSystem;
}

export function WeatherChart({ data, unit }: WeatherChartProps) {
  if (data.length === 0) return null;

  const width = 700;
  const height = 220;
  const padding = 35;

  const values = data.flatMap((item) => [
    convertTemperature(item.minTemperature, unit),
    convertTemperature(item.maxTemperature, unit),
  ]);

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const getX = (index: number) =>
    padding + (index / Math.max(data.length - 1, 1)) * (width - padding * 2);

  const getY = (value: number) =>
    height - padding - ((value - min) / range) * (height - padding * 2);

  const minPoints = data
    .map(
      (item, index) =>
        `${getX(index)},${getY(convertTemperature(item.minTemperature, unit))}`,
    )
    .join(" ");

  const maxPoints = data
    .map(
      (item, index) =>
        `${getX(index)},${getY(convertTemperature(item.maxTemperature, unit))}`,
    )
    .join(" ");

  return (
    <div className="chart-container">
      <div className="chart-heading">
        <h3>Hőmérséklet alakulása</h3>
        <span>{getTemperatureUnit(unit)}</span>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="weather-chart">
        {[0, 1, 2, 3].map((line) => {
          const y = padding + (line / 3) * (height - padding * 2);

          return (
            <line
              key={line}
              x1={padding}
              x2={width - padding}
              y1={y}
              y2={y}
              className="chart-grid-line"
            />
          );
        })}

        <polyline points={maxPoints} className="chart-line chart-max" />
        <polyline points={minPoints} className="chart-line chart-min" />

        {data.map((item, index) => (
          <circle
            key={item.date}
            cx={getX(index)}
            cy={getY(convertTemperature(item.maxTemperature, unit))}
            r="3"
            className="chart-point"
          />
        ))}
      </svg>

      <div className="chart-legend">
        <span className="legend-max">Maximum</span>
        <span className="legend-min">Minimum</span>
      </div>
    </div>
  );
}