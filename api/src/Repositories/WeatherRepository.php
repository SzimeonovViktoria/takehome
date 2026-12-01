<?php

declare(strict_types=1);

namespace ADS\TakeHome\Repositories;

use ADS\TakeHome\Framework\MySQL;

class WeatherRepository
{
    public function __construct(
        private readonly MySQL $db,
    ) {
    }

    /**
     * Lekéri az adatbázisban található városokat.
     *
     * @return list<array<string, bool|float|int|string|null>>
     */
    public function getCities(): array
    {
        return $this->db->queryAssoc(
            "SELECT id, name, region
        FROM cities
        ORDER BY name",
        );
    }
}
