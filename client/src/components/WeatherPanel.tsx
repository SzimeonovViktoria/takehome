
import type { ReactNode } from "react";
import type {
  UnitSystem,
  WeatherDay,
  WeatherStatistics,
} from "../types/weather";

import { DateFilters } from "./DateFilters";
import { StatisticsCards } from "./StatisticsCards";
import { WeatherChart } from "./WeatherChart";
import { WeatherTable } from "./WeatherTable";

interface WeatherPanelProps {
  title: string;
  subtitle: string;
  startDate: string;
  endDate: string;
  unit: UnitSystem;
  data: WeatherDay[];
  statistics: WeatherStatistics;
  children?: ReactNode;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
  onApply: () => void;
}

export function WeatherPanel({
  title,
  subtitle,
  startDate,
  endDate,
  unit,
  data,
  statistics,
  children,
  onStartDateChange,
  onEndDateChange,
  onApply,
}: WeatherPanelProps) {
  return (
    <section className="weather-panel">
      <div className="weather-panel-header">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        {children}
      </div>

      <div className="weather-panel-body">
        <DateFilters
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={onStartDateChange}
          onEndDateChange={onEndDateChange}
          onApply={onApply}
        />

        {data.length === 0 ? (
          <p className="weather-empty">
            Nincs megjeleníthető adat erre az időszakra.
          </p>
        ) : (
          <>
            <StatisticsCards
              statistics={statistics}
              unit={unit}
            />
            <WeatherChart data={data} unit={unit} />
            <WeatherTable data={data} unit={unit} />
          </>
        )}
      </div>
    </section>
  );
}
