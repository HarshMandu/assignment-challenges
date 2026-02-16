# Frontend Code Challenges (React)

This workspace contains the React implementation for the requested frontend challenges:
- Pixel-focused `Login` page (responsive, email validation)
- Posts listing with pagination, post creation and detail view (uses JSONPlaceholder)
- Shopping cart with quantity updates, discount and localStorage persistence

Quick start
1. Install dependencies
   npm install
2. Run dev server
   npm run dev

Routes
- `/` — Login page
- `/posts` — Posts list (pagination)
- `/posts/new` — Create a post (POST to JSONPlaceholder)
- `/posts/:id` — Post detail
- `/cart` — Shopping cart

Notes
- Styling: CSS + CSS Modules, responsive design
- Posts API: https://jsonplaceholder.typicode.com
- To deploy: build and push to Netlify (drag & drop or connect your repo)

Postman collection
- Import `postman_collection.json` (project root) into Postman — contains: Get Posts (paginated), Get Post by ID, Create Post.

Run & GitHub
- See `HOW_TO_RUN.md` for exact commands to run frontend/backend, GitHub push and Netlify deploy steps.

Next steps / Backend
- I can scaffold the NestJS backend in the same workspace if you want the full-stack demo (ask to add `backend/`).
