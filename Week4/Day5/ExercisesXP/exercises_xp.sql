-- Week 4 - Day 5 - Exercises XP : Database Concepts #2
-- Database used : dvdrental

-- 🌟 Exercise 1: DVD Rental
-- Instructions
--   Get a list of all the languages, from the language table.
--   Get a list of all films joined with their languages – select the following details : film title, description, and language name.
--   Get all languages, even if there are no films in those languages – select the following details : film title, description, and language name.
--   Create a new table called new_film with the following columns : id, name. Add some new films to the table.
--   Create a new table called customer_review, which will contain film reviews that customers will make.
--   Think about the DELETE constraint: if a film is deleted, its review should be automatically deleted.
--   It should have the following columns:
--     review_id – a primary key, non null, auto-increment.
--     film_id – references the new_film table. The film that is being reviewed.
--     language_id – references the language table. What language the review is in.
--     title – the title of the review.
--     score – the rating of the review (1-10).
--     review_text – the text of the review. No limit on the length.
--     last_update – when the review was last updated.
--   Add 2 movie reviews. Make sure you link them to valid objects in the other tables.
--   Delete a film that has a review from the new_film table, what happens to the customer_review table?

-- 1. All the languages
SELECT * FROM language;

-- 2. All films joined with their languages
SELECT film.title, film.description, language.name AS language_name
FROM film
INNER JOIN language ON film.language_id = language.language_id;

-- 3. All languages, even if there are no films in those languages
SELECT film.title, film.description, language.name AS language_name
FROM language
LEFT JOIN film ON film.language_id = language.language_id;

