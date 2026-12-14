# Developer Portfolio

A single-page portfolio built with Next.js and Tailwind CSS, deployed to GitHub Pages.

## Run it locally

```bash
npm install
npm run dev   # http://localhost:3000
```

## Editing content

Everything on the page comes from `src/data/site.ts`:

- **Experience**: add or remove an object in the `experience` array. Each one becomes a card on the timeline, in the order listed (newest first). Leave `period` empty to hide the date. `logo` is an optional file in `public/logos`.
- **Education**: edit the `education` array.
- **Research**: edit the `research` array. It works like `experience`; use `links` for papers.
- **Projects**: add or remove an object in `projects`. Each one becomes a card in the grid. Add `href` to make the card a link, `highlight` for an award badge, and `emoji` for an icon by the title.
- **Skills**: edit the `skills` list. Each group has a heading and its items.
- Empty a list and that section (and its nav link) disappears.

The accent colour is `--color-accent` in `src/app/globals.css`.

## Deploying

Pushing to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).
