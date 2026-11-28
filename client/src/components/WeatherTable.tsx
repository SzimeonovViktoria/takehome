
import type { UnitSystem, WeatherDay } from "../types/weather";
import { formatDate } from "../utils/dateUtils";
import {
  getMedian,
  getMode,
} from "../utils/weatherCalculations";
import {
  convertTemperature,
  convertPrecipitation,
  getTemperatureUnit,
  getPrecipitationUnit,
} from "../utils/unitConversions";

interface WeatherTableProps {
  data: WeatherDay[];
  unit: UnitSystem;
}

export function WeatherTable({ data, unit }: WeatherTableProps) {
  const temperatureUnit = getTemperatureUnit(unit);
  const precipitationUnit = getPrecipitationUnit(unit);

  const minValues = data.map((item) =>
    convertTemperature(item.minTemperature, unit),
  );

  const maxValues = data.map((item) =>
    convertTemperature(item.maxTemperature, unit),
  );

  const averageValues = data.map((item) =>
    convertTemperature(
      (item.minTemperature + item.maxTemperature) / 2,
      unit,
    ),
  );

  const precipitationValues = data.map((item) =>
    convertPrecipitation(item.precipitation, unit),
  );

  const footerRows = [
    {
      label: "Medián",
      values: [
        getMedian(minValues),
        getMedian(maxValues),
        getMedian(averageValues),
        getMedian(precipitationValues),
      ],
    },
    {
      label: "Módusz",
      values: [
        getMode(minValues),
        getMode(maxValues),
        getMode(averageValues),
        getMode(precipitationValues),
      ],
    },
  ];

  return (
    <div className="weather-section">
      <div className="weather-table-heading">
        <h3>Napi időjárási adatok</h3>
        <span>{data.length} nap</span>
      </div>

      <div className="weather-table-scroll">
        <table className="weather-table">
          <thead>
            <tr>
              <th>Dátum</th>
              <th>Minimum ({temperatureUnit})</th>
              <th>Maximum ({temperatureUnit})</th>
              <th>Átlag ({temperatureUnit})</th>
              <th>Csapadék ({precipitationUnit})</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.date}>
                <td className="date-cell">{formatDate(item.date)}</td>
                <td>
                  {convertTemperature(item.minTemperature, unit).toFixed(1)}
                </td>
                <td>
                  {convertTemperature(item.maxTemperature, unit).toFixed(1)}
                </td>
                <td>
                  {convertTemperature(
                    (item.minTemperature + item.maxTemperature) / 2,
                    unit,
                  ).toFixed(1)}
                </td>
                <td>
                  {convertPrecipitation(item.precipitation, unit).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>

          <tfoot>
            {footerRows.map((row) => (
              <tr key={row.label}>
                <th>{row.label}</th>
                {row.values.map((value, index) => (
                  <td key={index}>{value.toFixed(1)}</td>
                ))}
              </tr>
            ))}
          </tfoot>
        </table>
      </div>
    </div>
  );
}
