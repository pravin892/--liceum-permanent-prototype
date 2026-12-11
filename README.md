# Liceum Permanent Prototype

Reusable React + Vite frontend prototype.

## Requirements
Node.js 20.19+ or 22.12+, and npm.

## Run locally
```bash
npm install
npm run dev
```
Open the URL Vite prints (normally http://localhost:5173).

## Build
```bash
npm run build
npm run preview
```

## Demo limitations
This is frontend-only. Login accepts any valid email and non-empty password. Signup stores a demo Requester profile in browser localStorage. Password reset, Google and Apple are simulated. No real authentication, OAuth, backend, or email delivery is connected. Never enter real passwords or sensitive data.

## GitHub
Create an empty GitHub repository named `liceum-permanent-prototype`, then run in this folder:
```bash
git init
git add .
git commit -m "Initial Liceum prototype foundation"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/liceum-permanent-prototype.git
git push -u origin main
```
Replace YOUR-USERNAME with your GitHub username.

## Jira workflow
Create a branch for each ticket, e.g. `feature/BCM-326-financial-overview`. Implement in the relevant `src/features/` folder, test, then merge to main.
