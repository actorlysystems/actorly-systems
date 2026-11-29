import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}

walk(root);

const titles = new Set();
const descs = new Set();
const issues = [];

for (const file of htmlFiles) {
  const rel = path.relative(root, file);
  const html = fs.readFileSync(file, 'utf8');
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="(.*?)">/)?.[1];

  if (!title || titles.has(title)) issues.push(`Duplicate or missing title: ${rel}`);
  titles.add(title);

  if (!desc || descs.has(desc)) issues.push(`Duplicate or missing meta description: ${rel}`);
  descs.add(desc);

  if (!html.includes('<link rel="canonical"')) issues.push(`Missing canonical link: ${rel}`);
  if (!html.includes('<h1')) issues.push(`Missing <h1>: ${rel}`);
  if (!html.includes('id="main-content"')) issues.push(`Missing #main-content: ${rel}`);

  const matches = [...html.matchAll(/(?:href|src)="([^"]+)"/g)];
  for (const m of matches) {
    const target = m[1];
    if (
      target.startsWith('http') ||
      target.startsWith('mailto:') ||
      target.startsWith('tel:') ||
      target.startsWith('#')
    ) {
      continue;
    }
    if (target.startsWith('/')) {
      issues.push(`Root-relative path "${target}" in ${rel}`);
      continue;
    }
    const resolved = path.resolve(path.dirname(file), target);
    const exists = fs.existsSync(resolved) || fs.existsSync(path.join(resolved, 'index.html'));
    if (!exists) issues.push(`Broken link "${target}" in ${rel}`);
  }
}

console.log(`Checked HTML files: ${htmlFiles.length}`);
console.log(`Issues found: ${issues.length}`);
if (issues.length > 0) {
  console.error(issues.join('\n'));
  process.exit(1);
}
