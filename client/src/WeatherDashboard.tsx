
import { useEffect, useMemo, useState } from "react";
import { WeatherPanel } from "./components/WeatherPanel";
import { mockRegions } from "./data/mockWeatherData";
import type { City, Region, UnitSystem, WeatherDay } from "./types/weather";
import {
  getCities,
  getCityWeather,
  getRegionWeather,
} from "./services/weatherApi";
import { filterByDateRange } from "./utils/dateUtils";
import { getStatistics } from "./utils/weatherCalculations";

export function WeatherDashboard() {
  const [unit, setUnit] = useState<UnitSystem>("metric");

  const [cities, setCities] = useState<City[]>([]);
  const [selectedCity, setSelectedCity] = useState<number>(0);
  const [cityLoading, setCityLoading] = useState(true);
  const [cityError, setCityError] = useState<string | null>(null);

  const [cityWeatherLoading, setCityWeatherLoading] = useState(false);
  const [cityWeatherError, setCityWeatherError] = useState<string | null>(null);

  const [selectedRegion, setSelectedRegion] = useState<Region>(mockRegions[0]);
  const [regionWeatherLoading, setRegionWeatherLoading] = useState(false);
  const [regionWeatherError, setRegionWeatherError] = useState<string | null>(null);

  const [cityStartDate, setCityStartDate] = useState("2023-01-01");
  const [cityEndDate, setCityEndDate] = useState("2023-01-10");
  const [regionStartDate, setRegionStartDate] = useState("2023-01-01");
  const [regionEndDate, setRegionEndDate] = useState("2023-01-10");

  const [cityData, setCityData] = useState<WeatherDay[]>([]);
  const [regionData, setRegionData] = useState<WeatherDay[]>([]);

  useEffect(() => {
    let cancelled = false;

    async function loadCities() {
      try {
        setCityLoading(true);
        setCityError(null);

        const result = await getCities();

        if (cancelled) return;

        setCities(result);

        if (result.length > 0) {
          setSelectedCity(Number(result[0].id));
        }
      } catch (error) {
        if (cancelled) return;

        setCityError(
          error instanceof Error
            ? error.message
            : "Nem sikerült betölteni a városokat.",
        );
      } finally {
        if (!cancelled) {
          setCityLoading(false);
        }
      }
    }

    loadCities();

    return () => {
      cancelled = true;
    };
  }, []);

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

  async function applyCityFilters() {
    if (!selectedCity) {
      setCityWeatherError("Válassz ki egy várost!");
      return;
    }

    if (cityStartDate > cityEndDate) {
      setCityWeatherError(
        "A kezdődátum nem lehet későbbi a végdátumnál.",
      );
      return;
    }

    try {
      setCityWeatherLoading(true);
      setCityWeatherError(null);

      const result = await getCityWeather(
        selectedCity,
        cityStartDate,
        cityEndDate,
      );

      setCityData(result);
    } catch (error) {
      setCityData([]);

      setCityWeatherError(
        error instanceof Error
          ? error.message
          : "Nem sikerült betölteni a városi időjárási adatokat.",
      );
    } finally {
      setCityWeatherLoading(false);
    }
  }

  async function applyRegionFilters() {
    if (regionStartDate > regionEndDate) {
      setRegionWeatherError(
        "A kezdődátum nem lehet későbbi a végdátumnál.",
      );
      return;
    }

    try {
      setRegionWeatherLoading(true);
      setRegionWeatherError(null);

      const result = await getRegionWeather(
        selectedRegion,
        regionStartDate,
        regionEndDate,
      );

      setRegionData(result);
    } catch (error) {
      setRegionData([]);

      setRegionWeatherError(
        error instanceof Error
          ? error.message
          : "Nem sikerült betölteni a régiós időjárási adatokat.",
      );
    } finally {
      setRegionWeatherLoading(false);
    }
  }

  const selectedCityName =
    cities.find((city) => Number(city.id) === selectedCity)?.name ?? "";

  return (
    <main className="weather-page">
      <header className="weather-hero">
        <div className="weather-hero-overlay" />

        <div className="weather-hero-content">
          <p className="weather-eyebrow">METEOROLÓGIAI ADATOK</p>
          <h1>Weather Dashboard</h1>
          <p>
            Időjárási adatok, hőmérsékleti értékek és statisztikák
            áttekintése egyetlen felületen.
          </p>
        </div>

        <span className="weather-hero-caption">
          Magyarország időjárása
        </span>
      </header>

      <div className="weather-container">
        <div className="weather-toolbar">
          <div>
            <h2>Időjárási áttekintés</h2>
            <p>Válassz mértékegységet az adatok megjelenítéséhez.</p>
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
        </div>

        <div className="weather-panels">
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
            <div className="weather-controls">
              <label className="weather-field">
                <span>VÁROS KIVÁLASZTÁSA</span>

                <select
                  value={selectedCity}
                  onChange={(event) =>
                    setSelectedCity(Number(event.target.value))
                  }
                  disabled={
                    cityLoading ||
                    cityError !== null ||
                    cities.length === 0
                  }
                >
                  {cityLoading && (
                    <option value={0}>Városok betöltése...</option>
                  )}

                  {!cityLoading && cities.length === 0 && (
                    <option value={0}>Nincs elérhető város</option>
                  )}

                  {cities.map((city) => (
                    <option key={city.id} value={city.id}>
                      {city.name}
                    </option>
                  ))}
                </select>
              </label>

              {cityError && (
                <p role="alert" className="weather-empty">
                  {cityError}
                </p>
              )}

              {!cityLoading && !cityError && selectedCityName && (
                <div className="weather-selected-info city-info">
                  <span>Kiválasztott város</span>
                  <strong>{selectedCityName}</strong>
                </div>
              )}

              {cityWeatherLoading && (
                <p className="weather-empty">
                  Időjárási adatok betöltése...
                </p>
              )}

              {cityWeatherError && (
                <p role="alert" className="weather-empty">
                  {cityWeatherError}
                </p>
              )}
            </div>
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
            <div className="weather-controls">
              <label className="weather-field">
                <span>RÉGIÓ KIVÁLASZTÁSA</span>

                <select
                  value={selectedRegion}
                  onChange={(event) =>
                    setSelectedRegion(event.target.value as Region)
                  }
                >
                  {mockRegions.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>
              </label>

              <div className="weather-selected-info region-info">
                <span>Kiválasztott régió</span>
                <strong>{selectedRegion}</strong>
              </div>

              {regionWeatherLoading && (
                <p className="weather-empty">
                  Régiós adatok betöltése...
                </p>
              )}

              {regionWeatherError && (
                <p role="alert" className="weather-empty">
                  {regionWeatherError}
                </p>
              )}
            </div>
          </WeatherPanel>
        </div>

        <footer className="weather-footer">
          Weather Dashboard · Meteorológiai adatok és statisztikák
        </footer>
      </div>
    </main>
  );
}
