<?php
declare(strict_types = 1);
$services = ['clock' => fn() => new DateTimeImmutable()];
echo $services['clock']()->format(DATE_ATOM);
