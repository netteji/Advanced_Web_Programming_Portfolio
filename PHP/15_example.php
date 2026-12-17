<?php
declare(strict_types = 1);
$items = range(1, 50);
$page = 2;
$size = 10;
print_r(array_slice($items, ($page - 1) * $size, $size));
