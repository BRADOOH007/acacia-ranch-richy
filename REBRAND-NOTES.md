# Acacia Ranch Richy — rebrand notes

This project is a copy of the Ol Jojori Ranch site (ojojoriranchofficial.com) with
everything renamed to **Acacia Ranch**. Structure, content, photos, booking flow and
phone number (0754677223) are unchanged.

## Placeholders to confirm with the client

1. **Domain** — currently set to the placeholder `https://acaciaranch.co.ke`
   (`astro.config.mjs`, `src/data/site.ts`, `public/robots.txt`, `public/_redirects`,
   `scripts/verify-seo.mjs`). Update these once the client confirms their real domain,
   then rebuild + redeploy.
2. **Logo** — `public/logo.png` / `public/logo.svg` is a temporary placeholder mark
   (flat-top acacia tree). When the client sends the official logo (or a website to
   fetch it from):
   - Replace `public/logo.png` and `public/logo.svg`
   - Regenerate favicons: `node scripts/make-favicon.mjs` (after updating `public/favicon.png` from the new logo)
   - Regenerate social cards: `node scripts/make-og.mjs`
   - Rebuild: `npm run build`
3. **Deployment** — not yet deployed. Create a Cloudflare Pages project (e.g.
   `acaciaranch`) and attach the confirmed domain, then
   `wrangler pages deploy dist --project-name acaciaranch --branch main`.

## Notes

- The `reference/` folder is the original source snapshot and was intentionally
  left unrenamed (archival material, not served by the site).
- This is a fresh local git repo (no remote yet). Suggested GitHub repo name: `acaciaranch`.
