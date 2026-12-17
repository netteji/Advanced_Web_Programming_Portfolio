<?php
declare(strict_types = 1);
$token = bin2hex(random_bytes(32));
var_dump(hash_equals($token, $token));
