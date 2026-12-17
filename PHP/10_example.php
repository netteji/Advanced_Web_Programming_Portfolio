<?php
declare(strict_types = 1);
class Repository {
    private array $rows = [];
    function save(int $id, array $row):void {
        $this->rows[$id] = $row;
    }
    function find(int $id):?array {
        return $this->rows[$id] ?? null;
    }
}
$r = new Repository();
$r->save(1, ['name' => 'Ada']);
print_r($r->find(1));
