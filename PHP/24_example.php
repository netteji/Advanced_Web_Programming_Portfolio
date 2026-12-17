<?php
declare(strict_types = 1);
$config = ['port' => 8080, 'debug' => false];
$config['port'] = (int)(getenv('APP_PORT')?:8080);
print_r($config);
