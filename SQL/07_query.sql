CREATE TABLE sales(id INTEGER PRIMARY KEY, customer TEXT, amount INTEGER CHECK(amount>=0), day INTEGER);

INSERT INTO sales
VALUES(1,'Ada',100,1),(2,'Ben',80,2),(3,'Ada',120,3),(4,'Ben',40,4);

CREATE TABLE history(old_amount,new_amount);

CREATE TRIGGER log_change AFTER UPDATE ON sales BEGIN INSERT INTO history
VALUES(old.amount,new.amount);

END;

UPDATE sales
SET amount=200
WHERE id=2;

SELECT *
FROM history;
