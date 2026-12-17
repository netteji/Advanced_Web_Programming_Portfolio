<?php
declare(strict_types = 1);
$cache = [];
$get = function($k, $fn)use(&$cache) {
    return $cache[$k] ??= $fn();
};
echo $get('a', fn() => 42);
