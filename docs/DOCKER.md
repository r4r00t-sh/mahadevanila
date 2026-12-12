# Docker

Everything needed to run Maha Devanila locally or on a single server with Docker Compose.

| File | Purpose |
| --- | --- |
| `Dockerfile` | Multi-stage image: `dev`, `migrate`, `builder`, `runner` (Next.js standalone) |
| `docker-compose.yml` | Development stack (default) |
| `docker-compose.prod.yml` | Production override (Caddy, no source mounts, limits, log rotation) |
| `.env.docker.example` | Documented environment for the compose network — copy to `.env` |
| `docker/` | Postgres init SQL, Redis config, cron image, Caddyfile, entrypoints, backup scripts |
| `Makefile` | Shortcuts — `make help` |

**Not included: MinIO / object storage.** The site has no user file uploads; all images are static
files in `public/`. Add a storage service only if uploads are introduced.

## Quick start (development)

```bash
cp .env.docker.example .env      # or: make env  — then replace every "change-me"
make up                          # build + start db, redis, mailpit, migrate, app, cron
make logs s=app                  # follow the Next.js dev server
```

| URL | What |
| --- | --- |
| http://localhost:3000 | Site (`next dev`, hot reload via polling) |
| http://localhost:3000/admin | Admin — `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` |
| http://localhost:8025 | Mailpit inbox (all outgoing email in dev) |
| http://localhost:8080 | Adminer (`make tools`; server `db`, user/password from `POSTGRES_*`) |
| `localhost:5432` / `localhost:6379` | Postgres / Redis from the host (bound to 127.0.0.1 only) |

Start-up order: `db` healthy → `migrate` runs `prisma migrate deploy` + `prisma db seed` and exits 0
→ `app` starts (waits for `redis` and `mailpit` health) → `cron` starts once `app` is healthy.

> `.env` is shared with host-side `npm run dev`. Inside compose, `DATABASE_URL` and `REDIS_URL` are
> always rebuilt from `POSTGRES_*` / `REDIS_PASSWORD` with the compose hostnames (`db`, `redis`), so a
> `.env` that points at `localhost` still works in containers. Host tools need the `localhost` form.

### Services

| Service | Image | Notes |
| --- | --- | --- |
| `db` | `postgres:16-alpine` | Volume `pgdata`; `docker/postgres/init.sql` creates `maha_devanila` + `maha_devanila_test`; UTC |
| `redis` | `redis:7-alpine` | Rate limiting; password via `--requirepass`, AOF on, volume `redisdata` |
| `mailpit` | `axllent/mailpit` | SMTP `mailpit:1025`, UI `:8025` |
| `migrate` | `Dockerfile` → `migrate` | One-shot; `RUN_SEED=true` (dev default) seeds after migrating |
| `app` | `Dockerfile` → `dev` | Source bind-mounted; `node_modules` and `.next` are container-local volumes |
| `cron` | `docker/cron` | BusyBox crond, `TZ=Asia/Kolkata`; calls the app with `Authorization: Bearer $CRON_SECRET` |
| `adminer` | `adminer` | Profile `tools` |
| `tunnel` | `cloudflare/cloudflared` | Profile `tunnel`; needs `CLOUDFLARE_TUNNEL_TOKEN` |

All services share the `maha` bridge network.

### Scheduled jobs

`docker/cron/crontab` (Asia/Kolkata):

| Schedule | Endpoint |
| --- | --- |
| every 15 min | `POST /api/cron/expire-holds` |
| 09:00 and 18:00 | `POST /api/cron/reminders` |

`expire-holds` also runs once when the cron container starts. Run a job by hand:
`docker compose exec cron run-job.sh reminders`. The database stores UTC; only the schedule is IST.

### Common tasks

```bash
make migrate          # apply pending migrations (no seed)
make seed             # prisma db seed (idempotent — only creates missing rows)
make reset-db         # wipe dev DB, re-apply migrations, seed (asks for confirmation)
make shell            # sh in the app container  (s=db for another service)
make psql             # psql into maha_devanila
make test             # next typegen + typecheck + unit tests in the dev image
make tools            # Adminer
make tunnel           # Cloudflare tunnel
make config-check     # validate both compose files
make healthy          # service health + /api/health
make down             # stop (data volumes kept; `docker compose down -v` deletes them)
```

New migration during development (writes into `prisma/migrations/` through the bind mount):

```bash
docker compose exec app npx prisma migrate dev --name <change>
```

## Production

Single host with Docker, DNS for `DOMAIN` pointing at it, ports 80/443 open.

```bash
cp .env.docker.example .env
# set: DOMAIN, ACME_EMAIL, NEXT_PUBLIC_SITE_URL=https://<domain>, AUTH_URL/NEXTAUTH_URL=https://<domain>,
#      fresh POSTGRES_PASSWORD, REDIS_PASSWORD, AUTH_SECRET, CRON_SECRET, SEED_ADMIN_PASSWORD,
#      real email (RESEND_API_KEY or SMTP_*), PAYMENT_MODE (+ Razorpay keys if razorpay)
RUN_SEED=true make prod-up       # first deploy: migrate + seed (creates the admin and catalog)
make prod-up                     # later deploys: rebuild, migrate, restart
```

What the override changes:

- `app` builds the `runner` target: `node server.js` from `.next/standalone`, user `nextjs`,
  `HEALTHCHECK` on `/api/health`, no source mounts, not published — only Caddy reaches it.
