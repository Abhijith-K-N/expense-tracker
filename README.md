# ExpenseIQ Setup

1. Clone the repo and install dependencies:

   ```bash
   npm install
   ```

2. Copy environment variables:

   ```bash
   cp .env.local.example .env.local
   ```

   Fill in your Supabase project URL and anon key from [supabase.com](https://supabase.com) → Project Settings → API.

3. Run the SQL schema in Supabase:

   Go to Supabase Dashboard → SQL Editor → paste contents of `supabase-schema.sql` → Run.

4. Enable Email Auth in Supabase:

   Authentication → Providers → Email → Enable.

5. Start the dev server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) — you will be redirected to `/login`.
