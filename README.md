# Sampada's portfolio

Static frontend (`public/`) plus two serverless API routes (`api/`):

- `GET /api/github`: live contribution graph and repos for `Sampada-23-00`
- `POST /api/ask`: "Ask me" chat that answers from your resume using the Gemini API (free tier)

All content (experience, projects, skills…) lives in `public/data.js`. Edit it there and both the page and the chat update.

## Run locally

1. Get a free key at https://aistudio.google.com/apikey and paste it after `GEMINI_API_KEY=` in `.env` (copy `.env.example` if `.env` doesn't exist)
2. `npm start`, then open http://localhost:3000

No packages to install: the server uses only built-in Node features.

## Deploy (Vercel, free tier)

1. Push this folder to a GitHub repo (`.env` is git-ignored, so your key stays out of the repo)
2. Import the repo at vercel.com/new (framework preset: **Other**)
3. In Project → Settings → Environment Variables, add `GEMINI_API_KEY` (and optionally `GITHUB_TOKEN`)
4. Deploy. Vercel serves `public/` and turns `api/*.js` into functions automatically

## Customize

- **Photo:** save a square photo as `public/photo.jpg` (until then your GitHub avatar is shown)
- **Resume:** replace `public/resume.pdf`
- **Colors:** edit the variables at the top of `public/styles.css`
- **Keyboard shortcuts:** `T` toggles the theme, `H` goes home, `A` opens the chat
