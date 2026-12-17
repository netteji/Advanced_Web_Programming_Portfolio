CREATE TABLE sales(id INTEGER PRIMARY KEY, customer TEXT, amount INTEGER CHECK(amount>=0), day INTEGER);

INSERT INTO sales
VALUES(1,'Ada',100,1),(2,'Ben',80,2),(3,'Ada',120,3),(4,'Ben',40,4);

CREATE TABLE orders(id PRIMARY KEY,status);

INSERT INTO orders
VALUES(1,'pending');

UPDATE orders
SET status='shipped'
WHERE id=1 AND status='pending';

SELECT *
FROM orders;
