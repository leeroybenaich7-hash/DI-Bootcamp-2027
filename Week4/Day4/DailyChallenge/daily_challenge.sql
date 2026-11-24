-- Week 4 - Day 4 - Daily Challenge : SQL Puzzle

-- Instructions
-- In this puzzle you have to go through all the SQL queries and provide us the output
-- of the requests before executing them (ie. make an assumption).
-- Then, execute them to make sure you were correct.

-- Setup
CREATE TABLE FirstTab (
    id integer,
    name VARCHAR(10)
);

INSERT INTO FirstTab VALUES
(5, 'Pawan'),
(6, 'Sharlee'),
(7, 'Krish'),
(NULL, 'Avtaar');

SELECT * FROM FirstTab;

CREATE TABLE SecondTab (
    id integer
);

INSERT INTO SecondTab VALUES
(5),
(NULL);

SELECT * FROM SecondTab;

-- Important rule: comparing anything with NULL gives "unknown" (not true, not false).
-- So "x NOT IN (..., NULL)" is never true, and a row whose id is NULL is never kept by NOT IN.

-- Q1. What will be the OUTPUT of the following statement?
-- My guess: 0
-- The subquery returns only NULL, so "ft.id NOT IN (NULL)" is unknown for every row.
-- Real result after executing: 0
SELECT COUNT(*)
FROM FirstTab AS ft WHERE ft.id NOT IN ( SELECT id FROM SecondTab WHERE id IS NULL );

-- Q2. What will be the OUTPUT of the following statement?
-- My guess: 2
-- The subquery returns (5). Ids 6 and 7 are kept; 5 is removed; the NULL id (Avtaar) is unknown, so it is removed too.
-- Real result after executing: 2
SELECT COUNT(*)
FROM FirstTab AS ft WHERE ft.id NOT IN ( SELECT id FROM SecondTab WHERE id = 5 );

-- Q3. What will be the OUTPUT of the following statement?
-- My guess: 0
-- The subquery returns (5, NULL). Because of the NULL in the list, NOT IN is never true.
-- Real result after executing: 0
SELECT COUNT(*)
FROM FirstTab AS ft WHERE ft.id NOT IN ( SELECT id FROM SecondTab );

-- Q4. What will be the OUTPUT of the following statement?
-- My guess: 2
-- The subquery returns (5) only (the NULL is filtered out). Same as Q2: ids 6 and 7.
-- Real result after executing: 2
SELECT COUNT(*)
FROM FirstTab AS ft WHERE ft.id NOT IN ( SELECT id FROM SecondTab WHERE id IS NOT NULL );
