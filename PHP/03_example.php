<?php
declare(strict_types = 1);
$hash = password_hash('demo-password', PASSWORD_DEFAULT);
var_dump(password_verify('demo-password', $hash));
