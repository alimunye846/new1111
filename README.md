# yourchannel complete strong starter

This package combines the strongest parts of the earlier phases into one project:

- public home and watch flow
- auth UI pages
- account and age verification pages
- creator application UI
- creator studio upload UI
- admin review UI
- dashboard and legal pages
- Supabase-ready package setup
- playback API placeholder route
- creator application API skeleton
- videos API skeleton
- age verification session API placeholder
- Supabase schema and storage buckets

## Run locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: leave blank

## Supabase setup
1. Copy `.env.example` to `.env.local`
2. Add your keys
3. Run:
   - `supabase/schema.sql`
   - `supabase/storage.sql`
4. Create your first admin:
```sql
update public.profiles
set role = 'admin'
where email = 'YOUR_EMAIL_HERE';
```

## Honest note
This is the strongest single merged starter I can package here in one clean zip. It is structured for a real Vercel + Supabase deployment, but you still need to connect your own Supabase project, auth, storage, and third-party age verification provider account to make every feature fully live.
