<?php

declare(strict_types=1);

namespace ADS\TakeHome;

use ADS\TakeHome\Controllers\WeatherController;
use ADS\TakeHome\Framework\MySQL;
use ADS\TakeHome\Framework\Router;
use ADS\TakeHome\Repositories\WeatherRepository;
use ADS\TakeHome\Services\WeatherService;

include __DIR__ . "/../vendor/autoload.php";

$router = new Router();

$mysql = new MySQL("db", "weather", "root", "root");

// Repository
$weatherRepository = new WeatherRepository($mysql);

// Service
$weatherService = new WeatherService($weatherRepository);

// Controller
$weatherController = new WeatherController(
    $mysql,
    $weatherService,
);

// API végpontok
$router->addRoute("GET", "/cities", $weatherController->getCities(...));
$router->addRoute("GET", "/weather/city", $weatherController->getCityWeather(...));
$router->addRoute("GET", "/weather/region", $weatherController->getRegionWeather(...));

$router->handleRequest();