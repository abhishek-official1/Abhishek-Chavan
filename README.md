# Biomedical Atlas portfolio

A portfolio of Abhishek Chavan's work in biomedical engineering and computational biology. The site includes research case studies, project summaries, and interactive 3D figures.

[Visit the portfolio](https://abhishek-official1.github.io/Portfolio/).

## Local development

Use Node.js 24 or later.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000/`. Run `npm test` for the unit tests or `npm run build` to generate the static site in `out/`.

## Source and publishing

- `src/app/` contains the page layouts and routes.
- `src/content/` holds the profile, experience, and project data.
- `content/research/` contains the written research case studies.
- `public/` holds the published figure assets and still previews.

GitHub Pages serves the static export from `gh-pages`. The `main` branch holds the editable source. To build for the published project URL, set `PAGES_BASE_PATH=/Portfolio` and `NEXT_PUBLIC_SITE_URL=https://abhishek-official1.github.io/Portfolio` in the build environment.
