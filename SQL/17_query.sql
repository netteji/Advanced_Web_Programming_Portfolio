CREATE TABLE sales(id INTEGER PRIMARY KEY, customer TEXT, amount INTEGER CHECK(amount>=0), day INTEGER);

INSERT INTO sales
VALUES(1,'Ada',100,1),(2,'Ben',80,2),(3,'Ada',120,3),(4,'Ben',40,4);

SELECT day,amount,AVG(amount) OVER(ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS trailing_estimate
FROM sales;
