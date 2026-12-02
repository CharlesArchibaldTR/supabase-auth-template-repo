# Supabase + Next.js auth demo

Minimal [Next.js](https://nextjs.org) (App Router) app with [Supabase Auth](https://supabase.com/docs/guides/auth): **email + password** and **Google** sign-in, using [`@supabase/ssr`](https://supabase.com/docs/guides/auth/server-side/nextjs) for cookie-based sessions.

## Requirements

- Node.js 20+ (this repo was generated with Next 16)
- A [Supabase](https://supabase.com) project

## Setup

1. Copy environment variables:

   ```bash
   cp .env.example .env.local
   ```

   Fill in **Project URL** and **anon public** key from Supabase → **Project Settings** → **API**.

2. In Supabase → **Authentication** → **URL configuration**:

   - Set **Site URL** to `http://localhost:3000` (or your deployed origin).
   - Add **Redirect URL**: `http://localhost:3000/auth/callback`.

3. Enable **Google** under **Authentication** → **Providers** (OAuth client from [Google Cloud Console](https://console.cloud.google.com/)).

4. Install and run:

   ```bash
   npm install
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Database Setup

This repository contains database migrations and seed data for the book store under the `supabase/` directory.

### Applying Migrations and Seed Data

**Option 1: Using Supabase CLI (Recommended)**
If you have the Supabase CLI installed, you can apply migrations and seed data by running:
```bash
supabase db reset
```

**Option 2: Using the Supabase SQL Editor**
1. Copy the contents of the migration file `supabase/migrations/20240201000000_book_store.sql` and run it in the Supabase SQL Editor.
2. Copy the contents of `supabase/seed.sql` and run it in the SQL Editor to populate sample books and categories.

### Making a User an Admin
By default, all authenticated users receive the `customer` role. The `role` column in the `public.profiles` table governs access.
To make a user an admin, run the following SQL command in your Supabase SQL Editor:
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = 'your-user-uuid';
```
*(Replace `'your-user-uuid'` with the user's ID from the `auth.users` table.)*

## TLS errors: `unable to get local issuer certificate`

If the dev terminal shows **`TypeError: fetch failed`** with cause **`unable to get local issuer certificate`** / **`UNABLE_TO_GET_ISSUER_CERT_LOCALLY`**, Node cannot verify HTTPS to your Supabase URL (layout and middleware call Supabase on the server). Static routes may still return **200** while session refresh / `getUser()` fail.

**Fix (use what matches your machine):**

1. **Corporate proxy or TLS inspection** — Save your organization’s root CA as a `.pem` file and start Next with Node’s extra trust bundle (not a `.env` variable; it must be set in the shell that runs `node`):

   ```bash
   export NODE_EXTRA_CA_CERTS=/absolute/path/to/corporate-root-ca.pem
   npm run dev
   ```

2. **WSL** — Refresh system CAs: `sudo apt update && sudo apt install --reinstall ca-certificates && sudo update-ca-certificates`. If traffic still goes through Windows security software, you may still need **`NODE_EXTRA_CA_CERTS`** with that product’s signing CA.

3. **Node version** — Use **Node 20+** as in [Requirements](#requirements) (`node -v`).

4. **Last resort, local dev only (insecure)** — `NODE_TLS_REJECT_UNAUTHORIZED=0` turns off TLS verification for the whole Node process. Do not use in production or commit it; prefer fixing trust with **`NODE_EXTRA_CA_CERTS`**.

## What is in the repo

| Piece | Role |
| --- | --- |
| `middleware.ts` + `src/lib/supabase/middleware.ts` | Refreshes the auth session on each request |
| `src/lib/supabase/server.ts` | Server Components / route handlers |
| `src/lib/supabase/client.ts` | Client components (forms, OAuth) |
| `src/app/auth/callback/route.ts` | OAuth return URL (`exchangeCodeForSession`) |
| `src/app/login`, `src/app/signup` | Email/password + Google |

## Scripts (optional)

Python helper to create **`profiles`** and **`notes`** tables (with RLS for the `authenticated` role) in your Supabase database. Use the **database connection URI** from Supabase → **Project Settings** → **Database** — not the anon key — and keep it out of git.

```bash
pip install -r scripts/requirements.txt
export DATABASE_URL='postgresql://...?sslmode=require'
python scripts/create_demo_tables.py
```

See the script docstring in [scripts/create_demo_tables.py](scripts/create_demo_tables.py) for details. The Next.js app does not query these tables yet; they are for illustrating Postgres + RLS after auth.
