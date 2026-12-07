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

## Archived versions

Previous versions are kept as frozen snapshots and are never rebuilt:

| Version | URL | Snapshot |
|---|---|---|
| **v1** (Astro) | https://zums-stuff.github.io/archive/ | repo [`zums-stuff/archive`](https://github.com/zums-stuff/archive), branch `gh-pages` |
| **v1** (Astro) | https://zum-s-profile-and-environment.github.io/Portfolio/ | branch `legacy-site` of this repo (keeps the original URL alive) |

The source of v1 is preserved in this repository's history at tag **`v1`**
(`git checkout v1`). To snapshot a new version, build it with a base matching the
archive path and push the output to the archive repository:

```bash
npx astro build --base /archive/ --outDir dist-archive
```

The current live site should link to the archive (a "previous version" link) so the
history stays discoverable.

