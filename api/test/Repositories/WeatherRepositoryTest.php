<?php
declare(strict_types=1);

namespace ADS\TakeHome\Tests\Repositories;

use ADS\TakeHome\Framework\MySQL;
use ADS\TakeHome\Repositories\WeatherRepository;
use PHPUnit\Framework\TestCase;

class WeatherRepositoryTest extends TestCase
{
    public function testGetCitiesExecutesCorrectQuery(): void
    {
        $cities = [
            [
                "id" => 1,
                "name" => "Budapest",
                "region" => "Közép-Magyarország",
            ],
        ];

        $db = $this->createMock(MySQL::class);

        $db
            ->expects($this->once())
            ->method("queryAssoc")
            ->with(
                $this->callback(
                    fn (string $sql): bool =>
                        str_contains($sql, "SELECT id, name, region")
                        && str_contains($sql, "FROM cities")
                        && str_contains($sql, "ORDER BY name"),
                ),
            )
            ->willReturn($cities);

        $repository = new WeatherRepository($db);

        $result = $repository->getCities();

        $this->assertSame($cities, $result);
    }

    public function testGetCitiesReturnsEmptyArrayWhenNoCitiesExist(): void
    {
        $db = $this->createMock(MySQL::class);

        $db
            ->expects($this->once())
            ->method("queryAssoc")
            ->willReturn([]);

        $repository = new WeatherRepository($db);

        $result = $repository->getCities();

        $this->assertSame([], $result);
    }
}
