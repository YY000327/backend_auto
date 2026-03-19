## Backend Auto Site Platform

This project is the first framework pass for your combined SEO website and operations backend.

It includes:

- public landing page and blog routes
- admin dashboard routes for blog, customers, needs, automations, and settings
- Supabase environment placeholders
- sitemap and robots routes
- mock data for the first UI iteration

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

## Suggested next steps

1. Replace mock data with Supabase queries.
2. Add auth protection for `/admin`.
3. Create `job_runs`, `customers`, and `customer_needs` tables in Supabase.
4. Connect automation triggers from GitHub Actions or Vercel Cron.
