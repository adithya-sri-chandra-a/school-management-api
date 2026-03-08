# School Management API

This project is a Node.js REST API built using Express.js and MySQL for managing school data.

## Features

- Add new schools
- Retrieve schools sorted by distance
- Uses MySQL database
- REST API built with Express.js

## Technologies Used

- Node.js
- Express.js
- MySQL
- Postman
- Render (deployment)

## API Endpoints

### Add School

POST /addSchool

Example Request Body:

{
  "name": "ABC School",
  "address": "Hyderabad",
  "latitude": 17.385,
  "longitude": 78.4867
}

---

### List Schools

GET /listSchools?latitude=17.385&longitude=78.4867

Returns all schools sorted by distance from the user location.

## Installation

1. Clone the repository

git clone https://github.com/adithya-sri-chandra-a/school-management-api.git


2. Install dependencies

npm install

3. Run the server

node server.js

Server will start on:

http://localhost:3000

## Deployment

The API is deployed on Render.

## Author

Adithya
