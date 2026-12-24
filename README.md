# Maha Devanila

Forest retreat website with a private team panel for bookings, messages and photos.

The team panel is **not** at `/admin`. Direct hits to `/admin` return the normal 404. Sign-in uses a hashed password, an HTTP-only session cookie, rate limits, and same-origin checks.

Bookings, payments, contact messages, waitlist entries and photo overrides are stored in **PostgreSQL**. Uploaded photos live on disk under `data/uploads/` (a Docker volume in containers).

The hut catalogue still lives in code. Payment gateway checkout can be added later; the `Payment` table is already there for manual records and a future provider such as Razorpay.

## Run locally

```bash
cp .env.example .env.local
# fill AUTH_SECRET, ADMIN_BASE_PATH, ADMIN_EMAIL, ADMIN_PASSWORD_HASH, DATABASE_URL

# start Postgres (or point DATABASE_URL at your own server)
cp .env.docker.example .env
# set POSTGRES_PASSWORD and matching DATABASE_URL
docker compose up -d db

npm install
npx prisma migrate deploy
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Generate secrets:

```bash
openssl rand -base64 48
node scripts/hash-password.mjs 'choose-a-long-password'
```

Then open `/{ADMIN_BASE_PATH}/login/`.

## Production with Docker

```bash
cp .env.docker.example .env
# set POSTGRES_PASSWORD, AUTH_SECRET, ADMIN_BASE_PATH, ADMIN_EMAIL, ADMIN_PASSWORD_HASH
docker compose up --build -d
```

Compose starts Postgres, applies migrations, then runs the Next.js container on port 3000. Database files and uploaded photos persist in named volumes `pgdata` and `uploads`.

Health check: `GET /api/health/`.

Set real public contact details before launch:

```bash
NEXT_PUBLIC_SITE_URL="https://your-domain.example"
NEXT_PUBLIC_PHONE="+91..."
NEXT_PUBLIC_WHATSAPP="91..."
NEXT_PUBLIC_EMAIL="stay@your-domain.example"
```

Put a reverse proxy with TLS in front of the app container.

## Main routes

**Public:** `/` `/stay/` `/about/` `/experiences/` `/dining/` `/getting-here/` `/plan-your-visit/` `/gallery/` `/contact/` `/wildlife-safety/` `/legal/*`

**Booking:** `/book/` `/booking/` `/booking/confirmation/?ref=`

**Team:** `/{ADMIN_BASE_PATH}/` after sign-in. Images: `/{ADMIN_BASE_PATH}/images/`
