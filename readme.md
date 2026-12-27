# Expense Tracker
A MERN app to record and track daily spending.

## Features
- Add, view, edit and delete expenses
- Categories and total amount
- Input validation and error messages

## Technologies
MongoDB, Express.js, React (Vite), Node.js

## Architecture
React -> Express API (/api/expenses) -> Mongoose -> MongoDB Atlas

## Setup (Node 20.6 or later)
1. Clone this repository.
2. In server, create .env with MONGO_URI=your_connection_string and PORT=5000
3. In server: npm install, then npm run dev
4. In client (new terminal): npm install, then npm run dev
5. Open http://localhost:5173
6. Run tests: npm test (inside server)

## Screenshots
![Home](screenshots/home.png)
![Add](screenshots/add.png)
![Update](screenshots/update.png)
![Delete](screenshots/delete.png)
![Validation](screenshots/validation.png)

## Known limitations
- No login, so all users share the same data
- No search, filtering or pagination
- Automated tests cover only the data model
- Request bodies are not explicitly checked to be objects

## AI development experience (Code0)
I used Code0 for these tasks:

1. Fixing a deprecation warning: it changed my tests to use await validate(). I ran npm test and all 3 passed.
2. Reviewing error handling: it found oversized requests returned 500. I added a 413 response and tested it with a large request.
3. Understanding data flow: it explained the path from the form to MongoDB. I checked this against App.jsx, api.js and expenses.js.