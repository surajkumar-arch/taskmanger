
TaskMaster Complete — Local Dev Setup
Files in this zip:
- server/  (Node/Express backend)
- client/  (React + Vite frontend)
- docker-compose.yml (starts mongo, server, client in dev mode)
Quick start (without Docker):
1. Start MongoDB locally (or set MONGODB_URI)
2. Backend: cd server && npm install && cp .env.example .env && npm run dev
3. Frontend: cd client && npm install && cp .env.example .env && npm run dev
Seeded users: admin@example.com / password123 and user@example.com / password123 (run server/src/seed.js)
Notes:
- This is a demo dev build. Forgot password returns token in response for demo. Google auth is a dummy endpoint.
- For production, secure tokens and implement proper OAuth/email sending.
