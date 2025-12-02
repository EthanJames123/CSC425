**AI Integration**

- Backend: `server` — Express endpoints `POST /ai/generateChallenge` and `POST /ai/submitForFeedback`.
- Frontend: `ai-client` — Vite React app with `GenerateChallenge` and `SubmissionForm` components.
- Prisma schema: `server/prisma/schema.prisma` (SQLite by default). Run `npx prisma migrate dev` in `server` to create DB.

Quick start (server):

```
cd server
npm install
cp .env.example .env
# optionally set OPENAI_API_KEY and DATABASE_URL
npm run dev
```

Quick start (client):

```
cd ai-client
npm install
npm run dev
```
