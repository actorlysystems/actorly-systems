import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { DIVISIONS, SERVICES } from '../data/services.js';
import { PROJECTS } from '../data/projects.js';
import { DOMAIN } from './layout.mjs';

import { buildHomePage } from './pages/home.mjs';
import { buildAboutPage } from './pages/about.mjs';
import {
  buildSolutionsOverview,
  buildDivisionPage,
  buildServicesOverview,
  buildServicePage
} from './pages/solutions-services.mjs';
import { buildWorkOverview, buildCaseStudyPage } from './pages/work.mjs';
import { buildAiSolutionsPage } from './pages/ai-solutions.mjs';
import {
  buildContactPage,
  buildPrivacyPage,
  buildTermsPage,
  build404Page
} from './pages/contact-legal.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function writeOut(relPath, content) {
  const fullPath = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
  return relPath;
}

const routesForSitemap = [];
const written = [];

function emit(relFile, canonicalRoute, html) {
  written.push(writeOut(relFile, html));
  if (canonicalRoute) routesForSitemap.push(canonicalRoute);
}

// Core Pages
emit('index.html', '/', buildHomePage());
emit('about/index.html', '/about/', buildAboutPage());
emit('solutions/index.html', '/solutions/', buildSolutionsOverview());
emit('services/index.html', '/services/', buildServicesOverview());
emit('ai-solutions/index.html', '/ai-solutions/', buildAiSolutionsPage());
emit('work/index.html', '/work/', buildWorkOverview());
emit('contact/index.html', '/contact/', buildContactPage());
emit('privacy-policy/index.html', '/privacy-policy/', buildPrivacyPage());
emit('terms-and-conditions/index.html', '/terms-and-conditions/', buildTermsPage());
emit('404.html', null, build404Page());

// 6 Division Pages
for (const division of DIVISIONS) {
  emit(
    `solutions/${division.slug}/index.html`,
    `/solutions/${division.slug}/`,
    buildDivisionPage(division)
  );
}

// 16 Individual Service Pages
for (const service of SERVICES) {
  emit(
    `services/${service.slug}/index.html`,
    `/services/${service.slug}/`,
    buildServicePage(service)
  );
}

// Concept Case Study Pages
for (const project of PROJECTS) {
  emit(
    `work/${project.slug}/index.html`,
    `/work/${project.slug}/`,
    buildCaseStudyPage(project)
  );
}

// Sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routesForSitemap
  .map(
    (route) => `  <url>
    <loc>${DOMAIN}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
  </url>`
  )
  .join('\n')}
</urlset>
`;
writeOut('sitemap.xml', sitemapXml);

// robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${DOMAIN}/sitemap.xml
`;
writeOut('robots.txt', robotsTxt);

console.log(`Generated ${written.length} HTML pages, sitemap.xml (${routesForSitemap.length} URLs), and robots.txt.`);
