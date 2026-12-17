<?php
declare(strict_types = 1);
$routes = ['GET /' => fn() => 'Home'];
echo ($routes['GET /'] ?? fn() => '404')();
