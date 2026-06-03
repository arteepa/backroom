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

Without Supabase environment variables, the app can still show local seed/fallback data. For full local UI testing without Supabase or magic links, use local demo mode.

## Environment Variables

Create `.env.local` from `.env.example`:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
BACKROOM_ADMIN_EMAIL=
BACKROOM_LOCAL_MODE=0
BACKROOM_TELEGRAM_BOT_TOKEN=
BACKROOM_TELEGRAM_CHAT_ID=
```

Telegram booking request alerts are optional. Set both `BACKROOM_TELEGRAM_BOT_TOKEN` and `BACKROOM_TELEGRAM_CHAT_ID` to send a Telegram message when a renter creates a booking request. If either value is missing, booking requests still work and notifications stay disabled.

## Local Demo Mode

Use this for full local UI testing without Supabase, Inbucket, or magic links:

```bash
BACKROOM_LOCAL_MODE=1 npm run dev
```

Then open `http://localhost:3000/login` and choose a local persona. Local demo mode stores editable data in `.backroom-local/state.json`, which is ignored by git. Delete `.backroom-local/` to reset the demo data.

Local demo mode is for development only. Production still uses Supabase and magic-link access.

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

The app deploys to Vercel at `https://backroom-os.vercel.app`. The database and auth run on Supabase.

For app changes:

```bash
npm run build
```

Then deploy through Vercel and verify `https://backroom-os.vercel.app` specifically. If Vercel reports a generated URL such as `backroom-peach.vercel.app` or `backroomos-*.vercel.app`, treat it as an internal deployment identifier only. The deploy is not complete until the canonical alias points at the newest ready production deployment and the canonical URL has been smoke-tested.

For database changes, add a Supabase migration in `supabase/migrations/` and apply it to Supabase before deploying app code that depends on it.

Required Vercel environment variables:

```bash
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
BACKROOM_ADMIN_EMAIL
```

Optional production notification variables:

```bash
BACKROOM_TELEGRAM_BOT_TOKEN
BACKROOM_TELEGRAM_CHAT_ID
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
