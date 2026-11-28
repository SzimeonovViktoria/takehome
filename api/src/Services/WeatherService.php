<?php

declare(strict_types=1);

namespace ADS\TakeHome\Services;

use ADS\TakeHome\Repositories\WeatherRepository;

class WeatherService
{
    public function __construct(
        private readonly WeatherRepository $weatherRepository,
    ) {
    }

    /**
     * Visszaadja az elérhető városokat.
     */
    public function getCities(): array
    {
        return $this->weatherRepository->getCities();
    }
}