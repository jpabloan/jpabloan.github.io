# Juan Pablo Arceo Noriega — CV

A static CV built with Astro, in Spanish (`/`) and English (`/en/`). The Technical memo layout presents verified backend experience, sound design work, skills, formation and languages. GitHub is the only public professional link.

## Development

Requires Node >=22.12.0 and the existing project dependencies.

```sh
npm run dev -- --background
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

Open `http://localhost:4321/`.

## Build

```sh
npm run build
npm run preview
```

The static output is in `dist/`. It is deployed to GitHub Pages at the site root, https://jpabloan.github.io, by `.github/workflows/deploy.yml`, so `astro.config.mjs` sets no `base` path.

## Content and design

- `src/data/cv.ts`: verified Spanish CV content, separate from presentation.
- `src/data/cv.en.ts`: English translation. Keep it in sync with `cv.ts` by hand.
- `src/components/CV.astro`: semantic CV structure, shared by both languages.
- `src/pages/index.astro` and `src/pages/en/index.astro`: pass each language's data to the component.
- `src/styles/global.css`: responsive and print styles.
- `PRODUCT.md`: product scope and privacy constraints.
- `DESIGN.md`: implemented design system.

No client-side JavaScript or external runtime services are required beyond the theme toggle. Do not add personal email addresses, phone numbers, contact placeholders, or unverified claims to public content.

### Experience entries

Experience is split into two lists in each data file, newest first:

- `experience`: development work. Rendered as the "Experiencia" / "Experience" section.
- `otherExperience`: sound design and composition work. Rendered as "Otra experiencia" / "Other Experience". The section and its nav link only appear when the list is not empty.

Each entry accepts these fields, all optional except where noted:

```ts
{
  company: 'medusalab.mx',      // if omitted, the entry renders without a header (no company, role, location or dates)
  role: 'Sound Design',
  location: 'CDMX',
  start: '2018',                // if omitted, no dates are shown
  end: '2019',                  // omit for a single year; can be text such as 'Presente'
  contributions: [              // list of [title, description]; description is optional
    ['Project title', 'What was done.'],
  ],
  technologies: 'PHP · MySQL',  // shown as "Tecnologías utilizadas en <company>"
}
```

### Reflexiones / Afterthoughts

The posts live in `src/content/reflexiones/` and are hidden for now:

- `showReflections: false` in `cv.ts` and `cv.en.ts` hides the nav link. Set it to `true` to show it again.
- Each post has `draft: true` in its front matter, so its page is not built. Set `draft: false` to publish it.

The index pages `/reflexiones/` and `/en/afterthoughts/` are still built but have no posts and no link pointing to them.

## PDFs

The downloadable PDFs in `public/pdf/` are generated from `src/data/cv.ts` and `src/data/cv.en.ts` by `scripts/make_pdf.py`. They are not part of the Astro build: regenerate them by hand after changing the CV content, then commit the updated PDFs.

Requirements: Python 3 and Node >=22 on your `PATH` (the script uses Node to read the TypeScript data files).

One-time setup, from the repository root. The `.venv/` folder is local only and ignored by git:

```sh
python3 -m venv .venv
.venv/bin/pip install -r scripts/requirements.txt
```

Each time the CV content changes:

```sh
.venv/bin/python scripts/make_pdf.py
```

It writes `public/pdf/juan-pablo-arceo-noriega-cv-es.pdf` and `public/pdf/juan-pablo-arceo-noriega-cv-en.pdf`, overwriting the previous versions.
