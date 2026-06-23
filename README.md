# Al Shamail Academy

Online school platform with React frontend (Vercel) and Express backend (Render).

## Deploy in 3 steps

### Step 1 — Push to GitHub
Initialize a new repo and push this entire folder to GitHub.

### Step 2 — Deploy Backend to Render
1. Go to https://render.com → New → Web Service
2. Connect your GitHub repo
3. Set Root Directory → artifacts/api-server
4. Build: npm install -g pnpm && pnpm install && pnpm run build
5. Start: node dist/index.cjs
6. Add these Environment Variables:

| Key | Value |
|-----|-------|
| NODE_ENV | production |
| TRUST_PROXY | 1 |
| DATABASE_URL | Your Neon connection string |
| SESSION_SECRET | Any 32+ char random string |
| CORS_ORIGIN | https://YOUR-APP.vercel.app |

### Step 3 — Deploy Frontend to Vercel
1. Go to https://vercel.com → New Project
2. Connect your GitHub repo
3. Set Root Directory → artifacts/al-shamail
4. Framework: Vite | Build: pnpm build | Output: dist
5. Update artifacts/al-shamail/vercel.json with your Render URL

## Run locally
cp .env.example .env
# Fill in DATABASE_URL and SESSION_SECRET

pnpm install
pnpm run db:push
pnpm run dev:api
pnpm run dev:web

## Demo logins
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@alshamail.edu | admin123 |
| Teacher | teacher@alshamail.edu | teacher123 |
| Student | student@alshamail.edu | student123 |
