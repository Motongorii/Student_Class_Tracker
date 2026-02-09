# Migration Notes

## Initial Setup
1. Ensure your DATABASE_URL is set in .env (PostgreSQL preferred, fallback SQLite).
2. Run `npx prisma migrate dev --name init` to create the initial migration.
3. Run `npx prisma generate` to generate the Prisma client.

## Seed Script
- Use `prisma/seed.ts` to populate initial data: departments, lecturers, units, one COD, one class rep.

## Fallback to SQLite
- If PostgreSQL is not available, change provider in schema.prisma to `sqlite` and update DATABASE_URL accordingly.

## Constraints
- Unique: (unitId, lessonNumber) in LessonLog
- lessonNumber: 1..12 (validate in code)
- unit.isLocked: true prevents class rep edits
- Edit/delete allowed only if createdAt is today AND submittedByUserId matches

---

## Example .env
```
DATABASE_URL="postgresql://user:password@localhost:5432/attendance_db"
```

## Example SQLite .env
```
DATABASE_URL="file:./dev.db"
```
