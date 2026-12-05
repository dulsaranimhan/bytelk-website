# ByteLK Labs website

Marketing site for ByteLK Labs, a Sri Lankan digital studio (websites, apps, Facebook ads).
Built with Next.js (App Router) and Motion for animations.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Where things are

- `src/content/en.ts`: every piece of English text, prices and FAQ. Edit copy here.
- `src/content/site.ts`: WhatsApp number, email and Facebook link. **Replace the placeholders before going live.**
- `src/components/`: hero bit-field canvas, 3D logo chip, scramble text, pinned process scroller, tilt cards.
- `public/work/`: screenshots of the sample projects (fictional businesses, labelled as samples on the site).

## Adding the Sinhala version

1. Copy `src/content/en.ts` to `src/content/si.ts` and translate the strings (keep the same shape; `locale: "si"`).
2. Register it in `src/content/index.ts`.
3. Add a `[lang]` route segment (or a `/si` route) that calls `getDictionary("si")`.
   Yaldevi and Noto Sans Sinhala are already loaded, and `html[lang="si"]` switches headings and body to them.

## Deploy

Push to GitHub and import the repo on Vercel (free tier is fine). Point your domain (e.g. bytelk.lk) at it.
