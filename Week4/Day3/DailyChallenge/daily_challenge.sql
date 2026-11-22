-- Week 4 - Day 3 - Daily Challenge : Actors

-- In this exercise we will be using the actors table from todays lesson.
-- 1. Count how many actors are in the table.
-- 2. Try to add a new actor with some blank fields. What do you think the outcome will be ?

-- The actors table from the lesson (with a few actors, so the queries can be run)
CREATE TABLE actors (
    actor_id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    age DATE NOT NULL,
    number_oscars SMALLINT NOT NULL
);

INSERT INTO actors (first_name, last_name, age, number_oscars)
VALUES
    ('Matt', 'Damon', '1970-10-08', 5),
    ('George', 'Clooney', '1961-05-06', 2),
    ('Angelina', 'Jolie', '1975-06-04', 1),
    ('Jennifer', 'Aniston', '1969-02-11', 0);

-- 1. Count how many actors are in the table
SELECT COUNT(*) AS number_of_actors FROM actors;
-- Result: 4

-- 2. Add a new actor with some blank fields
-- My guess: it will fail, because every column of the table is NOT NULL.
INSERT INTO actors (first_name, last_name, age, number_oscars)
VALUES ('Brad', NULL, NULL, 0);
-- Outcome: ERROR: null value in column "last_name" of relation "actors" violates not-null constraint
-- The row is not added, so the count stays at 4.

-- Note: an empty string '' is not NULL, so this one is accepted
-- (only the date and the number really need a value).
INSERT INTO actors (first_name, last_name, age, number_oscars)
VALUES ('Brad', '', '1963-12-18', 0);

SELECT COUNT(*) AS number_of_actors FROM actors;
-- Result: 5
