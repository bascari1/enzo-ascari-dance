# Enzo Ascari Dance — website

Static site built with [Astro](https://astro.build), deployed on Netlify.

```
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # production build into dist/
```

## Where to edit things

| What | File |
|---|---|
| Phone, email, address, Imperial Society title, social links | `src/data/site.js` |
| Prices and the monthly social (day, time, capacity, ticket price) | `src/data/site.js` |
| Town pages, celebration dances, videos, FAQs | `src/data/content.js` |
| First-dance song guide | `src/data/songs.js` |
| Colors and fonts | `src/styles/global.css` |
| Page layouts | `src/pages/` |

Every business detail lives in one place, so the name, phone and address stay identical everywhere — that consistency matters for Google and AI search.

## Song pages

Song pages are built but hidden from Google (`noindex`, left out of the sitemap) until Enzo checks them.
For each song in `src/data/songs.js`: correct the style if needed, add his own words to `enzoNote`, and set `verified: true`.
Add new songs by copying an entry and giving it a new `slug`.

## Booking form

Uses Netlify Forms (no setup beyond deploying). Submissions appear in Netlify under **Forms → booking**.
Turn on email notifications there: **Site configuration → Notifications → Form submission notifications**.

## Launch checklist

- [ ] Buy `enzoascaridance.com` (and `enzoascari.com`, redirected) and connect it in Netlify
- [ ] Fill every `TODO` in `src/data/site.js` (phone, email, address, Imperial Society title, social ticket price)
- [ ] Enzo reviews the song guide and the About text
- [ ] Set up form email notifications in Netlify
- [ ] Create or update the Google Business Profile with the exact same name, address and phone
- [ ] Submit `https://enzoascaridance.com/sitemap-index.xml` in Google Search Console
- [ ] Add real reviews and testimonials (never invented ones)
- [ ] Replace the hero photo with the video loop once it's cut
