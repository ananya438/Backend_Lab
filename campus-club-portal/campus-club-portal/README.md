# Campus Club Portal API

Node.js + Express + MongoDB (Mongoose) + Express Validator.

## Setup
1. Install MongoDB locally (or use MongoDB Atlas and put its URI in `.env`).
2. `npm install`
3. Edit `.env` (copy of `.env.example`) – set `MONGO_URI` and `JWT_SECRET`.
4. `npm start` → http://localhost:5000

## Endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/students/signup | Register |
| POST | /api/students/login | Login (returns JWT) |
| GET | /api/students/profile | Profile (header `Authorization: Bearer <token>`) |

## Postman Tests (all POST bodies are raw JSON)

Valid body used as the base:
```json
{
  "name": "Ali Khan",
  "email": "ali.khan@university.edu",
  "studentId": "STU12345",
  "password": "Secure123",
  "preferredClub": "Coding Club"
}
```

| # | Test | Change to make | Expected |
|---|---|---|---|
| 1 | Valid signup | base body | 201 |
| 2 | Missing fields | remove `name` and `studentId` | 400, list of errors |
| 3 | Invalid email | `"email": "ali.khan"` | 400 |
| 4 | Wrong domain | `"email": "ali@gmail.com"` | 400 |
| 5 | Weak password | `"password": "abc123"` | 400 |
| 6 | Unsupported club | `"preferredClub": "Chess Club"` | 400 |
| 7 | Duplicate email | repeat #1 with a different studentId | 409 |
| 8 | Duplicate student ID | repeat #1 with a different email | 409 |
| 9 | Correct login | POST /login `{"email","password"}` | 200 + token |
| 10 | Wrong password | wrong `password` | 401 "Incorrect email or password" |
| 11 | Unregistered email | unknown `email` | 401 (same message) |
| 12 | Missing login data | send `{}` | 400 |
| 13 | Profile | GET /profile with Bearer token from #9 | 200 (no token → 401) |
| 14 | Undefined endpoint | GET /api/unknown | 404 |
