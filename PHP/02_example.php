<?php
declare(strict_types = 1);
$pdo = new PDO('sqlite::memory:');
$pdo->exec('CREATE TABLE users(id INTEGER,name TEXT)');
$s = $pdo->prepare('INSERT INTO users VALUES(?,?)');
$s->execute([1, 'Ada']);
print_r($pdo->query('SELECT * FROM users')->fetchAll());
