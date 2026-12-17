CREATE TABLE sales(id INTEGER PRIMARY KEY, customer TEXT, amount INTEGER CHECK(amount>=0), day INTEGER);

INSERT INTO sales
VALUES(1,'Ada',100,1),(2,'Ben',80,2),(3,'Ada',120,3),(4,'Ben',40,4);

WITH firsts AS (
    SELECT customer,MIN(day) cohort FROM sales GROUP BY customer)
SELECT cohort,COUNT(*)
FROM firsts
GROUP BY cohort;
