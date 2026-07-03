# Psychosomatics of the Body

<!-- badges:start -->
| [![node](https://img.shields.io/badge/node-%3E%3D18-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org) | [![CI](https://img.shields.io/github/actions/workflow/status/IvanBBaev/body-psychosomatics/deploy.yml?branch=main&style=flat-square&logo=githubactions&logoColor=white&label=CI)](https://github.com/IvanBBaev/body-psychosomatics/actions/workflows/deploy.yml) | [![last commit](https://img.shields.io/github/last-commit/IvanBBaev/body-psychosomatics?style=flat-square&logo=git&logoColor=white&label=last%20commit)](https://github.com/IvanBBaev/body-psychosomatics/commits/main) | [![built with TypeScript](https://img.shields.io/badge/built%20with-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org) |
| :--: | :--: | :--: | :--: |
<!-- badges:end -->


An interactive, symbolic map of the human body. Click a pulsing marker on the
figure to read the psychosomatic / symbolic interpretation of that body part.

🔗 **Live:** https://ivanbbaev.github.io/body-psychosomatics/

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

## Support

This app is built and maintained in my own time. If it's useful to you, please
consider supporting its continued development — every tip is genuinely appreciated.

- **[GitHub Sponsors](https://github.com/sponsors/IvanBBaev)** — one-off or
  recurring, with no platform fee taken out (the preferred option).
- **[Ko-fi](https://ko-fi.com/ivanbbaev)** — quick one-off support; it also
  accepts **PayPal**, so it's the fallback for anyone without a GitHub account.
- **[Donate (Donatree)](https://donatr.ee/ivanbbaev/)** — a no-account donation
  page (card, PayPal and more) for a one-off tip.

[![Sponsor on GitHub](https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?style=flat-square&logo=githubsponsors&logoColor=white)](https://github.com/sponsors/IvanBBaev)
[![Support on Ko-fi](https://img.shields.io/badge/Ko--fi-Support-ff5e5b?style=flat-square&logo=kofi&logoColor=white)](https://ko-fi.com/ivanbbaev)
[![Donate via Donatree](https://img.shields.io/badge/Donate-Donatree-22c55e?style=flat-square&logo=liberapay&logoColor=white)](https://donatr.ee/ivanbbaev/)
