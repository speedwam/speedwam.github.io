# GitHub Pages

The workflow at `.github/workflows/github-pages.yml` publishes this website through GitHub Actions. It runs only through **Run workflow**, not automatically on push.

The destination is `speedwam/speedwam.github.io`, serving `https://speedwam.github.io/`. The build uses this public origin and the root base path `/`.

For a public launch:

1. Use the existing `speedwam/speedwam.github.io` repository.
2. Confirm the intended repository visibility and that the Code link is available to visitors.
3. In repository Settings → Pages, choose GitHub Actions as the source.
4. Manually run **Publish website**, inspect its result, and check the published page, Paper PDF, videos, and links while signed out.
5. When an arXiv identifier is assigned, add its URL and citation fields in `src/data/project.ts`, then build and publish again.

Only the repository source and `public/` assets are needed. Local audit records, credentials, preview identities, and development caches are excluded.

References: [Astro's GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) and [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages).
