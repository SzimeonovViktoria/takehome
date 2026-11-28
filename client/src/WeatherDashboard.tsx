import { useMemo, useState } from "react";
import { WeatherPanel } from "./components/WeatherPanel";
import { mockCities, mockCityWeather, mockRegions, mockRegionWeather } from "./data/mockWeatherData";
import type { Region, UnitSystem, WeatherDay } from "./types/weather";
import { filterByDateRange } from "./utils/dateUtils";
import { getStatistics } from "./utils/weatherCalculations";

export function WeatherDashboard() {
  const [unit, setUnit] = useState<UnitSystem>("metric");

  const [selectedCity, setSelectedCity] = useState(mockCities[0].id);
  const [selectedRegion, setSelectedRegion] = useState<Region>(mockRegions[0]);

  const [cityStartDate, setCityStartDate] = useState("2023-01-01");
  const [cityEndDate, setCityEndDate] = useState("2023-01-10");
  const [regionStartDate, setRegionStartDate] = useState("2023-01-01");
  const [regionEndDate, setRegionEndDate] = useState("2023-01-10");

  const [cityData, setCityData] = useState<WeatherDay[]>(mockCityWeather);
  const [regionData, setRegionData] = useState<WeatherDay[]>(mockRegionWeather);

  const filteredCityData = useMemo(
    () => filterByDateRange(cityData, cityStartDate, cityEndDate),
    [cityData, cityStartDate, cityEndDate],
  );

  const filteredRegionData = useMemo(
    () => filterByDateRange(regionData, regionStartDate, regionEndDate),
    [regionData, regionStartDate, regionEndDate],
  );

  const cityStatistics = useMemo(
    () => getStatistics(filteredCityData),
    [filteredCityData],
  );

  const regionStatistics = useMemo(
    () => getStatistics(filteredRegionData),
    [filteredRegionData],
  );

  const selectedCityName =
    mockCities.find((city) => city.id === selectedCity)?.name ?? "";

  // A valódi API bekötésekor ezek a függvények fetch hívásokat végeznek.
  function applyCityFilters() {
    setCityData(
      filterByDateRange(mockCityWeather, cityStartDate, cityEndDate),
    );
  }

  function applyRegionFilters() {
    setRegionData(
      filterByDateRange(mockRegionWeather, regionStartDate, regionEndDate),
    );
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <span className="eyebrow">METEOROLÓGIAI ADATOK</span>
          <h1>Weather Dashboard</h1>
          <p>Időjárási adatok és statisztikák áttekintése</p>
        </div>

        <div className="unit-switch">
          <button
            className={unit === "metric" ? "active" : ""}
            onClick={() => setUnit("metric")}
          >
            °C / mm
          </button>
          <button
            className={unit === "imperial" ? "active" : ""}
            onClick={() => setUnit("imperial")}
          >
            °F / in
          </button>
        </div>
      </header>

      <WeatherPanel
        title="Városi időjárás"
        subtitle="Egy kiválasztott város napi adatai"
        startDate={cityStartDate}
        endDate={cityEndDate}
        unit={unit}
        data={filteredCityData}
        statistics={cityStatistics}
        onStartDateChange={setCityStartDate}
        onEndDateChange={setCityEndDate}
        onApply={applyCityFilters}
      >
        <select
          value={selectedCity}
          onChange={(event) => setSelectedCity(Number(event.target.value))}
        >
          {mockCities.map((city) => (
            <option key={city.id} value={city.id}>
              {city.name}
            </option>
          ))}
        </select>
      </WeatherPanel>

      <WeatherPanel
        title="Régiós időjárás"
        subtitle="A régió városainak átlagolt napi adatai"
        startDate={regionStartDate}
        endDate={regionEndDate}
        unit={unit}
        data={filteredRegionData}
        statistics={regionStatistics}
        onStartDateChange={setRegionStartDate}
        onEndDateChange={setRegionEndDate}
        onApply={applyRegionFilters}
      >
        <select
          value={selectedRegion}
          onChange={(event) => setSelectedRegion(event.target.value as Region)}
        >
          {mockRegions.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </select>
      </WeatherPanel>
    </main>
  );
}