# Psychosomatics of the Body

An interactive, symbolic map of the human body. Click a pulsing marker on the
figure to read the psychosomatic / symbolic interpretation of that body part.

🔗 **Live:** https://leasstatt.github.io/body-psychosomatics/

## Features

- **Real anatomical figures** — male & female, in **front / side / back** views,
  plus zoomed **face** views (front & profile) for the many facial parts.
- **Pulsing markers** over every locatable part; **hover** shows a short tooltip,
  **click** opens the full meaning in the side panel.
- **Gender-aware** — sex-specific parts are shown only for the matching figure;
  universal parts always show.
- **6 languages** — Bulgarian, English, German, French, Italian, Russian.
- **Search** across all parts, and **deep links** (`?lang=xx#region=ID&part=ID`).

## Tech

[Vite](https://vitejs.dev/) + TypeScript, no runtime framework. The structural
model (regions, parts, marker coordinates) is language-neutral; all human-readable
text lives in per-language locale files.

```
src/
  data/model.ts        regions, parts, gender metadata
  ui/figure.ts         figure image + marker layer (per view)
  ui/app.ts            rendering, panel, search, language/view/gender switching
  i18n/locales/*.ts    content for the 6 languages
images/                anatomical figures (male/female × front/back/side/face)
```

## Develop

Requires Node 18+ (the repo pins Node 22 via `.nvmrc`).

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build to dist/
npm run preview    # preview the production build
```

## Deploy

Pushing to `main` triggers the GitHub Actions workflow
([.github/workflows/deploy.yml](.github/workflows/deploy.yml)), which builds the
site and publishes it to GitHub Pages.

## Disclaimer

This is a psychosomatic / symbolic interpretation, **not** a medical diagnosis.
