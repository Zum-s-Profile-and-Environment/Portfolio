# Portfolio

Source of the personal site served at **[zums-stuff.github.io](https://zums-stuff.github.io/)**.

## Stack

Astro 5 (static output, no client-side framework runtime).

```bash
npm install
npm run dev      # local dev server
npm run build    # static build -> dist/
npm run preview  # serve the production build locally
```

## Deployment

Source and hosting live in two different repositories:

| | |
|---|---|
| **Source** | `Zum-s-Profile-and-Environment/Portfolio` (this repo) |
| **Hosting** | `zums-stuff/zums-stuff.github.io`, branch `gh-pages` |

`.github/workflows/deploy.yml` builds the site on every push to `main` and force-pushes
`dist/` to the `gh-pages` branch of the hosting repository, which is what GitHub Pages
publishes at the site root.

Authentication uses a **repository deploy key** (SSH, write access) stored as the
`DEPLOY_KEY` secret — it is scoped to the single hosting repository, so it cannot touch
anything else in the account. The private key lives outside the repo, in
`~/.ssh/zums-stuff-pages-deploy`; the public half is registered under
*Settings → Deploy keys* in `zums-stuff/zums-stuff.github.io`.

Because the site is served from the domain root, `astro.config.mjs` must keep
`base: '/'` and `site: 'https://zums-stuff.github.io'` — a non-root `base` breaks every
asset URL.
