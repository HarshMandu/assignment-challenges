# HOW TO RUN — Frontend Code Challenges

Quick reference to run the project locally, import the Postman collection and deploy.

## Frontend (React / Vite)
- Location: project root (uses Vite)
- Install dependencies:
  npm install
- Run dev server:
  npm run dev
- Build for production:
  npm run build

## Backend (optional — NestJS)
- Location: `backend/`
- Install & run in dev mode:
  cd backend
  npm install
  npm run start:dev

## Postman collection
- File: `postman_collection.json` (project root)
- Import into Postman and run the three requests:
  - Get Posts (paginated) — uses `_start` & `_limit`
  - Get Post by ID
  - Create Post (POST to JSONPlaceholder — returns `201`)

## GitHub / Netlify (share & deploy)
- To publish to GitHub:
  git init
  git add .
  git commit -m "add code-challenge app"
  git branch -M main
  git remote add origin <your-repo-url>
  git push -u origin main
- To deploy to Netlify: build with `npm run build` and connect the repo in Netlify or use drag & drop on the Netlify dashboard.

## Notes
- The posts API uses JSONPlaceholder (public test API). POST requests return a created object but are not persisted.
- If you want, I can: add a full Postman environment, push to a new GitHub repo, or generate a ZIP for submission — tell me which.
