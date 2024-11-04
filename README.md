# Internet Technologies Homework 6
This repository was made as a part of the TIN (Technologie internetu / Internet Technologie) course at [PJATK](https://pja.edu.pl).
It covers 6th Task, which is fourth Task from the JavaScript and covers creating a backend JavaScript server using Node.js and Express framework, but also integrating using the database into application. The used database eninge is [SQLite](https://www.sqlite.org/index.html).

Tutor site: [Emil Wcisło, Msc.](https://users.pja.edu.pl/~ewcislo/)

## Internet Technologies – Lab #5: JavaScript on the backend

Assignment A – 10 points
Implement a server-side application fulfilling the requirements below. You can use pure Node.js or Express.js (recommended). Use your own creativity to complete the "missing" elements of the requirements. Implementations of all requirements can be presented within a single application, with the exception of requirement 1 – which can be done as a separate script, without web interface. Ensure at least basic usability and readability. 
1.	Initialize a SQLite database, create two tables – one, which will serve as a dictionary table with a primary key column and one Text column, second which will serve as a “main” table, with primary key column, foreign key column (referencing the dictionary table) and at least 3 other columns. Fill the dictionary table with at least 5 rows of data. (2 pts)
![database schema](./schema_database.svg)
2.	Create a view displaying the contents of the main table. Do it in a tabular form, ensure reasonable formatting. Table should have two additional columns – in the first there should be a link or button leading to view allowing editing this row (requirement 4), in the second there should be a link or button leading to view used for deleting  this row (requirement 5) (2 pts)
![database table](./table_database.svg)
3.	Create a view allowing the user to add new row to the main table. Validate data on the backend, execute the necessary SQL commands to insert a new row. Value of the field connected to the dictionary table should be selected using a dropdown using values from the dictionary table, view should be linked to from the page displaying table contents. Return to the main view (requirement 2) afterwards  (2 pts) 
4. 	Create a view allowing the user to edit existing rows in the main table, run the necessary SQL commands to update the row. Validate data on the backend, value of the field connected to the dictionary table should be selected using a dropdown using values from the dictionary table. Return to the main view (requirement 2) afterwards  (2 pts)
5.	Create a view allowing the user to confirm or cancel deletion of the row, execute the necessary SQL commands if user confirm deletion. Return to the main view (requirement 2) afterwards  (2 pts)


## Notes from tutorial:

## Useful links: