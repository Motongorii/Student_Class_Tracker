
# Lecturer Attendance Confirmation System

A Next.js (App Router) + React + TypeScript web app for university departments to track lecturer attendance, confirmed by class reps.

## Features
- Class rep and COD roles
- Track lessons for each unit (12 per unit)
- Progress bars, analytics, filters
- Lock/unlock units, CSV export
- Beautiful theme: Blue, Green, Yellow, Beige

## Tech Stack
- Next.js (App Router)
- React + TypeScript
- Tailwind CSS (custom palette)
- Prisma ORM
- PostgreSQL (fallback SQLite)
- NextAuth (credentials)
- React Hook Form + Zod

## Setup
1. Install dependencies:
	```
	npm install
	```
2. Set up your database in `.env` (PostgreSQL recommended)
3. Run Prisma migration:
	```
	npx prisma migrate dev --name init
	npx prisma generate
	```
4. Seed initial data:
	```
	npm run seed
	```
5. Start the dev server:
	```
	npm run dev
	```

## Seed Users
- COD: username `codjohn`, password `codpassword`
- Class Rep: username `alice.rep`, password `reppassword`

## Folder Structure
- `app/` - Next.js App Router pages
- `components/` - UI components
- `prisma/` - Prisma schema, seed
- `utils/` - Utilities
- `scripts/` - Custom scripts

## Migration Notes
See `prisma/migration-notes.md` for details.

---

For full requirements, see project specification.
