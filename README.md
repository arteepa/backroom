# backroom

backroom is a lightweight operating system for small physical spaces. The first use case is managing rentals for a tiny office / podcast studio.

## Stack

- Next.js + TypeScript
- Tailwind CSS
- Supabase Postgres + Supabase Auth
- Vercel deployment

## Local Development

Install dependencies:

```bash
npm install
```

Run the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

Without Supabase environment variables, the app can still show local seed/fallback data. Auth, admin, booking, and write flows need Supabase configured.

## Environment Variables

Create `.env.local` from `.env.example`:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
BACKROOM_ADMIN_EMAIL=
```

## Fast Local Iteration

To run locally against the configured Vercel/Supabase environment:

```bash
npx vercel env pull .env.local
npm run dev
```

Be careful: when using hosted Supabase values, local admin/user/booking changes affect real data.

## Fully Local Supabase

Start Supabase locally:

```bash
npx supabase start
npx supabase status
```

Copy the local Supabase URL, anon key, and service role key into `.env.local`, then set `BACKROOM_ADMIN_EMAIL`.

Bootstrap the first admin:

```bash
npm run bootstrap:admin
```

Local magic-link emails are available in Supabase Inbucket, usually at `http://127.0.0.1:54324`.

## Deploy

The app deploys to Vercel. The database and auth run on Supabase.

For app changes:

```bash
npm run build
```

Then deploy through Vercel.

For database changes, add a Supabase migration in `supabase/migrations/` and apply it to Supabase before deploying app code that depends on it.

Required Vercel environment variables:

```bash
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
BACKROOM_ADMIN_EMAIL
```

Supabase auth redirect URLs must include the production callback URL and any local callback URLs used for development.

## Useful Scripts

```bash
npm run dev
npm run build
npm run start
npm run typecheck
npm run bootstrap:admin
```
