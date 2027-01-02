# Buah Hati Center

Website for **Buah Hati Center**, a pediatric physiotherapy clinic in Jeulingke, Banda Aceh. Public site in Indonesian, English, and Acehnese, with a private admin panel.

**Live site:** <https://buah-hati-center.vercel.app>

> **License:** proprietary, all rights reserved. See [LICENSE.md](LICENSE.md).

## Features

**Public site**
- Responsive layout; scroll effects run on both mobile and desktop and respect "reduce motion"
- Highlighter underline on section headings and a soft slide-up on body text
- Booking form that composes a WhatsApp message. Bookings are **not** stored in the database
- Self-hosted Poppins font and GSAP

**Admin panel**
- Email and password login; several admins are supported
- Page text and images, therapists, services, and articles
- Required author name on every article, draft/published status, publish date
- Media library
- SEO menu: title and description per main page, share image, hide-from-search switch
- SEO per article: title, description, noindex

**SEO**
- `sitemap.xml` generated automatically from published articles
- Article title, description, share image, and structured data added on the server, so link previews work
- `robots.txt`, canonical and Open Graph tags

## Built with

HTML, CSS, and vanilla JavaScript (no build step), [Supabase](https://supabase.com) for database, login, and images, and [Vercel](https://vercel.com) for hosting and two serverless functions.

## Getting started

1. In the Supabase SQL Editor, run `supabase/setup.sql`, then `data-contoh.sql`, then `terjemahan.sql`. All are safe to run again.
2. In **Authentication → Users**, create each admin account with **Auto Confirm User** checked. Then turn off new user sign-ups.
3. Put the project URL and **publishable** key in `buah-hati-center/js/config.js`. Never use the secret or `service_role` key.
4. Import the repository in Vercel.

**Add another admin:** create the user in Supabase, then run:

```sql
insert into admins (email) values ('name@example.com') on conflict do nothing;
```

## Project structure

```
├── buah-hati-center/          # the website
│   ├── *.html                 # public pages
│   ├── admin/                 # admin panel
│   ├── api/                   # article meta and sitemap functions
│   ├── css/                   # site.css, admin.css
│   ├── js/
│   │   ├── config.js          # Supabase URL and publishable key
│   │   ├── db.js              # picks Supabase or the built-in content
│   │   ├── db.supabase.js     # Supabase client
│   │   ├── data.js            # fallback content if Supabase is unavailable
│   │   ├── core.js, public.js # shared helpers and page rendering
│   │   ├── fx.js              # scroll and text effects
│   │   └── admin.js
│   └── assets/                # images, fonts, vendor scripts
├── api/                       # re-exports the functions for a root-level deploy
└── supabase/
    ├── setup.sql              # tables, security rules, storage
    ├── data-contoh.sql        # starting content
    └── terjemahan.sql         # draft Acehnese article translations
```

## Pages

| Page | Path | What's on it |
| --- | --- | --- |
| Home | `/` | Hero, service picker, sideways-scrolling services, stacked "how we help" cards, why choose us, parent articles, call to action |
| About | `/about` | Clinic profile, vision and mission, approach, therapist profiles |
| Services | `/services` | Pediatric physiotherapy services, each with goals and who it is for |
| Panduan Orangtua | `/parent-guide` | Article list with categories and search |
| Article | `/parent-guide/<slug>` | Article with author name and date |
| Contact | `/contact` | WhatsApp, address, opening hours, map, booking form |
| Admin | `/admin` | Dashboard, login required |
| 404 | unknown paths | Not-found page |

Language is chosen by URL prefix: `/` Indonesian, `/en` English, `/ace` Acehnese. Untranslated fields fall back to Indonesian.

## Good to know

- Visitors' browsers keep database results for 60 seconds, so admin edits can take about a minute to appear.
- The Acehnese article text is a draft and needs review by a native speaker.
- If the domain changes, update it in `robots.txt`, the `<head>` of the HTML pages, `api/_lib.js`, and the site address in the admin SEO menu.

## License

Copyright © 2026 Luthfi Nabil Ramadhan. **All rights reserved.**
This is not an open-source project. See [LICENSE.md](LICENSE.md).

## Contact

- Email: luthfinabilramadhan@gmail.com
- Behance: [lthfinabill](https://www.behance.net/lthfinabill)
- LinkedIn: [luthfinabilramadhan](https://www.linkedin.com/in/luthfinabilramadhan/)
- Instagram: [@lthfinabill](https://www.instagram.com/lthfinabill/)
