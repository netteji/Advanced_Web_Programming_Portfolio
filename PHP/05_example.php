<?php
declare(strict_types = 1);
session_start();
$_SESSION['role'] = 'demo';
session_regenerate_id(true);
echo $_SESSION['role'];
