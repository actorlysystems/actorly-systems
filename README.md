# Actorly Systems — Static Website

Multi-page static website for **Actorly Systems** (`https://actorlysystems.space/`).
Built with HTML5, CSS3, Tailwind CSS (precompiled), Vanilla ES6+ JavaScript, Lucide Icons, and GSAP.

## Configuration Before Launch

1. **Brand & Contact Placeholders**: Edit `data/site-config.js` to set your verified business email, optional phone/WhatsApp, LinkedIn/Instagram URLs, and external form endpoint (e.g., Formspree, Basin, Web3Forms, or Getform).
2. **Logo Assets**: Replace the temporary placeholder SVGs in `assets/logos/` (`logo-main.svg`, `logo-light.svg`, `logo-dark.svg`, `favicon.svg`) with your finalized Actorly Systems logo files.
3. **Rebuilding Pages or CSS (if edited)**:
   ```bash
   npm run build
   ```

## GitHub Pages Deployment

1. **Create a Repository**: Create a new GitHub repository (e.g., `actorly-systems`).
2. **Upload Source**: Push all files in `actorly-systems/` (excluding `node_modules/`, which is ignored by `.gitignore`) to the `main` branch.
3. **Enable GitHub Pages**:
   - Go to **Settings → Pages**.
   - Under **Build and deployment**, select **Deploy from a branch** → `main` / `/ (root)`.
4. **Connect Custom Domain (`actorlysystems.space`)**:
   - The `CNAME` file is already included in the repository root.
   - Confirm `actorlysystems.space` appears under **Custom domain** in GitHub Pages settings.
5. **Configure DNS**:
   - Point apex `A` records to GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`).
   - Add a `CNAME` record for `www` pointing to `<your-github-username>.github.io`.
6. **Enable HTTPS**:
   - Once DNS propagates, check **Enforce HTTPS** in GitHub Pages settings.
7. **Verify Deployment**:
   - Test `/`, `/about/`, `/solutions/`, `/services/`, `/ai-solutions/`, `/work/`, `/contact/`, `/privacy-policy/`, `/terms-and-conditions/`, and an invalid route to confirm `404.html`.
   - Submit `https://actorlysystems.space/sitemap.xml` in Google Search Console.

## Portability

Because all internal links and asset paths use relative paths and compiled CSS/JS, the same static files can also be deployed directly to **Cloudflare Pages** or **Netlify** without a build step.
