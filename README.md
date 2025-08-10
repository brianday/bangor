# Bangor (LocalTown) — Next.js + Supabase Starter

Minimal, ultra-local community app: posts with media, comments, reactions, events with RSVPs, magic-link auth, RLS, uploads, and a tiny admin flow.

## Quick start

### 1) Supabase
- Create project; copy **Project URL** and **anon** key.
- SQL Editor → run `schema.sql` (core tables + RLS). Optionally run `invites_moderation.sql`.
- Storage → bucket `media` (Private).

### 2) Env
Create `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon
NEXT_PUBLIC_SITE_NAME=Bangor
# Optional for later admin jobs:
SUPABASE_SERVICE_ROLE_KEY=service-role
```

### 3) Dev
```
pnpm i
pnpm dev
```
Open `http://localhost:3000/login` → magic link sign-in.

### 4) Deploy
- Push to GitHub → Import on Vercel.
- Add env vars in Vercel.
- Supabase Auth → add your Vercel URL to **Site URL**.

### 5) Admin
- Get your user id in Supabase → Auth → Users.
- Promote:
```
update profiles set role='admin' where id='YOUR-UUID';
```
or
```
insert into profiles (id, full_name, role) values ('YOUR-UUID','Admin','admin')
on conflict (id) do update set role='admin';
```

### Next steps
- Invite-only gate → see `invites_moderation.sql` and wire up `/invite` flow.
- Moderation queue + "Report" actions → see the same SQL and add UI based on the canvas snippets.
- Signed URLs for media (stricter privacy), rate limiting, word filters.