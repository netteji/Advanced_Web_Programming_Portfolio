<?php
declare(strict_types = 1);
$hits = [];
$limit = 3;
for($i = 0;$i < 5;$i++) {
    $hits = array_filter($hits, fn($t) => $t > microtime(true) - 60);
    if(count($hits) < $limit) {
        $hits[] = microtime(true);
        echo 'allowed' . PHP_EOL;
    } else echo 'limited' . PHP_EOL;
}
