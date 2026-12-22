# Shaimaa Rizk — Personal Website

A responsive personal website with a rose-pink and gold identity, public profile, social links, and a private Supabase-powered admin studio.

## Deployment

GitHub Actions automatically publishes the website from the `main` branch to GitHub Pages.

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Open the **Actions** tab and inspect the latest **Deploy Shaimaa Rizk to GitHub Pages** run.
4. Expected public address: https://xpmahmouednas-hash.github.io/shaimaa-rizk/

## Admin setup

The existing Supabase project contains the database and admin-only Row Level Security policies. The public profile/cover image bucket `site-public` and its admin-only write policies have now been provisioned.

1. Open Supabase Dashboard → Authentication → Users.
2. Create the owner's user. Keep public sign-ups disabled.
3. In Supabase SQL Editor, replace the email and run:

```sql
insert into public.admin_users (user_id, role)
select id, 'owner'
from auth.users
where email = 'OWNER_EMAIL_HERE'
on conflict (user_id) do update set role = 'owner';
```

4. Open https://xpmahmouednas-hash.github.io/shaimaa-rizk/admin/ and sign in.

## Features

- Responsive Arabic-first public profile with English language switching.
- Rose-pink and gold visual identity, dark/light themes, and reduced-motion support.
- Supabase Auth admin sign-in with one-time first-owner claim.
- Edit profile, upload and crop avatar (1:1) and cover (16:9), with save progress feedback.
- Add, edit, hide, delete, and reorder social profile links.
- Manage a public photo gallery and a separate memories section from the admin dashboard, with image uploads, captions, visibility controls, and an animated image lightbox.
- Publish/unpublish the public profile from the admin dashboard.
- Custom 404 page, sitemap.xml, and robots.txt.
- Row Level Security protects admin writes and public reads respect profile/social visibility.

## Privacy

Profile and cover images uploaded to `site-public` are public because they appear on the public website. Do not upload sensitive or private photos there. The public profile can be unpublished from the admin dashboard; when unpublished, the public profile and social links are no longer returned by the public database policies. The `site-public` bucket stores images intended for public display, including profile, cover, gallery, and memories images. The existing `site-media` bucket remains private. Never publish a Supabase service-role key or administrator password in this repository. No browser-based website can reliably prevent screenshots, screen recording, or photography of a screen; avoid publishing content that must remain confidential.

## Stack

Static HTML/CSS/JavaScript, Supabase JS v2, Supabase Auth/Postgres/Storage, GitHub Pages, and GitHub Actions.
