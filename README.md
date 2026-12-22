# Tastemakers site

One-page Next.js site for the Tastemakers live pitch competition. App Router, no database, no API routes. The whole page prerenders as static HTML.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where to edit things

Almost everything you'll want to change is in **`app/site.js`**: the next show, the ticket link, the apply form, sponsors, the run of show, the contact email and the Instagram handle. Change it there, not in the markup.

The one thing to set before going live is `SITE_URL` at the top of that file. It feeds the Open Graph tags, so link previews in iMessage, Slack and Instagram will be wrong until it matches the real domain.

- `app/page.js` is the markup
- `app/globals.css` is all the styling
- `app/Starfield.js` draws the hero stars on a canvas, seeded so it looks the same every load
- `app/layout.js` loads Oswald and Rubik through `next/font`, which self-hosts them at build time

## Deploy

### 1. GitHub

```bash
git init
git add .
git commit -m "Tastemakers site"
gh repo create tastemakers-site --private --source=. --push
```

Without the `gh` CLI, make an empty repo on github.com and follow the "push an existing repository" lines it gives you.

### 2. Vercel

On vercel.com, **Add New > Project**, import the repo, and deploy. Nothing to configure: Vercel detects Next.js, and there are no environment variables. You get a `.vercel.app` URL in about a minute. Every push to `main` redeploys; every pull request gets its own preview URL.

### 3. The domain

In the Vercel project, **Settings > Domains**, add the apex (`yourdomain.com`). Vercel will prompt you to add `www` as well, and will show you a **domain card** with the exact records to create. Use the values on that card rather than any you find in a guide, because the CNAME target is specific to your project.

Then in Squarespace, open the domain's DNS settings and:

- **Delete the records Squarespace added by default.** Any existing apex `A` record, and any apex `AAAA` record, will block verification if left in place.
- **Add an `A` record** on the apex (`@`) with the IP from your Vercel domain card.
- **Add a `CNAME`** on `www` pointing at the target from the same card. It looks like `d1d4fc829fe7bc7c.vercel-dns-017.com`, not a generic value.
- Leave MX records alone if email runs on this domain.

An apex domain can't be a CNAME, which is why it needs an A record while `www` gets a CNAME. Once the records propagate, the Vercel domain card flips to **Valid Configuration** and the SSL certificate is issued automatically. Usually minutes, occasionally a few hours.

### If verification stalls

Vercel asks for a `TXT` record at `_vercel` on the apex. Add it in Squarespace and it clears. Check what's actually resolving with:

```bash
dig a yourdomain.com
dig cname www.yourdomain.com
```

## Note on the stack

For one static page, Next.js is more machinery than the job needs; the same page would deploy to Vercel as a plain HTML file with no build step at all. It's the right call anyway if you're adding pages later (past episodes, a sponsor deck, per-show pages), and it matches what x_invest already runs on.
