<?php
declare(strict_types = 1);
$middleware = fn($next) => fn($request) => $next(trim($request));
echo $middleware(fn($r) => strtoupper($r))(' demo ');
