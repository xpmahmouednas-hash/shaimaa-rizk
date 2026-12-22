# Shaimaa Rizk — Personal Website

Responsive Next.js personal website with a rose-and-gold visual identity, Supabase-backed profile and social links, and an authenticated admin page.

## Deploy
- Runtime: Node.js
- Build: `npm install && npm run build`
- Start: `npm start`
- Required environment: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`

The Supabase database and RLS policies were provisioned separately. Create the owner account in Supabase Auth, then add that Auth user ID to `public.admin_users` with role `owner`. Keep public signups disabled. Never commit `.env.local` or a service-role key.

The admin editor currently supports profile text, public image URLs, and social links. The private Storage bucket remains private; direct browser upload is intentionally not enabled until a signed-URL/public-rendition workflow is implemented.
