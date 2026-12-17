<?php
declare(strict_types = 1);
$state = 'pending';
$allowed = ['pending' => ['paid'], 'paid' => ['shipped']];
$next = 'paid';
if(in_array($next, $allowed[$state] ?? [], true))$state = $next;
echo $state;
