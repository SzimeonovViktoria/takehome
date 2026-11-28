<?php
declare(strict_types=1);

namespace ADS\TakeHome\Tests\Services;

use ADS\TakeHome\Repositories\WeatherRepository;
use ADS\TakeHome\Services\WeatherService;
use PHPUnit\Framework\TestCase;

class WeatherServiceTest extends TestCase
{
    public function testGetCitiesReturnsRepositoryResult(): void
    {
        $cities = [
            [
                "id" => 1,
                "name" => "Budapest",
                "region" => "Közép-Magyarország",
            ],
            [
                "id" => 2,
                "name" => "Debrecen",
                "region" => "Észak és Alföld",
            ],
        ];

        $repository = $this->createMock(WeatherRepository::class);

        $repository
            ->expects($this->once())
            ->method("getCities")
            ->willReturn($cities);

        $service = new WeatherService($repository);

        $result = $service->getCities();

        $this->assertSame($cities, $result);
    }
}
