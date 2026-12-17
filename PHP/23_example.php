<?php
declare(strict_types = 1);
$handlers = [];
$handlers['saved'][] = fn($v) => print($v);
foreach($handlers['saved'] as $fn)$fn('saved');
