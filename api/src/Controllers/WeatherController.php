<?php

declare(strict_types=1);

namespace ADS\TakeHome\Controllers;

use ADS\TakeHome\Framework\HttpRequest;
use ADS\TakeHome\Framework\HttpResponseInterface;
use ADS\TakeHome\Framework\JsonHttpResponse;
use ADS\TakeHome\Framework\MySQL;
use ADS\TakeHome\Services\WeatherService;
use DateTimeImmutable;

class WeatherController
{
    public function __construct(
        private readonly MySQL $db,
        private readonly WeatherService $weatherService,
    ) {
    }

    /**
     * GET /cities
     * Visszaadja az elérhető városokat.
     */
    public function getCities(): HttpResponseInterface
    {
        $cities = $this->weatherService->getCities();

        return new JsonHttpResponse($cities);
    }

    /**
     * GET /weather/city?cityId=1&startDate=2023-01-01&endDate=2023-01-31
     * Visszaadja egy város időjárási adatait.
     */
    public function getCityWeather(HttpRequest $request): HttpResponseInterface
    {
        $cityId = $request->query["cityId"] ?? null;
        $startDate = $request->query["startDate"] ?? null;
        $endDate = $request->query["endDate"] ?? null;

        if (
            !is_string($cityId)
            || !ctype_digit($cityId)
            || (int) $cityId < 1
        ) {
            return new JsonHttpResponse(
                ["error" => "Érvényes cityId paraméter kötelező"],
                400,
            );
        }

        $dateRange = $this->validateDateRange($startDate, $endDate);

        if ($dateRange instanceof JsonHttpResponse) {
            return $dateRange;
        }

        [$startDateValue, $endDateValue] = $dateRange;

        $rows = $this->db->queryAssoc(
            "SELECT
                DATE_FORMAT(
                    STR_TO_DATE(CAST(maximum_temperatures.date AS CHAR), '%Y%m%d'),
                    '%Y-%m-%d'
                ) AS date,
                minimum_temperatures.min_temp AS minTemperature,
                maximum_temperatures.max_temp AS maxTemperature,
                precipitation.precipitation AS precipitation
            FROM maximum_temperatures
            INNER JOIN minimum_temperatures
                ON minimum_temperatures.city_id = maximum_temperatures.city_id
                AND minimum_temperatures.date = maximum_temperatures.date
            INNER JOIN precipitation
                ON precipitation.city_id = maximum_temperatures.city_id
                AND precipitation.date = maximum_temperatures.date
            WHERE maximum_temperatures.city_id = :cityId
                AND maximum_temperatures.date BETWEEN :startDate AND :endDate
            ORDER BY maximum_temperatures.date",
            [
                ":cityId" => (int) $cityId,
                ":startDate" => $startDateValue,
                ":endDate" => $endDateValue,
            ],
        );

        return new JsonHttpResponse($rows);
    }

    /**
     * GET /weather/region?region=Dunántúl&startDate=2023-01-01&endDate=2023-01-31
     * Visszaadja egy régió napi átlagos időjárási adatait.
     */
    public function getRegionWeather(HttpRequest $request): HttpResponseInterface
    {
        $region = $request->query["region"] ?? null;
        $startDate = $request->query["startDate"] ?? null;
        $endDate = $request->query["endDate"] ?? null;

        $allowedRegions = [
            "Dunántúl",
            "Közép-Magyarország",
            "Észak és Alföld",
        ];

        if (!is_string($region) || !in_array($region, $allowedRegions, true)) {
            return new JsonHttpResponse(
                ["error" => "Érvényes region paraméter kötelező"],
                400,
            );
        }

        $dateRange = $this->validateDateRange($startDate, $endDate);

        if ($dateRange instanceof JsonHttpResponse) {
            return $dateRange;
        }

        [$startDateValue, $endDateValue] = $dateRange;

        $rows = $this->db->queryAssoc(
            "SELECT
                DATE_FORMAT(
                    STR_TO_DATE(CAST(maximum_temperatures.date AS CHAR), '%Y%m%d'),
                    '%Y-%m-%d'
                ) AS date,
                AVG(minimum_temperatures.min_temp) AS minTemperature,
                AVG(maximum_temperatures.max_temp) AS maxTemperature,
                AVG(precipitation.precipitation) AS precipitation
            FROM cities
            INNER JOIN maximum_temperatures
                ON maximum_temperatures.city_id = cities.id
            INNER JOIN minimum_temperatures
                ON minimum_temperatures.city_id = cities.id
                AND minimum_temperatures.date = maximum_temperatures.date
            INNER JOIN precipitation
                ON precipitation.city_id = cities.id
                AND precipitation.date = maximum_temperatures.date
            WHERE cities.region = :region
                AND maximum_temperatures.date BETWEEN :startDate AND :endDate
            GROUP BY maximum_temperatures.date
            ORDER BY maximum_temperatures.date",
            [
                ":region" => $region,
                ":startDate" => $startDateValue,
                ":endDate" => $endDateValue,
            ],
        );

        return new JsonHttpResponse($rows);
    }

    /**
     * Ellenőrzi a dátumparamétereket, és YYYYMMDD formátumra alakítja őket.
     *
     * @return array{int, int}|JsonHttpResponse
     */
    private function validateDateRange(
        mixed $startDate,
        mixed $endDate,
    ): array|JsonHttpResponse {
        if (!is_string($startDate) || !is_string($endDate)) {
            return new JsonHttpResponse(
                ["error" => "A startDate és endDate paraméterek kötelezőek"],
                400,
            );
        }

        $start = DateTimeImmutable::createFromFormat("!Y-m-d", $startDate);
        $end = DateTimeImmutable::createFromFormat("!Y-m-d", $endDate);

        $startErrors = DateTimeImmutable::getLastErrors();

        if (
            $start === false
            || ($startErrors !== false && (
                $startErrors["warning_count"] > 0
                || $startErrors["error_count"] > 0
            ))
            || $start->format("Y-m-d") !== $startDate
        ) {
            return new JsonHttpResponse(
                ["error" => "A startDate formátuma nem megfelelő. Elvárt formátum: YYYY-MM-DD"],
                400,
            );
        }

        $endErrors = DateTimeImmutable::getLastErrors();

        if (
            $end === false
            || ($endErrors !== false && (
                $endErrors["warning_count"] > 0
                || $endErrors["error_count"] > 0
            ))
            || $end->format("Y-m-d") !== $endDate
        ) {
            return new JsonHttpResponse(
                ["error" => "Az endDate formátuma nem megfelelő. Elvárt formátum: YYYY-MM-DD"],
                400,
            );
        }

        if ($start > $end) {
            return new JsonHttpResponse(
                ["error" => "A kezdődátum nem lehet későbbi a végdátumnál"],
                400,
            );
        }

        return [
            (int) $start->format("Ymd"),
            (int) $end->format("Ymd"),
        ];
    }
}