- `caddy` terminates TLS for `{$DOMAIN}` (automatic Let's Encrypt), compresses, sets immutable caching
  for `/_next/static/*`, and returns 404 for `/api/cron/*` (cron runs over the internal network only).
- `db`, `redis` publish no ports; `mailpit` only starts with `--profile mail`.
- `migrate` defaults to `RUN_SEED=false`.
- `restart: unless-stopped`, CPU/memory limits, json-file logs rotated at 10 MB × 5.

`NEXT_PUBLIC_*` values are compiled into the bundle, so they are passed as build args from `.env`;
**rebuild after changing any of them** (`make prod-up` always rebuilds). Server-only secrets are read
at runtime from `env_file` and are never baked into the image (`.dockerignore` excludes `.env*`).

Payments default to `PAYMENT_MODE=offline`. For Razorpay, set the keys and point the dashboard
webhook at `https://<domain>/api/webhooks/razorpay`.

### Backups

```bash
make backup                                 # dev   → backups/maha_devanila-<UTC>.dump
make backup COMPOSE_FILES=prod              # prod
make restore FILE=backups/maha_devanila-20260101T000000Z.dump [COMPOSE_FILES=prod]
```

`backup.sh` runs `pg_dump --format=custom` inside the `db` container and keeps the newest
`BACKUP_KEEP` (default 14) dumps. `restore.sh` asks for confirmation (`FORCE=1` skips it), stops
`app` + `cron`, runs `pg_restore --clean --if-exists --single-transaction`, and starts them again.
Copy `backups/` off the host — a schedule example for the host crontab:

```cron
30 2 * * * cd /srv/maha-devanila && COMPOSE_FILES=prod make backup >> backups/backup.log 2>&1
```

### Cloudflare Tunnel (optional)

Instead of opening 80/443, create a tunnel in Cloudflare Zero Trust, set its public hostname service to
`http://caddy:80` (prod) or `http://app:3000` (dev), put the token in `CLOUDFLARE_TUNNEL_TOKEN`, and
run `docker compose ... --profile tunnel up -d tunnel`. When the tunnel serves the site over plain
HTTP to Caddy, set `DOMAIN=:80` (Caddy then skips certificate issuance).

## Image targets

| Target | Base | Contents |
| --- | --- | --- |
| `deps` | `node:22-bookworm-slim` | `npm ci` (incl. dev deps; postinstall runs `prisma generate`) |
| `dev` | base | deps + source, `npm run dev`, `WATCHPACK_POLLING` / `CHOKIDAR_USEPOLLING` |
| `migrate` | base | full `node_modules` + `prisma/`; entrypoint `entrypoint-migrate.sh` |
| `builder` | base | `prisma generate` + `next build` (dummy `DATABASE_URL`) |
| `runner` | base | standalone server, `.next/static`, `public/`, `prisma/`, Prisma engines |

Build one directly: `docker build --target runner -t maha-devanila-app .`

## Troubleshooting

**`migrate` exits non-zero / app never starts.** `docker compose logs migrate`. Usual causes: wrong
`POSTGRES_PASSWORD` for an existing `pgdata` volume (the password is fixed at volume creation — change
it with `ALTER USER` or recreate the volume with `docker compose down -v`), or a failed migration
(`docker compose run --rm migrate npx prisma migrate status`).

**Changed `POSTGRES_*` but nothing happened.** `init.sql` and `POSTGRES_*` only apply to an empty
volume. `docker compose down -v && make up` (destroys data) or change them in SQL.

**`cron` restarting with "CRON_SECRET is not set".** Set `CRON_SECRET` in `.env`; the app and cron
read the same value. `401` responses in cron logs mean the two values differ — recreate both
containers after editing `.env` (`docker compose up -d app cron`).

**Hot reload doesn't pick up edits.** Polling is enabled in the dev image; on Docker Desktop make sure
the project is in a shared folder. For very large trees raise the interval with `WATCHPACK_POLLING=1000`.

**`Cannot find module` after `npm install` / `package.json` change.** `node_modules` lives in an
anonymous volume; recreate it: `docker compose up -d --build -V app`.

**Prisma client out of date after editing `schema.prisma`.** `docker compose exec app npx prisma generate`
(or rebuild with `-V`). Production images regenerate on every build.

**`PrismaClientInitializationError` mentioning a binary target / `libssl`.** The schema targets
`debian-openssl-3.0.x`; images must stay on Debian bookworm (not Alpine) unless `binaryTargets` is
updated to match.

**`next build` fails trying to reach the database.** The builder has no database
(`DATABASE_URL` points at 127.0.0.1). Pages that query Prisma must be dynamic — call
`await connection()` (or read request data) before the query, or wrap the query in a cached function
that is only invoked at request time.

**Files created by the container are owned by another user.** The dev container runs as `node`
(uid 1000). If your host uid differs, add `user: "${UID}:${GID}"` to `app` in a
`docker-compose.override.yml` (git-ignored).

**Port already in use.** Change `APP_PORT`, `DB_PORT`, `REDIS_PORT`, `MAILPIT_*_PORT` or `ADMINER_PORT`
in `.env`.

**Caddy can't obtain a certificate.** DNS for `DOMAIN` must resolve to the host and ports 80/443 must
be reachable; check `docker compose -f docker-compose.yml -f docker-compose.prod.yml logs caddy`.
Certificates persist in the `caddy_data` volume — don't delete it (Let's Encrypt rate limits).

**Auth.js `UntrustedHost` error.** Keep `AUTH_TRUST_HOST=true` and set `AUTH_URL` to the public URL.

**Emails don't arrive in Mailpit.** The app must use SMTP (`SMTP_HOST=mailpit`, `SMTP_PORT=1025`).
If `RESEND_API_KEY` is set it takes precedence; with no provider configured emails are only logged
(see the `EmailLog` table).
