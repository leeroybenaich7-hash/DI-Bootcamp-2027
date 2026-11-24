-- Week 4 - Day 4 - Exercises XP : Database Concepts #1

-- 🌟 Exercise 1 : Items and customers
-- We will work on the public database that we created yesterday.
-- Use SQL to get the following from the database:
--   All items, ordered by price (lowest to highest).
--   Items with a price above 80 (80 included), ordered by price (highest to lowest).
--   The first 3 customers in alphabetical order of the first name (A-Z) – exclude the primary key column from the results.
--   All last names (no other columns!), in reverse alphabetical order (Z-A)

-- 1. All items, ordered by price (lowest to highest)
SELECT * FROM items ORDER BY item_price ASC;

-- 2. Items with a price above 80 (80 included), ordered by price (highest to lowest)
SELECT * FROM items WHERE item_price >= 80 ORDER BY item_price DESC;

-- 3. The first 3 customers in alphabetical order of the first name (A-Z), without the primary key
SELECT first_name, last_name FROM customers ORDER BY first_name ASC LIMIT 3;

-- 4. All last names (no other columns), in reverse alphabetical order (Z-A)
SELECT last_name FROM customers ORDER BY last_name DESC;


-- 🌟 Exercise 2 : dvdrental database
-- We will install a new sample database on our PostgreSQL servers (dvdrental.tar, restored with pgAdmin4).
-- We will use the newly installed dvdrental database.
--   In the dvdrental database write a query to select all the columns from the "customer" table.
--   Write a query to display the names (first_name, last_name) using an alias named "full_name".
--   Lets get all the dates that accounts were created. Write a query to select all the create_date from the "customer" table (there should be no duplicates).
--   Write a query to get all the customer details from the customer table, it should be displayed in descending order by their first name.
--   Write a query to get the film ID, title, description, year of release and rental rate in ascending order according to their rental rate.
--   Write a query to get the address, and the phone number of all customers living in the Texas district, these details can be found in the "address" table.
--   Write a query to retrieve all movie details where the movie id is either 15 or 150.
--   Write a query which should check if your favorite movie exists in the database. Have your query get the film ID, title, description, length and the rental rate, these details can be found in the "film" table.
--   No luck finding your movie? Maybe you made a mistake spelling the name. Write a query to get the film ID, title, description, length and the rental rate of all the movies starting with the two first letters of your favorite movie.
--   Write a query which will find the 10 cheapest movies.
--   Not satisfied with the results. Write a query which will find the next 10 cheapest movies.
--   Bonus: Try to not use LIMIT.
--   Write a query which will join the data in the customer table and the payment table. You want to get the first name and last name from the curstomer table, as well as the amount and the date of every payment made by a customer, ordered by their id (from 1 to…).
--   You need to check your inventory. Write a query to get all the movies which are not in inventory.
--   Write a query to find which city is in which country.
--   Bonus You want to be able to see how your sellers have been doing? Write a query to get the customer's id, names (first and last), the amount and the date of payment ordered by the id of the staff member who sold them the dvd.

-- 1. All the columns from the customer table
SELECT * FROM customer;

-- 2. The names with an alias "full_name"
SELECT first_name || ' ' || last_name AS full_name FROM customer;

-- 3. All the create dates, without duplicates
SELECT DISTINCT create_date FROM customer;

-- 4. All the customer details, descending order by first name
SELECT * FROM customer ORDER BY first_name DESC;

-- 5. Film ID, title, description, year of release and rental rate, by rental rate (ascending)
SELECT film_id, title, description, release_year, rental_rate
FROM film
ORDER BY rental_rate ASC;

-- 6. Address and phone number of the customers living in the Texas district
SELECT address, phone
FROM address
WHERE district = 'Texas';

-- 7. All movie details where the movie id is 15 or 150
SELECT * FROM film WHERE film_id IN (15, 150);

-- 8. Does my favorite movie exist? (The Matrix)
SELECT film_id, title, description, length, rental_rate
FROM film
WHERE title = 'Matrix';

-- 9. All the movies starting with the two first letters of my favorite movie ("Ma")
SELECT film_id, title, description, length, rental_rate
FROM film
WHERE title LIKE 'Ma%';

-- 10. The 10 cheapest movies
SELECT film_id, title, rental_rate
FROM film
ORDER BY rental_rate ASC, film_id ASC
LIMIT 10;

-- 11. The next 10 cheapest movies (bonus: without LIMIT)
SELECT film_id, title, rental_rate
FROM film
ORDER BY rental_rate ASC, film_id ASC
OFFSET 10 ROWS
FETCH NEXT 10 ROWS ONLY;

-- 12. First name, last name, amount and date of every payment, ordered by customer id
SELECT customer.customer_id, customer.first_name, customer.last_name,
       payment.amount, payment.payment_date
FROM customer
INNER JOIN payment ON customer.customer_id = payment.customer_id
ORDER BY customer.customer_id ASC;

-- 13. All the movies which are not in inventory
SELECT film.film_id, film.title
FROM film
LEFT JOIN inventory ON film.film_id = inventory.film_id
WHERE inventory.inventory_id IS NULL;

-- 14. Which city is in which country
SELECT city.city, country.country
FROM city
INNER JOIN country ON city.country_id = country.country_id
ORDER BY country.country, city.city;

-- 15. Bonus : customer id, names, amount and date of payment, ordered by the staff member id
SELECT customer.customer_id, customer.first_name, customer.last_name,
       payment.amount, payment.payment_date, payment.staff_id
FROM customer
INNER JOIN payment ON customer.customer_id = payment.customer_id
ORDER BY payment.staff_id ASC;