-- 4. New table new_film + some new films
CREATE TABLE new_film (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

INSERT INTO new_film (name)
VALUES ('Inception'), ('The Matrix'), ('Interstellar');

-- 5. New table customer_review (ON DELETE CASCADE : the review is deleted with its film)
CREATE TABLE customer_review (
    review_id SERIAL PRIMARY KEY NOT NULL,
    film_id INTEGER NOT NULL REFERENCES new_film (id) ON DELETE CASCADE,
    language_id INTEGER NOT NULL REFERENCES language (language_id),
    title VARCHAR(100) NOT NULL,
    score INTEGER CHECK (score BETWEEN 1 AND 10),
    review_text TEXT,
    last_update TIMESTAMP DEFAULT NOW()
);

-- 6. Add 2 movie reviews (linked with subqueries to valid films and languages)
INSERT INTO customer_review (film_id, language_id, title, score, review_text)
VALUES
    ((SELECT id FROM new_film WHERE name = 'Inception'),
     (SELECT language_id FROM language WHERE name = 'English'),
     'A dream inside a dream', 9, 'Amazing story and great music. I want to watch it again.'),
    ((SELECT id FROM new_film WHERE name = 'The Matrix'),
     (SELECT language_id FROM language WHERE name = 'French'),
     'Un classique', 8, 'Des effets speciaux incroyables pour l''epoque.');

SELECT * FROM customer_review;

-- 7. Delete a film that has a review
DELETE FROM new_film WHERE name = 'Inception';

SELECT * FROM customer_review;
-- Answer : the review of 'Inception' is automatically deleted from customer_review,
-- because the foreign key film_id was created with ON DELETE CASCADE.
-- Only the review of 'The Matrix' is left.


-- 🌟 Exercise 2 : DVD Rental
-- Instructions
--   Use UPDATE to change the language of some films. Make sure that you use valid languages.
--   Which foreign keys (references) are defined for the customer table? How does this affect the way in which we INSERT into the customer table?
--   We created a new table called customer_review. Drop this table. Is this an easy step, or does it need extra checking?
--   Find out how many rentals are still outstanding (ie. have not been returned to the store yet).
--   Find the 30 most expensive movies which are outstanding (ie. have not been returned to the store yet)
--   Your friend is at the store, and decides to rent a movie. He knows he wants to see 4 movies, but he can't remember their names. Can you help him find which movies he wants to rent?
--     The 1st film : The film is about a sumo wrestler, and one of the actors is Penelope Monroe.
--     The 2nd film : A short documentary (less than 1 hour long), rated "R".
--     The 3rd film : A film that his friend Matthew Mahan rented. He paid over $4.00 for the rental, and he returned it between the 28th of July and the 1st of August, 2005.
--     The 4th film : His friend Matthew Mahan watched this film, as well. It had the word "boat" in the title or description, and it looked like it was a very expensive DVD to replace.

-- 1. Change the language of some films (with a valid language from the language table)
UPDATE film
SET language_id = (SELECT language_id FROM language WHERE name = 'Italian')
WHERE film_id IN (1, 2, 3);

SELECT film_id, title, language_id FROM film WHERE film_id IN (1, 2, 3);

-- 2. Foreign keys of the customer table
SELECT conname, pg_get_constraintdef(oid)
FROM pg_constraint
WHERE conrelid = 'customer'::regclass AND contype = 'f';
-- Answer : customer has a foreign key address_id -> address(address_id)
-- (and store_id points to a store).
-- So before we INSERT a new customer, the address (and the store) must already exist,
-- and we must give a valid address_id, otherwise PostgreSQL refuses the INSERT.

-- 3. Drop the customer_review table
DROP TABLE customer_review;
-- Answer : it is an easy step, because no other table references customer_review
-- (it only references other tables). If another table had a foreign key pointing to it,
-- we would have to check and drop that constraint first (or use CASCADE).

-- 4. How many rentals are still outstanding (not returned yet)
SELECT COUNT(*) AS outstanding_rentals
FROM rental
WHERE return_date IS NULL;

-- 5. The 30 most expensive movies which are outstanding
SELECT film.film_id, film.title, film.replacement_cost
FROM rental
INNER JOIN inventory ON rental.inventory_id = inventory.inventory_id
INNER JOIN film ON inventory.film_id = film.film_id
WHERE rental.return_date IS NULL
ORDER BY film.replacement_cost DESC
LIMIT 30;

-- 6. Help the friend find his 4 movies

-- The 1st film : about a sumo wrestler, with the actor Penelope Monroe
SELECT film.title, film.description
FROM film
INNER JOIN film_actor ON film.film_id = film_actor.film_id
INNER JOIN actor ON film_actor.actor_id = actor.actor_id
WHERE actor.first_name = 'Penelope' AND actor.last_name = 'Monroe'
  AND film.description ILIKE '%sumo wrestler%';

-- The 2nd film : a short documentary (less than 1 hour), rated "R"
SELECT film.title, film.length, film.rating
FROM film
INNER JOIN film_category ON film.film_id = film_category.film_id
INNER JOIN category ON film_category.category_id = category.category_id
WHERE category.name = 'Documentary'
  AND film.length < 60
  AND film.rating = 'R';

-- The 3rd film : rented by Matthew Mahan, paid over $4.00,
-- returned between the 28th of July and the 1st of August 2005
SELECT film.title, payment.amount, rental.return_date
FROM customer
INNER JOIN rental ON customer.customer_id = rental.customer_id
INNER JOIN payment ON rental.rental_id = payment.rental_id
INNER JOIN inventory ON rental.inventory_id = inventory.inventory_id
INNER JOIN film ON inventory.film_id = film.film_id
WHERE customer.first_name = 'Matthew' AND customer.last_name = 'Mahan'
  AND payment.amount > 4.00
  AND rental.return_date BETWEEN '2005-07-28' AND '2005-08-01';

-- The 4th film : watched by Matthew Mahan, "boat" in the title or description,
-- very expensive to replace
SELECT film.title, film.description, film.replacement_cost
FROM customer
INNER JOIN rental ON customer.customer_id = rental.customer_id
INNER JOIN inventory ON rental.inventory_id = inventory.inventory_id
INNER JOIN film ON inventory.film_id = film.film_id
WHERE customer.first_name = 'Matthew' AND customer.last_name = 'Mahan'
  AND (film.title ILIKE '%boat%' OR film.description ILIKE '%boat%')
ORDER BY film.replacement_cost DESC
LIMIT 1;
