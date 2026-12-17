<?php
declare(strict_types = 1);
try {
    throw new DomainException('Invalid order');
} catch(DomainException $e) {
    echo $e->getMessage();
}
