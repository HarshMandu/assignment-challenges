# NestJS Backend — Tasks & Teams

Quick start
1. Start MySQL using Docker (optional but recommended):
   docker-compose up -d
2. Install dependencies:
   npm install
3. Start in dev mode:
   npm run start:dev

Auth
- POST /auth/login — body: { username, password }
  - Uses credentials from `.env` (DEMO_USERNAME / DEMO_PASSWORD)
  - Returns JWT token (use Bearer token for protected endpoints)

APIs (authenticated)
- POST /teams — create team with members
- GET /teams — list teams
- POST /tasks — create task (assign `assigneeId` to attach to team member)
- GET /tasks — list tasks (includes assignee)
- PATCH /tasks/:id — update task properties (including status)
- POST /tasks/:id/assign — assign task to a team member

Notes
- TypeORM defaults to MySQL but supports `DB_CLIENT=sqlite` for an easy local demo (no Docker required). Set `DB_CLIENT=sqlite` in `.env` to use a local `dev.sqlite` file.
- This is a development scaffold: `synchronize: true` is enabled for TypeORM.

Postman collection: `postman_collection.json` (example requests included).
