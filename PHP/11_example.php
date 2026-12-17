<?php
declare(strict_types = 1);
class PriceService {
    function total(int $cents, int $qty):int {
        return $cents * $qty;
    }
}
echo (new PriceService())->total(250, 3);
