# Deployment Guide

This project is a monorepo with a Vite React client, an Express API, and MongoDB. The recommended production setup is:

- MongoDB Atlas for the database
- Render Web Service for `server/`
- Vercel project for `client/`

## Before publishing to GitHub

1. Rotate the MongoDB Atlas database password. It was previously stored in a local example file and should not be reused.
2. Confirm `server/.env` is ignored. Never commit it.
3. Commit the source, `server/.env.example`, `client/vercel.json`, and this guide.

## MongoDB Atlas

1. Create a cluster and database user.
2. Add the deployment service IP access. For initial testing, Atlas can allow `0.0.0.0/0`; restrict this later where possible.
3. Use a connection string with a database name:

```text
mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/amcat_db
```

If the password contains reserved URL characters, percent-encode them. For example, `#` becomes `%23`.

Seed the database locally using the Atlas URI:

```powershell
Push-Location server
$env:MONGODB_URI='mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/amcat_db'
node scripts/seedQuestions.js
node scripts/validateQuestionBank.js
Pop-Location
```

The validation report should contain 66 questions and 66 unique question keys.

## GitHub

The current directory must be a Git repository before it can be pushed:

```powershell
git init
git add .
git status
git commit -m "Prepare assessment app for deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Create an empty private GitHub repository first. Do not commit `server/.env`; the root `.gitignore` excludes it.

If this project already belongs to another Git repository, inspect the remote before adding one:

```powershell
git remote -v
```

## Render API

Create a Render **Web Service** from the GitHub repository.

- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`

Add these environment variables in Render:

```text
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/amcat_db
CLIENT_ORIGIN=https://YOUR-VERCEL-DOMAIN.vercel.app
NODE_ENV=production
```

Render supplies `PORT` automatically. After deployment, verify:

```text
https://YOUR-RENDER-DOMAIN.onrender.com/api/health
```

The response should report `"ok": true` and `"db": "connected"`.

## Vercel client

Create a Vercel project from the same GitHub repository.

- Root Directory: `client`
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

Add this environment variable:

```text
VITE_API_URL=https://YOUR-RENDER-DOMAIN.onrender.com/api
```

Redeploy after setting the variable. The client uses `/api` locally through the Vite proxy and the Render URL in production. `client/vercel.json` keeps React Router routes working after refresh.

## Verification

Run locally before deploying:

```powershell
Push-Location client
npm install
npm run lint
npm run build
Pop-Location
```

Then verify in production:

1. Start an assessment.
2. Confirm the API requests use the Render URL, not `localhost`.
3. Confirm the candidate payload does not contain `correctAnswer` or `correctAnswerIndex`.
4. Select, change, and clear an answer.
5. Mark a question for review and refresh the browser.
6. Submit and verify section scores.
7. Download the result PDF.

## Production notes

- Render free instances may sleep and make the first request slow.
- Keep MongoDB credentials only in Atlas, Render, and local ignored environment files.
- The coding screen remains a prototype and is not a production compiler service.
- Authentication is not implemented, so attempts are anonymous as designed.
