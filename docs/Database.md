# Database: ELIWAIT Technologies website

The site stores one thing: consultation requests (leads). Supabase Postgres, one table.

## Table: `leads`

| Column | Type | Rules | Notes |
|---|---|---|---|
| `id` | `uuid` | primary key, default `gen_random_uuid()` | |
| `created_at` | `timestamptz` | not null, default `now()` | |
| `name` | `text` | not null, 2–80 chars | |
| `business_name` | `text` | not null, 2–120 chars | |
| `phone` | `text` | not null, 10–15 digits with country code, no `+` | Ready for `https://wa.me/<phone>` |
| `email` | `text` | nullable, valid email | |
| `industry` | `text` | not null, one of the values below | |
| `service` | `text` | not null, one of the values below | |
| `message` | `text` | nullable, max 1000 chars | |
| `source_page` | `text` | nullable | Page the form was sent from |
| `utm_source` | `text` | nullable | Campaign tracking |
| `status` | `text` | not null, default `'new'` | `new`, `contacted`, `qualified`, `won`, `lost` |
| `consent` | `boolean` | not null | Agreed to be contacted |

Allowed values:

- `industry`: `salon`, `dental`, `restaurant`, `gym`, `retail`, `other`
- `service`: `website`, `mobile-apps`, `custom-software`, `marketing-seo`, `automation`, `customer-experience`, `not-sure`. A table created before 2026-12-15 needs `supabase/migrations/20261215_six_services.sql` once: it moves `web-mobile` leads to `website` and replaces the check.

## SQL

```sql
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 80),
  business_name text not null check (char_length(business_name) between 2 and 120),
  phone text not null check (phone ~ '^[0-9]{10,15}$'),
  email text,
  industry text not null check (industry in ('salon','dental','restaurant','gym','retail','other')),
  service text not null check (service in ('website','mobile-apps','custom-software','marketing-seo','automation','customer-experience','not-sure')),
  message text check (char_length(message) <= 1000),
  source_page text,
  utm_source text,
  status text not null default 'new' check (status in ('new','contacted','qualified','won','lost')),
  consent boolean not null
);

create index leads_created_at_idx on public.leads (created_at desc);

-- No public access: only the server (service role key) can read or write.
alter table public.leads enable row level security;
```

Row level security is on with **no policies**, so the public `anon` key can do nothing. The API route uses the service role key on the server only.

## Data handling

- Leads are kept for 24 months after the form is sent, then deleted by this scheduled job (enable the `pg_cron` extension first):

  ```sql
  select cron.schedule('delete-old-leads', '0 3 * * *',
    $$delete from public.leads where created_at < now() - interval '24 months'$$);
  ```

- A visitor can ask for their data to be deleted through the email on the Privacy Policy page.
- Never log phone numbers or emails in server logs.
- Team members view leads in the Supabase dashboard (table editor), or export to CSV.

## Backups

Supabase free tier has no point-in-time recovery. Export the `leads` table to CSV once a month until there is a paid plan.
