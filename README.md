# SpeedWAM project website

Project page for **SpeedWAM: Motion-Aware Adaptive Speed Control for Robot Manipulation**, built with Astro.

- Website: https://speedwam.github.io/
- Paper: https://arxiv.org/abs/2612.02078
- Repository: https://github.com/unicat2/SpeedWAM

## Development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

The local preview runs at `http://localhost:4321`. Build and check the site with:

```sh
npm run build
```

The generated static site is written to `dist/`.

## Content

- `src/data/project.ts`: authors, resource links, videos, and BibTeX.
- `src/pages/index.astro`: page layout and content.
- `src/styles/global.css`: visual styling.
- `src/data/`: chart data and candidate-motion examples.
- `public/`: paper, figures, videos, and fonts.

The Paper button links to arXiv:2612.02078. The BibTeX entry includes the arXiv identifier and primary category. The GitHub button links to the repository above. When the implementation is released, its label can be changed to Code in `src/data/project.ts`.

## Deployment

The GitHub Pages workflow in `.github/workflows/github-pages.yml` builds and publishes the website when manually run. Pushing a commit does not trigger a deployment. The separate build-check workflow can validate changes without publishing.

The site defaults to `https://speedwam.github.io/`. `SITE_URL` and `BASE_PATH` can override the build location. See `deployment/README.md` for the Pages setup.

## Credits

See `TEMPLATE-CREDITS.md` for template attribution. The Inter font license is included in `public/fonts/`. Research content and media retain their authors' rights.
