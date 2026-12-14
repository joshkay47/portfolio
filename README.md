# Josh Kalenga — portfolio

A static site built with [Astro](https://astro.build). Pages: the homepage (hero, selected work, an **Explore** section with map, timeline, themes, methods and publications over every piece, and contact details), `/writing/` (every piece by year), `/apps/` (every app) and a page per app at `/projects/<folder name>/`.

## Updating the content

All content comes from the Numbers sheet at `~/Documents/portfolio-data.numbers`.

1. Edit the sheet in Numbers and save it.
2. Run `npm run sync`. This writes `src/data/portfolio.json` and downloads any new article thumbnails to `public/images/pieces/`. It also lists problems, such as a place with no coordinates.
3. Run `npm run dev` and open http://localhost:4321 to check.

Settings that don't belong in the sheet live in `src/data/`:

- `site.json`: order of the selected work, the Kabwe Ka Mukuba project card, and image overrides (a different photo, no photo, or how it's cropped).
- `places.json`: coordinates for every place, plus which side its map label sits on.

## Projects

Each project is a folder in `src/content/projects/`, e.g. `src/content/projects/tlsg/`. It holds:

- `index.md`: the fields at the top (between the `---` lines) and your main text underneath, in Markdown. The comments in the file list every field.
- the project's images (cover, screenshots), referred to from `index.md` as `./name.png`.
- optionally `notes.md` (e.g. Engineering notes), shown in the column beside the cover.

Apps also need a row on the sheet's Pieces tab (outlet **Apps**, title exactly as in `index.md`) to appear in Explore; clicking them there opens their project page.

A project gets its own page at `/projects/<folder name>/`. To give it a card in Selected work, add `{"app": "<folder name>"}` to `featured` in `src/data/site.json`. A project marked `draft: true` shows only in `npm run dev`. Set it to `false` to publish it.

To add another project, copy one of the folders, rename it and clear its fields. Videos can be a Vimeo or YouTube link, or a small file in `public/videos/`.

Placeholders for copy you haven't written yet show only in `npm run dev`, never on the live site.

## First-time setup

```bash
npm install
npm run setup:sync   # Python environment for reading the Numbers file
```

## Build

`npm run build` writes the finished site to `dist/`, which any static host can serve.
