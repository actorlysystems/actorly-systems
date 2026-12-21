# Actorly Systems

Official website for **Actorly Systems** (`https://actorlysystems.space/`).
Built with Next.js 14 (App Router static export), TypeScript, Tailwind CSS, React Three Fiber, Framer Motion, GSAP, and Lenis.

## Local Development

```bash
npm install
npm run dev
```

## Build & Verify Static Export

```bash
npm run typecheck
npm run build
```

`next build` outputs the static site to `./out/`, including `CNAME`, `.nojekyll`, `robots.txt`, `sitemap.xml`, `404.html`, and all statically generated routes.

## GitHub Pages Deployment

Deployment is automated via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`.

1. In GitHub **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.
2. Confirm `actorlysystems.space` is configured as the **Custom domain** (backed by `public/CNAME`).
3. Push changes to `main` to trigger the build and deployment workflow.
