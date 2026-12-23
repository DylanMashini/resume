# dylanmashini.com

Personal portfolio. One static page built with [Astro](https://astro.build): no client-side JavaScript, no backend, no analytics.

## Edit

- All content (profile, experience, projects, links) is in `src/data/site.ts`.
- Markup is in `src/pages/index.astro`, styles in `src/styles/site.css`.
- Put the resume at `public/resume.pdf`. The "Download resume" buttons link to `/resume.pdf`, which returns 404 until that file exists.
- `public/og.png` is the Open Graph image (1200×630).

## Run

Needs Node 22.23.4 or newer (`.nvmrc` pins 24) and pnpm.

```sh
pnpm install
pnpm dev        # local dev server
pnpm build      # static output in dist/
pnpm preview    # serve dist/ locally
```

## Deploy

### GitHub Pages (set up)

`.github/workflows/deploy.yml` builds the site and deploys it on every push to `main`. There is no `gh-pages` branch: the workflow uploads `dist/` straight to Pages.

One-time setup:

1. Create a GitHub repo and push this project to `main`. On a free GitHub plan the repo must be public for Pages to work.
2. In the repo: Settings → Pages → Build and deployment → Source → **GitHub Actions**.
3. Push (or run the workflow from the Actions tab) and wait for it to go green.
4. Settings → Pages → Custom domain → enter `dylanmashini.com` and save.
5. In Cloudflare → DNS → Records for `dylanmashini.com`, add these, all set to "DNS only" (grey cloud):

   | Type | Name | Content |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `dylanmashini.github.io` |

6. Back in Settings → Pages, wait for the DNS check to pass and the certificate to be issued (minutes to an hour), then tick **Enforce HTTPS**. GitHub redirects `www` to the apex on its own.

### Other hosts

The build is plain static files in `dist/`, so Cloudflare Pages or Vercel also work.

#### Cloudflare Pages

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git, and pick this repo.
2. Build settings: framework preset Astro, build command `pnpm build`, output directory `dist`.
3. Deploy, and check the `*.pages.dev` URL.
4. In the Pages project → Custom domains → Set up a custom domain → `dylanmashini.com`. Because the zone is in the same account, Cloudflare adds the DNS record itself. Repeat for `www.dylanmashini.com`.
5. To send `www` to the apex: in the zone, Rules → Redirect Rules → create a rule from the "Redirect from WWW to root" template.

#### Vercel

1. vercel.com → Add New → Project → import this repo. Vercel detects Astro; leave the defaults (build `pnpm build`, output `dist`).
2. Project → Settings → Domains → add `dylanmashini.com` and `www.dylanmashini.com`. Vercel shows the exact DNS records it wants.
3. In Cloudflare → DNS → Records for `dylanmashini.com`, add those records (an `A` record for `@` and a `CNAME` for `www`). Set both to "DNS only" (grey cloud) so Vercel can issue the certificate.
4. Wait for Vercel to mark both domains as valid, then set one to redirect to the other in the same Domains screen.

The apex currently has no DNS record, so nothing needs to be removed first. The existing `neural-rs` subdomain record is separate and stays as it is.
