-- 1. Retrieve all movies released after the year 2000
SELECT * FROM Movie
WHERE year > 2000;

-- 2. List all directors
SELECT name FROM Person
WHERE role = 'Director';

-- 3. Movies with rating > 8.0
SELECT * FROM Movie
WHERE rating > 8.0;

-- 4. Count total movies
SELECT COUNT(*) AS total_movies FROM Movie;

-- 5. Movies with their directors
SELECT m.name AS movie, p.name AS director
FROM Movie m
JOIN MoviePerson mp ON m.id = mp.movie_id
JOIN Person p ON mp.person_id = p.id
WHERE p.role = 'Director';

-- 6. Total movies per actor/actress
SELECT p.name, COUNT(mp.movie_id) AS total_movies
FROM Person p
JOIN MoviePerson mp ON p.id = mp.person_id
WHERE p.role IN ('Actor', 'Actress')
GROUP BY p.name;

-- 7. Top 2 highest-rated movies
SELECT * FROM Movie
ORDER BY rating DESC
LIMIT 2;

-- 8. Actors/actresses born before 1975 with their movies
SELECT p.name, m.name AS movie
FROM Person p
JOIN MoviePerson mp ON p.id = mp.person_id
JOIN Movie m ON mp.movie_id = m.id
WHERE p.role IN ('Actor', 'Actress')
AND p.birth_year < 1975;

-- 9. Average rating by genre
SELECT genre, AVG(rating) AS avg_rating
FROM Movie
GROUP BY genre;

-- 10. Actors/actresses who worked with Christopher Nolan
SELECT DISTINCT p2.name
FROM Person p1
JOIN MoviePerson mp1 ON p1.id = mp1.person_id
JOIN MoviePerson mp2 ON mp1.movie_id = mp2.movie_id
JOIN Person p2 ON mp2.person_id = p2.id
WHERE p1.name = 'Christopher Nolan'
AND p2.role IN ('Actor', 'Actress');