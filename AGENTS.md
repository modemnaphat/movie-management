<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes - APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing code that depends on framework behavior. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Agent Guide

Read `MEMORY.md` before making changes. It contains the current product decisions, architecture notes, and known integration details for this project.

## Project Snapshot

- Movie Management technical exam app.
- Stack: Next.js App Router, TypeScript, Tailwind, Prisma 7, PostgreSQL/Supabase, NextAuth credentials, MobX-state-tree, Zod, Vitest.
- Core behavior: authenticated CRUD for movies; only `MANAGER` can delete.
- Movie records include `title`, `yearReleased`, `rating`, and optional poster image stored as `imageUrl`.
- Poster uploads go through the server route `POST /api/uploads` and then Supabase Storage.

## Working Rules

- Keep the folder structure simple. Prefer the existing `src/app`, `src/components`, `src/lib`, `src/stores`, `prisma`, and `tests` layout.
- Do not expose secrets. `.env` is local only; `.env.example` must contain placeholders.
- Never put `SUPABASE_SERVICE_ROLE_KEY` or `sb_secret_...` in client components.
- If changing Prisma models, add a migration under `prisma/migrations`, run `npm run prisma:generate`, and update tests/seed docs as needed.
- For API behavior, enforce authorization server-side. UI hiding is helpful but not sufficient.
- For movie payload changes, update `src/lib/validation.ts`, API tests, MST store types, and UI together.

## Verification

Run these before handing off meaningful code changes:

```bash
npm run lint
npm run test
npm run build
npx prisma validate
```

For database changes against Supabase:

```bash
npx prisma migrate deploy
npm run prisma:seed
```
