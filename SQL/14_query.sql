CREATE TABLE sales(id INTEGER PRIMARY KEY, customer TEXT, amount INTEGER CHECK(amount>=0), day INTEGER);

INSERT INTO sales
VALUES(1,'Ada',100,1),(2,'Ben',80,2),(3,'Ada',120,3),(4,'Ben',40,4);

CREATE TABLE tree(id,parent);

INSERT INTO tree
VALUES(1,NULL),(2,1),(3,2);

WITH RECURSIVE walk(id,depth) AS (
    SELECT id,0 FROM tree WHERE parent IS NULL UNION ALL
    SELECT t.id,w.depth+1 FROM tree t JOIN walk w ON t.parent=w.id)
SELECT *
FROM walk;
