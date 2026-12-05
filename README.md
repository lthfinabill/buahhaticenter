# Buah Hati Center — Website

Website for **Buah Hati Center**, a pediatric physiotherapy clinic in Jeulingke, Banda Aceh. Public site in Indonesian, English, and Acehnese, with a private admin panel for editing everything without touching code.

## Pages

| Page | Path | Description |
| --- | --- | --- |
| Home | `/` | Hero, about the clinic, featured services, why choose us, parent guide, call to action |
| About | `/about` | Clinic profile, vision and mission, approach, therapist profiles |
| Services | `/services` | Seven pediatric physiotherapy services with goals and who each one is for |
| Parent Guide | `/parent-guide` | Searchable article list with categories, plus article detail pages |
| Contact | `/contact` | WhatsApp, address, opening hours, Google Maps, booking form |
| Admin | `/admin` | Private dashboard, login required |
| 404 | any unknown path | Friendly not-found page |

Language is chosen by URL prefix: `/` Indonesian, `/en` English, `/ace` Acehnese.

## Features

- Responsive layout for mobile, tablet, and desktop
- Frosted glass and soft gradient styling on a warm cream, orange, blue, and yellow palette
- Three languages; any untranslated field falls back to Indonesian
- Booking form saved to the database, then continues to WhatsApp for confirmation
- SEO basics: per-page title and description, canonical and hreflang links, Open Graph tags, JSON-LD, sitemap
- Private admin panel with email login:
  - Overview with incoming bookings and status tracking
  - Page text and images for every section, with live preview and per-language editing
  - Therapists, services, and articles: add, edit, delete, reorder, show or hide, draft or published
  - Article editor with Markdown toolbar, categories, scheduled publish date
  - Media library: upload (auto-resized to WebP), replace, delete, alt text
  - Website settings: WhatsApp number, address, hours, social links, SEO, password change
- Row Level Security: visitors can only read published content and send a booking

## Built with

- HTML, CSS, and vanilla JavaScript (no framework, no build step)
- [Supabase](https://supabase.com) for database, authentication, and image storage
- [Vercel](https://vercel.com) for hosting
- Poppins typeface (Google Fonts)

## Structure

```
buah-hati-center/
├── index.html, about.html, services.html,
│   parent-guide.html, article.html, contact.html, 404.html
├── admin/index.html          # admin panel shell
├── css/
│   ├── site.css              # public site styles
│   └── admin.css             # admin styles
├── js/
│   ├── config.js             # Supabase URL and public key (edit this)
│   ├── db.js                 # lightweight Supabase client
│   ├── core.js               # language, helpers, navbar, footer, SEO
│   ├── public.js             # public page rendering
│   ├── admin.js              # admin panel
│   ├── schema.js             # editable content definitions
│   ├── ui-strings.js         # interface text per language
│   └── icons.js
├── assets/                   # sample illustrations and favicon
├── supabase/
│   ├── setup.sql             # step 1: tables, security, storage
│   └── data-contoh.sql       # step 2: sample content
├── vercel.json               # clean URLs and language rewrites
├── sitemap.xml, robots.txt
├── PANDUAN.md                # step-by-step setup guide (Indonesian)
└── LICENSE.md
```

## Setup

Full beginner-friendly instructions, from creating the Supabase project to going live on Vercel, are in [PANDUAN.md](PANDUAN.md). In short:

1. Create a Supabase project and run `supabase/setup.sql`, then `supabase/data-contoh.sql`.
2. Create the admin user in Supabase Authentication (same email as in `setup.sql`).
3. Put the project URL and public key in `js/config.js`.
4. Push to GitHub and import the repository in Vercel.

## License

Copyright © 2026 Buah Hati Center. **All rights reserved.** This is not an open-source project. See [LICENSE.md](LICENSE.md).

## Contact

- WhatsApp / phone: 0852-6181-6409, 0821-8753-1270
- Address: Gg. Rahmani, No. 9A, Jeulingke, Banda Aceh
