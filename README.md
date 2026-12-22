# Assignment 2: Personal Portfolio Management System with Express.js

**Name:** Zholdybek Nurbakyt
**Group:** SE-2510

## 1. Objective

Build a backend application with Node.js and Express.js for managing personal portfolio profiles.
The goal is to practise MVC architecture, modular routing with `express.Router()`, controllers, models,
middleware, and error handling. No frontend is needed: every feature is tested with Postman.

## 2. Project Structure

```
portfolio-api/
├── app.js                       # Entry point: server, middleware, 404, error handler
├── models/
│   └── profileModel.js          # Model: profile data stored in an array
├── controllers/
│   └── profileController.js     # Controller: handles requests and responses
├── routes/
│   └── profileRoutes.js         # Routes: endpoints connected to controllers
├── middleware/
│   ├── logger.js                # Custom middleware: logs each request
│   └── validateProfile.js       # Validates required fields (POST, PUT)
├── screenshots/                 # Postman screenshots
├── package.json
└── README.md
```

## 3. Setup Steps

1. Create the project and install Express:
   ```bash
   npm init -y
   npm install express
   ```
2. Create the folders `models/`, `controllers/`, `routes/`, `middleware/`.
3. Write the model, controller, routes, and middleware (see the project structure above).
4. Write `app.js`: configure Express, `express.json()`, routes, 404 handler and error handler, and listen on port 3000.
5. Start the server:
   ```bash
   npm start
   ```
   The server runs at `http://localhost:3000`.
6. Test every endpoint in Postman.

### Step details

**Step 1: Project setup.** `npm init -y` creates `package.json`. `npm install express` adds Express 5 as a dependency.

**Step 2: Server.** `app.js` creates the app with `express()`, parses JSON with `express.json()`, and listens on port 3000.

**Step 3: MVC.**
- *Model* (`models/profileModel.js`): stores profiles in an array and offers `getAll`, `getById`, `create`, `update`, `remove`. It does not know about HTTP.
- *Controller* (`controllers/profileController.js`): reads `req`, calls the model, and sends `res` with the right status code.
- *Routes* (`routes/profileRoutes.js`): maps `GET/POST/PUT/DELETE` to controller functions with `express.Router()`.

**Step 4: Modular routing.** `app.js` mounts the router with `app.use('/api/profiles', profileRoutes)`.

**Step 5: CRUD.** See the endpoint table in section 4.

**Step 6: Middleware and errors.**
- `validateProfile` checks that `name`, `email`, `title`, `bio` are non-empty strings and that `email` looks valid. It returns 400 otherwise.
- The 404 handler in `app.js` catches unknown routes.
- The error handler in `app.js` (4 parameters) returns JSON for every error: 400 for bad JSON, the given status for other client errors, and 500 for server errors.

**Step 7: Postman tests.** See section 6.

## 4. API Endpoints

Base URL: `http://localhost:3000/api/profiles`

| Method | Endpoint | Description | Success | Errors |
|--------|----------|-------------|---------|--------|
| GET | `/api/profiles` | Get all profiles | 200 | - |
| GET | `/api/profiles/:id` | Get one profile | 200 | 400 (id is not a number), 404 (not found) |
| POST | `/api/profiles` | Create a profile | 201 | 400 (missing fields, bad email, bad JSON) |
| PUT | `/api/profiles/:id` | Update a profile | 200 | 400, 404 |
| DELETE | `/api/profiles/:id` | Delete a profile | 200 | 400, 404 |

### Profile body (POST and PUT)

```json
{
  "name": "Ann Smith",
  "email": "ann@example.com",
  "title": "Frontend Developer",
  "bio": "I build web interfaces with React."
}
```

### Error response format

```json
{
  "error": "Bad Request",
  "message": "Missing or empty required fields: email, title, bio"
}
```

## 5. Status Codes

| Code | Meaning in this project |
|------|--------------------------|
| 200 | Successful GET, PUT, DELETE |
| 201 | Profile created |
| 400 | Invalid id, missing or empty fields, invalid email, invalid JSON |
| 404 | Profile or route not found |
| 500 | Unexpected server error |

## 6. Postman Testing

Test both valid and invalid requests for every endpoint.

| # | Request | Expected status |
|---|---------|-----------------|
| 1 | GET `/api/profiles` | 200 |
| 2 | GET `/api/profiles/1` | 200 |
| 3 | GET `/api/profiles/99` | 404 |
| 4 | GET `/api/profiles/abc` | 400 |
| 5 | POST `/api/profiles` with all fields | 201 |
| 6 | POST `/api/profiles` with missing fields | 400 |
| 7 | POST `/api/profiles` with invalid email | 400 |
| 8 | POST `/api/profiles` with broken JSON | 400 |
| 9 | PUT `/api/profiles/1` with all fields | 200 |
| 10 | PUT `/api/profiles/99` | 404 |
| 11 | DELETE `/api/profiles/1` | 200 |
| 12 | DELETE `/api/profiles/1` again | 404 |
| 13 | GET `/unknown` | 404 |

### Screenshots

**Step: GET all profiles**
![GET all profiles](screenshots/01-get-all.png)

**Step: GET profile by id (valid and 404)**
![GET by id](screenshots/02-get-by-id.png)

**Step: POST create profile (201 and 400)**
![POST profile](screenshots/03-post.png)

**Step: PUT update profile (200 and 404)**
![PUT profile](screenshots/04-put.png)

**Step: DELETE profile (200 and 404)**
![DELETE profile](screenshots/05-delete.png)

**Step: Unknown route (404)**
![404 route](screenshots/06-404.png)

## 7. Work Process Summary

1. Read the assignment and planned the MVC folders.
2. Created the project with npm and installed Express.
3. Wrote the model with an array, then the controller, then the routes.
4. Added validation middleware and the error handlers in `app.js`.
5. Started the server and tested each endpoint in Postman, checking status codes and JSON.
6. Wrote this README with the screenshots.

## 8. Reflection

The most useful part of this assignment was seeing how MVC keeps code organized. The model only manages data, the controller only handles HTTP, and the routes only connect URLs to controllers. Middleware made validation reusable, and the centralized error handler made every error response look the same. In the future I would replace the array with a real database and add tests.
