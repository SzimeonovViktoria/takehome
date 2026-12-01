<?php

declare(strict_types=1);

namespace ADS\TakeHome\Tests\Controllers;

use ADS\TakeHome\Controllers\WeatherController;
use ADS\TakeHome\Framework\HttpRequest;
use ADS\TakeHome\Framework\HttpResponseInterface;
use ADS\TakeHome\Framework\JsonHttpResponse;
use ADS\TakeHome\Framework\MySQL;
use ADS\TakeHome\Services\WeatherService;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class WeatherControllerTest extends TestCase
{
    /** @var MySQL&MockObject */
    private MySQL $db;

    /** @var WeatherService&MockObject */
    private WeatherService $weatherService;
    private WeatherController $controller;

    protected function setUp(): void
    {
        $this->db = $this->createMock(MySQL::class);
        $this->weatherService = $this->createMock(WeatherService::class);

        $this->controller = new WeatherController(
            $this->db,
            $this->weatherService,
        );
    }

    public function testGetCitiesReturnsCities(): void
    {
        $cities = [
            [
                "id" => 1,
                "name" => "Budapest",
                "region" => "Közép-Magyarország",
            ],
        ];

        $this->weatherService
            ->expects($this->once())
            ->method("getCities")
            ->willReturn($cities);

        $response = $this->controller->getCities();

        $this->assertSame(200, $response->getStatus());
        $this->assertSame(
            $cities,
            $this->decodeResponse($response),
        );
    }

    public function testGetCityWeatherReturnsWeatherData(): void
    {
        $expectedData = [
            [
                "date" => "2023-01-01",
                "minTemperature" => 2,
                "maxTemperature" => 8,
                "precipitation" => 1.5,
            ],
        ];

        $this->db
            ->expects($this->once())
            ->method("queryAssoc")
            ->with(
                $this->callback(
                    fn (string $sql): bool => str_contains($sql, "maximum_temperatures")
                        && str_contains($sql, "minimum_temperatures")
                        && str_contains($sql, "precipitation"),
                ),
                [
                    ":cityId" => 1,
                    ":startDate" => 20230101,
                    ":endDate" => 20230110,
                ],
            )
            ->willReturn($expectedData);

        $request = new HttpRequest([
            "cityId" => "1",
            "startDate" => "2023-01-01",
            "endDate" => "2023-01-10",
        ]);

        $response = $this->controller->getCityWeather($request);

        $this->assertSame(200, $response->getStatus());
        $this->assertSame(
            $expectedData,
            $this->decodeResponse($response),
        );
    }

    public function testGetCityWeatherRejectsInvalidCityId(): void
    {
        $this->db
            ->expects($this->never())
            ->method("queryAssoc");

        $request = new HttpRequest([
            "cityId" => "abc",
            "startDate" => "2023-01-01",
            "endDate" => "2023-01-10",
        ]);

        $response = $this->controller->getCityWeather($request);

        $this->assertSame(400, $response->getStatus());
    }

    public function testGetCityWeatherRejectsMissingCityId(): void
    {
        $this->db
            ->expects($this->never())
            ->method("queryAssoc");

        $request = new HttpRequest([
            "startDate" => "2023-01-01",
            "endDate" => "2023-01-10",
        ]);

        $response = $this->controller->getCityWeather($request);

        $this->assertSame(400, $response->getStatus());
    }

    public function testGetCityWeatherRejectsInvalidStartDate(): void
    {
        $this->db
            ->expects($this->never())
            ->method("queryAssoc");

        $request = new HttpRequest([
            "cityId" => "1",
            "startDate" => "2023-02-30",
            "endDate" => "2023-03-10",
        ]);

        $response = $this->controller->getCityWeather($request);

        $this->assertSame(400, $response->getStatus());
    }

    public function testGetCityWeatherRejectsReversedDateRange(): void
    {
        $this->db
            ->expects($this->never())
            ->method("queryAssoc");

        $request = new HttpRequest([
            "cityId" => "1",
            "startDate" => "2023-01-10",
            "endDate" => "2023-01-01",
        ]);

        $response = $this->controller->getCityWeather($request);

        $this->assertSame(400, $response->getStatus());
    }

    public function testGetCityWeatherRejectsMissingDates(): void
    {
        $this->db
            ->expects($this->never())
            ->method("queryAssoc");

        $request = new HttpRequest([
            "cityId" => "1",
        ]);

        $response = $this->controller->getCityWeather($request);

        $this->assertSame(400, $response->getStatus());
    }

    public function testGetRegionWeatherReturnsWeatherData(): void
    {
        $expectedData = [
            [
                "date" => "2023-01-01",
                "minTemperature" => 1.5,
                "maxTemperature" => 8.5,
                "precipitation" => 2,
            ],
        ];

        $this->db
            ->expects($this->once())
            ->method("queryAssoc")
            ->with(
                $this->callback(
                    fn (string $sql): bool => str_contains($sql, "AVG(")
                        && str_contains($sql, "GROUP BY")
                        && str_contains($sql, "cities.region"),
                ),
                [
                    ":region" => "Dunántúl",
                    ":startDate" => 20230101,
                    ":endDate" => 20230110,
                ],
            )
            ->willReturn($expectedData);

        $request = new HttpRequest([
            "region" => "Dunántúl",
            "startDate" => "2023-01-01",
            "endDate" => "2023-01-10",
        ]);

        $response = $this->controller->getRegionWeather($request);

        $this->assertSame(200, $response->getStatus());
        $this->assertSame(
            $expectedData,
            $this->decodeResponse($response),
        );
    }

    public function testGetRegionWeatherRejectsInvalidRegion(): void
    {
        $this->db
            ->expects($this->never())
            ->method("queryAssoc");

        $request = new HttpRequest([
            "region" => "Ismeretlen régió",
            "startDate" => "2023-01-01",
            "endDate" => "2023-01-10",
        ]);

        $response = $this->controller->getRegionWeather($request);

        $this->assertSame(400, $response->getStatus());
    }

    public function testGetRegionWeatherRejectsInvalidDateRange(): void
    {
        $this->db
            ->expects($this->never())
            ->method("queryAssoc");

        $request = new HttpRequest([
            "region" => "Dunántúl",
            "startDate" => "2023-01-15",
            "endDate" => "2023-01-10",
        ]);

        $response = $this->controller->getRegionWeather($request);

        $this->assertSame(400, $response->getStatus());
    }

    /**
     * @return array<array-key, mixed>
     */
    private function decodeResponse(
        HttpResponseInterface $response,
    ): array {
        $body = $response->getBody();

        self::assertNotNull($body);

        $decoded = json_decode($body, true);

        self::assertIsArray($decoded);

        return $decoded;
    }
}
