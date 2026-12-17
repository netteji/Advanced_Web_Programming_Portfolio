CREATE TABLE sales(id INTEGER PRIMARY KEY, customer TEXT, amount INTEGER CHECK(amount>=0), day INTEGER);

INSERT INTO sales
VALUES(1,'Ada',100,1),(2,'Ben',80,2),(3,'Ada',120,3),(4,'Ben',40,4);

CREATE TABLE stock(id PRIMARY KEY,qty CHECK(qty>=0));

INSERT INTO stock
VALUES(1,10);

UPDATE stock
SET qty=qty-3
WHERE id=1 AND qty>=3;

SELECT *
FROM stock;
