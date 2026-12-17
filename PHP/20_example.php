<?php
declare(strict_types = 1);
$stock = 10;
$requested = 3;
if($requested > 0 && $requested <= $stock)$stock -= $requested;
echo $stock;
