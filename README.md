Afford Medical Backend Assessment
Roll Number
2311CS010341

About Project

This project is developed using Node.js and Express.js. It provides APIs for scheduling vehicle repairs and demonstrates REST API development, routing, controllers, and service implementation.

Technologies Used

-Node.js
-Express.js
-Postman
-JavaScript

Project Structure

controllers/
routes/
services/
utils/
server.js
How to Run

Open terminal in project folder

Install dependencies

npm install

Start server

node server.js

Server will run on

http://localhost:3000

API Testing

Get Schedule

Method: GET

http://localhost:3000/api/schedule

Create Schedule

Method: POST

http://localhost:3000/api/schedule

Sample Request:

{
  "depotId": "DEPOT1",
  "vehicleId": "VH001",
  "estimatedRepairHours": 5
}

Output

The APIs return schedule information and allow creation of repair schedules through JSON requests.

Author

Kola Hemanth Goud

Roll Number: 2311CS010341