# Movie Management

A full-stack Next.js technical exam project for managing movie records with a CRUD GUI, REST API, PostgreSQL persistence, NextAuth credentials login, TypeScript, and MobX-state-tree frontend state.

## Features

- CRUD movie records with title, release year, rating, and optional poster upload to Supabase Storage.
- Role-based access for `MANAGER`, `TEAMLEADER`, and `FLOORSTAFF`.
- Server-side delete enforcement: only `MANAGER` users can delete movies.
- REST API under `/api/movies`.
- Zod validation for API request bodies.
- Prisma data layer backed by PostgreSQL.
- MobX-state-tree store for frontend movie state.

## Setup

Install dependencies:

```bash
npm install
```

Create `.env` from `.env.example`, then set the Supabase connection strings and storage keys:

```bash
cp .env.example .env
```

On PowerShell, use:

```powershell
Copy-Item .env.example .env
```

Use `DATABASE_URL` for the pooled runtime connection and `DIRECT_URL` for Prisma migrations. Use `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `SUPABASE_STORAGE_BUCKET` for poster uploads. The storage bucket should be public so saved poster URLs can render in the movie table.

Generate Prisma client, migrate, and seed demo data. The seed script also uploads generated poster images to Supabase Storage:

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

Run the app:

```bash
npm run dev
```

Open http://localhost:3000.

## Demo Accounts

All seeded accounts use the password `Password123!`.

| Role | Email |
| --- | --- |
| `MANAGER` | `manager@example.com` |
| `TEAMLEADER` | `teamleader@example.com` |
| `FLOORSTAFF` | `floorstaff@example.com` |

## API

- `GET /api/movies`
- `POST /api/movies`
- `GET /api/movies/:id`
- `PUT /api/movies/:id`
- `DELETE /api/movies/:id`
- `POST /api/uploads`

All endpoints require an authenticated session. Delete additionally requires the `MANAGER` role. Upload accepts a multipart `file` image and stores it in Supabase Storage.

## Quality Notes

Security approach:

- Passwords are hashed with bcrypt.
- Sessions use JWT strategy via NextAuth.
- Role permissions are enforced on the API, not only in the UI.
- API payloads are validated with Zod before database writes.

Performance considerations:

- Movie list queries are ordered and indexed by common scan fields.
- Prisma client is reused in development to avoid connection churn.
- The frontend keeps a small MobX-state-tree store and updates local state after mutations.

## Tests

```bash
npm run lint
npm run test
npm run build
```

The test suite covers validation and API authorization behavior, including the manager-only delete rule.

## Implementation Duration

Approximate implementation duration: 1 working day.
