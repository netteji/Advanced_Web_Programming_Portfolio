<?php
declare(strict_types = 1);
$pdo = new PDO('sqlite::memory:');
$pdo->exec('CREATE TABLE ledger(amount INTEGER)');
$pdo->beginTransaction();
try {
    $pdo->exec('INSERT INTO ledger VALUES(100)');
    $pdo->commit();
} catch(Throwable $e) {
    $pdo->rollBack();
    throw $e;
}
echo $pdo->query('SELECT SUM(amount) FROM ledger')->fetchColumn();
