# Community Lost & Found App

A web application to help students from two nearby communities report and find lost items.

1️⃣ Make sure MySQL is running


Start MySQL Server (Workbench / XAMPP / Services → MySQL).


Make sure the database you created for this project still exists (for example lost_and_found_db or whatever name you used) and matches what’s in:


E:\projects\lost-and-found-community-app\backend\src\main\resources\application.properties
(We already set spring.datasource.url, username, password there.)

Microsoft Windows [Version 10.0.19045.6466]
(c) Microsoft Corporation. All rights reserved.

C:\Users\varun sai krishna>cd ..

C:\Users>cd ..

C:\>cd mysql-8.0.44-winx64

C:\mysql-8.0.44-winx64>cd mysql-8.0.44-winx64

C:\mysql-8.0.44-winx64\mysql-8.0.44-winx64>cd bin

C:\mysql-8.0.44-winx64\mysql-8.0.44-winx64\bin>mysqld

2️⃣ Start the backend (Spring Boot)


Open Command Prompt.


Go to your backend folder:


cd E:\projects\lost-and-found-community-app\backend



Run Spring Boot:


mvn spring-boot:run



Wait until you see something like:


Started LostAndFoundBackendApplication in ... seconds
Tomcat started on port(s): 8080



Test it in the browser:




Open: http://localhost:8080/api/items
You should see a JSON array of items.



3️⃣ Start the frontend (React)


Open another Command Prompt (or PowerShell).


Go to the frontend folder:


cd E:\projects\lost-and-found-community-app\frontend



Install deps if you ever deleted node_modules (otherwise skip):


npm install



Start the React dev server:


npm start



Your browser should open at:




http://localhost:3000


You should see your Lost & Found – Community Portal with:


Search & filters


Create Lost / Found Item form


Recent items list


Status badge + “Mark as Resolved” button for OPEN items



4️⃣ Quick mental checklist


✅ MySQL running


✅ Backend running on 8080 (/api/items works)


✅ Frontend running on 3000 (UI visible)


If you tell me what error you hit at any step, I can debug it with you.

