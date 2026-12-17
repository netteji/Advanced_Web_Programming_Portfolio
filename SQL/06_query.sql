CREATE TABLE sales(id INTEGER PRIMARY KEY, customer TEXT, amount INTEGER CHECK(amount>=0), day INTEGER);

INSERT INTO sales
VALUES(1,'Ada',100,1),(2,'Ben',80,2),(3,'Ada',120,3),(4,'Ben',40,4);

CREATE TABLE audit(msg TEXT);

CREATE TRIGGER audit_sale AFTER UPDATE ON sales BEGIN INSERT INTO audit
VALUES(new.customer);

END;

UPDATE sales
SET amount=99
WHERE id=1;

SELECT *
FROM audit;
