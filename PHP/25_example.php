<?php
declare(strict_types = 1);
echo json_encode(['level' => 'info', 'event' => 'demo', 'time' => gmdate(DATE_ATOM)], JSON_THROW_ON_ERROR);
