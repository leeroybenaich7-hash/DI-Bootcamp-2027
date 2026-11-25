-- Week 4 - Day 5 - Daily challenge : Tables Relationships

-- Instructions
-- You are going to practice tables relationships

-- Part I
--   Create 2 tables : Customer and Customer profile. They have a One to One relationship.
--     A customer can have only one profile, and a profile belongs to only one customer
--     The Customer table should have the columns : id, first_name, last_name NOT NULL
--     The Customer profile table should have the columns : id, isLoggedIn DEFAULT false (a Boolean), customer_id (a reference to the Customer table)
--   Insert those customers
--     John, Doe
--     Jerome, Lalu
--     Lea, Rive
--   Insert those customer profiles, use subqueries
--     John is loggedIn
--     Jerome is not logged in
--   Use the relevant types of Joins to display:
--     The first_name of the LoggedIn customers
--     All the customers first_name and isLoggedIn columns - even the customers those who don't have a profile.
--     The number of customers that are not LoggedIn

-- Part II:
--   Create a table named Book, with the columns : book_id SERIAL PRIMARY KEY, title NOT NULL, author NOT NULL
--   Insert those books :
--     Alice In Wonderland, Lewis Carroll
--     Harry Potter, J.K Rowling
--     To kill a mockingbird, Harper Lee
--   Create a table named Student, with the columns : student_id SERIAL PRIMARY KEY, name NOT NULL UNIQUE, age. Make sure that the age is never bigger than 15 (Find an SQL method);
--   Insert those students:
--     John, 12
--     Lera, 11
--     Patrick, 10
--     Bob, 14
--   Create a table named Library, with the columns :
--     book_fk_id ON DELETE CASCADE ON UPDATE CASCADE
--     student_id ON DELETE CASCADE ON UPDATE CASCADE
--     borrowed_date
--   This table, is a junction table for a Many to Many relationship with the Book and Student tables : A student can borrow many books, and a book can be borrowed by many children
--   book_fk_id is a Foreign Key representing the column book_id from the Book table
--   student_fk_id is a Foreign Key representing the column student_id from the Student table
--   The pair of Foreign Keys is the Primary Key of the Junction Table
--   Add 4 records in the junction table, use subqueries.
--     the student named John, borrowed the book Alice In Wonderland on the 15/02/2022
--     the student named Bob, borrowed the book To kill a mockingbird on the 03/03/2021
--     the student named Lera, borrowed the book Alice In Wonderland on the 23/05/2021
--     the student named Bob, borrowed the book Harry Potter the on 12/08/2021
--   Display the data
--     Select all the columns from the junction table
--     Select the name of the student and the title of the borrowed books
--     Select the average age of the children, that borrowed the book Alice in Wonderland
--     Delete a student from the Student table, what happened in the junction table ?


-- ===================== Part I =====================

CREATE TABLE customer (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL
);

-- UNIQUE on customer_id = one profile per customer (One to One)
CREATE TABLE customer_profile (
    id SERIAL PRIMARY KEY,
    isLoggedIn BOOLEAN DEFAULT false,
    customer_id INTEGER UNIQUE NOT NULL REFERENCES customer (id) ON DELETE CASCADE
);

INSERT INTO customer (first_name, last_name)
VALUES ('John', 'Doe'), ('Jerome', 'Lalu'), ('Lea', 'Rive');

INSERT INTO customer_profile (isLoggedIn, customer_id)
VALUES
    (true, (SELECT id FROM customer WHERE first_name = 'John')),
    (false, (SELECT id FROM customer WHERE first_name = 'Jerome'));

-- 1. The first_name of the LoggedIn customers
SELECT customer.first_name
FROM customer
INNER JOIN customer_profile ON customer.id = customer_profile.customer_id
WHERE customer_profile.isLoggedIn = true;

-- 2. All the customers first_name and isLoggedIn, even those without a profile
SELECT customer.first_name, customer_profile.isLoggedIn
FROM customer
LEFT JOIN customer_profile ON customer.id = customer_profile.customer_id;

-- 3. The number of customers that are not LoggedIn
-- (Jerome has isLoggedIn = false and Lea has no profile, so she is not logged in either)
SELECT COUNT(*) AS not_logged_in
FROM customer
LEFT JOIN customer_profile ON customer.id = customer_profile.customer_id
WHERE customer_profile.isLoggedIn IS NOT true;


-- ===================== Part II =====================

CREATE TABLE book (
    book_id SERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    author VARCHAR(100) NOT NULL
);

INSERT INTO book (title, author)
VALUES
    ('Alice In Wonderland', 'Lewis Carroll'),
    ('Harry Potter', 'J.K Rowling'),
    ('To kill a mockingbird', 'Harper Lee');

-- CHECK makes sure that the age is never bigger than 15
CREATE TABLE student (
    student_id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    age INTEGER CHECK (age <= 15)
);

INSERT INTO student (name, age)
VALUES ('John', 12), ('Lera', 11), ('Patrick', 10), ('Bob', 14);

-- Junction table (Many to Many) : the pair of foreign keys is the primary key
CREATE TABLE library (
    book_fk_id INTEGER REFERENCES book (book_id) ON DELETE CASCADE ON UPDATE CASCADE,
    student_fk_id INTEGER REFERENCES student (student_id) ON DELETE CASCADE ON UPDATE CASCADE,
    borrowed_date DATE,
    PRIMARY KEY (book_fk_id, student_fk_id)
);

INSERT INTO library (book_fk_id, student_fk_id, borrowed_date)
VALUES
    ((SELECT book_id FROM book WHERE title = 'Alice In Wonderland'),
     (SELECT student_id FROM student WHERE name = 'John'), '2022-02-15'),
    ((SELECT book_id FROM book WHERE title = 'To kill a mockingbird'),
     (SELECT student_id FROM student WHERE name = 'Bob'), '2021-03-03'),
    ((SELECT book_id FROM book WHERE title = 'Alice In Wonderland'),
     (SELECT student_id FROM student WHERE name = 'Lera'), '2021-05-23'),
    ((SELECT book_id FROM book WHERE title = 'Harry Potter'),
     (SELECT student_id FROM student WHERE name = 'Bob'), '2021-08-12');

-- 1. All the columns from the junction table
SELECT * FROM library;

-- 2. The name of the student and the title of the borrowed books
SELECT student.name, book.title
FROM library
INNER JOIN student ON library.student_fk_id = student.student_id
INNER JOIN book ON library.book_fk_id = book.book_id;

-- 3. The average age of the children that borrowed Alice in Wonderland
SELECT AVG(student.age) AS average_age
FROM library
INNER JOIN student ON library.student_fk_id = student.student_id
INNER JOIN book ON library.book_fk_id = book.book_id
WHERE book.title = 'Alice In Wonderland';

-- 4. Delete a student from the Student table
DELETE FROM student WHERE name = 'Bob';

SELECT * FROM library;
-- Answer : the 2 rows of Bob in the library table were deleted automatically,
-- because student_fk_id was created with ON DELETE CASCADE.
