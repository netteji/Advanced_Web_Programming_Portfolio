<?php
declare(strict_types = 1);
$name = 'report.pdf';
$allowed = ['pdf', 'png'];
var_dump(in_array(strtolower(pathinfo($name, PATHINFO_EXTENSION)), $allowed, true));
// Extension check only; not complete upload security.
