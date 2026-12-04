# The Compact Media: public website (Part 1)

Static website: HTML + CSS + vanilla JS. No build step, no dependencies, no accounts needed.

## Structure
```
index.html          page
css/styles.css      styles
js/config.js        SETTINGS: WhatsApp number, API URL, Instagram URL
js/data.js          content (services, sample projects, sample testimonials)
js/api.js           data-access layer (the contract for the future dashboard)
js/main.js          UI logic
assets/             official logo (transparent PNGs + original JPEG)
supabase/setup.sql  shared database + security (same file as the dashboard)
compact-media-single.html  everything in one file (logo embedded)
```

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## Deploy
Upload the folder contents to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, cPanel). Point the domain at it. No build command; publish directory is the project root.

## Configure (js/config.js)
- `WHATSAPP_NUMBER`: digits with country code. Currently set; contact form opens WhatsApp with the inquiry pre-filled.
- `SUPABASE_URL` / `SUPABASE_ANON_KEY`: the **same** Supabase project the owner dashboard uses (see the dashboard README to create it and run `supabase/setup.sql`). While these are empty the site shows clearly-labelled DEMO content and review submission reports "not connected".
- The anon key is public by design; database policies make sure visitors can only read **published** content and submit feedback as **pending**.

## How it connects to the dashboard
`js/api.js` reads published `projects`, `testimonials` and `customer_feedback` straight from Supabase on every page load (and when a visitor returns to the tab), so publishing in the dashboard shows up without any code change or redeploy. Visitors submit reviews through the Share Your Experience form: the image goes to the `feedback-images` bucket, the review is inserted as `pending`, and the optional email goes to a separate admin-only table. Nothing is shown publicly until the owner approves it.

## Content rules
With Supabase connected, no demo content is shown. Empty sections show elegant empty states. Before launch, confirm `SUPABASE_URL` is filled in so DEMO items disappear.

## Still needed from the owner
Real projects/testimonials added via the dashboard; results screenshots (not supplied as files).
