# KTVerse — Netlify-ready starter

Premium black-and-gold mutual fan website for Thanuja Puttaswamy and Kalyan Padala.

## Included
- Responsive homepage with dual-feature hero
- Separate Thanuja and Kalyan profile pages
- Community landing page and updates page
- Signup and login forms wired to Supabase Auth when configured
- Member dashboard starter and admin dashboard placeholder
- Initial Supabase schema with Row Level Security
- Netlify Next.js deployment configuration

## 1. Run locally
Install Node.js 20 or later, then:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## 2. Connect Supabase
1. Create a project at https://supabase.com.
2. In SQL Editor, run `supabase/schema.sql`.
3. In Project Settings → API, copy the Project URL and anon/public key.
4. Put them in `.env.local` as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. In Authentication → URL Configuration, add your local URL and the deployed Netlify URL to allowed redirect URLs.
6. Configure email confirmation and password reset before public launch.

Only the anon/public key belongs in browser environment variables. Never expose a Supabase service-role key in frontend code or commit it to Git.

## 3. Deploy to Netlify
1. Create a GitHub repository and push this project.
2. In Netlify choose **Add new site → Import an existing project** and connect the repository.
3. Netlify should detect the included `netlify.toml`. Build command: `npm run build`.
4. Add environment variables in Site configuration → Environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy. Add the final `https://YOUR-SITE.netlify.app` URL to Supabase Auth's allowed redirect URLs.
6. Trigger a new deploy after changing environment variables.

You can also deploy using the Netlify CLI (`npx netlify-cli`) after linking the site.

## 4. First admin
After creating your account and confirming its email, find its UUID in Supabase Authentication → Users. Run this in SQL Editor:

```sql
insert into public.user_roles(user_id, role)
values ('YOUR-AUTH-USER-UUID', 'admin')
on conflict (user_id) do update set role = 'admin';
```

**Security note:** The included `/dashboard/admin` page is deliberately a starter placeholder, not a secured content-management system yet. Before enabling actual admin writes, implement server-side authentication and role checks (or narrowly scoped SECURITY DEFINER RPCs), then add CRUD forms for biographies, posts, events and media. Never trust client-side role flags.

## 5. Suggested production additions
- Server-side session handling and middleware for protected routes
- Admin CRUD for announcements, timelines, galleries and events
- Moderation queue for fan posts and report/block tools
- Birthday visibility controls and scheduled birthday notifications
- Storage buckets with file-size/type restrictions and upload policies
- Rate limiting, spam prevention, CAPTCHA and account deletion/export flow
- Privacy policy, terms, community guidelines and contact address
- Image credits and written permission for all copyrighted photos

## Content and privacy
This is an unofficial fan website, not affiliated with or endorsed by the people featured, their representatives, broadcasters or production companies. Do not publish private contact details, private schedules, sensitive personal information or unlicensed media. Keep birthdays private by default and collect only data you actually need.

## Notes
- The initial design uses abstract gradients/placeholders rather than unlicensed celebrity photographs. Replace them only with images you own, have licensed, or are explicitly permitted to use.
- The database schema is a safe starting point, not a complete production moderation/admin implementation.
