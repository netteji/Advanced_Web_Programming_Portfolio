CREATE TABLE sales(id INTEGER PRIMARY KEY, customer TEXT, amount INTEGER CHECK(amount>=0), day INTEGER);

INSERT INTO sales
VALUES(1,'Ada',100,1),(2,'Ben',80,2),(3,'Ada',120,3),(4,'Ben',40,4);

BEGIN;

UPDATE sales
SET amount=amount+10
WHERE id=1;

COMMIT;

SELECT *
FROM sales;
