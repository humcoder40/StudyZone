# StudyZone (web app)

Class 10 English (PTB) Learn → Practice platform: chapter path, Skill score, XP, book exercises, optional AI grading.

## Local setup

```bash
npm install
cp .env.example .env.local
# Fill DATABASE_URL, Better Auth secrets, GEMINI_API_KEY, etc. from the team’s shared env
npx prisma generate
npm run dev
```

Open http://localhost:3000

### Useful routes

| URL | Page |
|-----|------|
| `/` | Student dashboard |
| `/path` | English unit path |
| `/path/1` | Unit exercises |
| `/path/1/mcq-spelling` | Learn |
| `/path/1/mcq-spelling/practice` | Practice |
| `/login` · `/signup` | Auth (Student works; Parent/Teacher “coming soon”) |

### Database seeds (optional)

```bash
npx tsx prisma/seed-book-exercises.ts
npx tsx prisma/seed-badges.ts
```

## Environment

See `.env.example`. Typical needs:

- `DATABASE_URL` — Neon Postgres  
- Better Auth URL / secret  
- `GEMINI_API_KEY` — short-answer / vision grading  
- R2 keys — handwritten uploads (if used)

If Prisma says it can’t reach Neon, wake the project in the Neon console and retry.

## Deploy

- **Vercel:** see `DEPLOY-VERCEL.md`  
- **Render:** see `DEPLOY-RENDER.md` / `render.yaml`

Never upload real `.env` files to a public host.
