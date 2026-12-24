# Docker

This project deploys as two containers: the Next.js app and PostgreSQL 16.

| File | Purpose |
| --- | --- |
| `Dockerfile` | Multi-stage image: `migrate` and `runner` (Next.js standalone) |
| `docker-compose.yml` | Postgres, one-shot migrate job, app |
| `.env.docker.example` | Compose environment template — copy to `.env` |

## Start

```bash
cp .env.docker.example .env
# replace POSTGRES_PASSWORD, AUTH_SECRET, ADMIN_* values
docker compose up --build -d
```

Start-up order: `db` healthy → `migrate` runs `prisma migrate deploy` and exits 0 → `app` starts.

| URL | What |
| --- | --- |
| http://localhost:3000 | Site |
| http://localhost:3000/api/health/ | Database health |
| `127.0.0.1:5432` | Postgres from the host only |

Named volumes:

- `pgdata` — PostgreSQL data
- `uploads` — photos uploaded from the team panel

`docker compose down` keeps those volumes. `docker compose down -v` deletes them.

## Local app, Docker database

```bash
docker compose up -d db
# DATABASE_URL in .env.local should use 127.0.0.1:5432 and the same POSTGRES_* values
npx prisma migrate deploy
npm run dev
```

## Notes

- `ADMIN_BASE_PATH` is baked into the image at build time because the team panel prefix is also a public rewrite. Rebuild after changing it.
- Escape `$` in Compose `.env` as `$$`.
- Uploaded photos are not stored in Postgres; keep the `uploads` volume with the database backups.
