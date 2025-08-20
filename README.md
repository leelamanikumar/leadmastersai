# LeadMastersAI Exam Module

Student-side exam module built with React (Vite) and Node.js (Express) + MongoDB.

## Live Demo
- Frontend: https://leadmastersai-1.onrender.com
- Backend health: https://leadmastersai.onrender.com/api/health

## Tech
- Frontend: React + Vite, react-router-dom, axios
- Backend: Node.js, Express.js, MongoDB (Mongoose), JWT, bcrypt

## Setup

1) Backend
- Prereq: MongoDB running locally (mongodb://localhost:27017)
- Create `.env` in `backend/` with:

```
MONGODB_URI=mongodb://localhost:27017/leadmastersai
JWT_SECRET=supersecret_jwt_key_change_me
PORT=5000
```

- Install deps and seed sample data:

```
cd backend
npm install
npm run seed
npm run dev
```

2) Frontend

```
cd frontend
npm install
npm run dev
```

If backend runs on a different host/port, create `frontend/.env`:

```
VITE_API_BASE=http://localhost:5000/api
```

## Usage
- Register a user or use the seeded demo account: `demo@example.com` / `password123`.
- Click Start Exam, answer MCQs, use timer (30 mins), submit to see score.

## API Endpoints
- POST `/api/auth/register` { name, email, password }
- POST `/api/auth/login` { email, password }
- GET `/api/exams/start` (Authorization: Bearer <token>)
- POST `/api/exams/submit` { answers:[{questionId, selectedIndex}], durationSeconds } (Authorization)

### Curl examples

```
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Demo","email":"demo2@example.com","password":"password123"}'

curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"password123"}'

# Replace $TOKEN with JWT from login
curl -X GET http://localhost:5000/api/exams/start \
  -H "Authorization: Bearer $TOKEN"

curl -X POST http://localhost:5000/api/exams/submit \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"answers":[{"questionId":"<id>","selectedIndex":1}],"durationSeconds":120}'
```

## Notes
- No admin or question management screens per scope.
- Questions randomized via Mongo $sample.


