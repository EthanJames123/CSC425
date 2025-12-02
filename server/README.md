# AI Server (Express)

This is a minimal Express backend providing AI endpoints used by the project.

Setup

1. cd into `server`
2. copy `.env.example` to `.env` and set `OPENAI_API_KEY` and `DATABASE_URL` if using Prisma
3. npm install
4. If using Prisma: `npx prisma migrate dev --name init` to create SQLite DB
5. Start server: `npm run dev` or `npm start`

Endpoints

- `POST /ai/generateChallenge` — body: { difficulty?, topic?, seed? }
- `POST /ai/submitForFeedback` — body: { id?, content }

Notes

- If `OPENAI_API_KEY` is not set the server returns deterministic mock responses (useful for local tests).
- Prisma schema lives in `prisma/schema.prisma`.
