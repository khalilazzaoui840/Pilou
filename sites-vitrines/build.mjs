#!/usr/bin/env node
// Génère un site vitrine complet par fiche client.
//   node build.mjs                 → tous les clients de clients/*.json
//   node build.mjs demo-plombier   → un seul client
//   node build.mjs --preview       → polices Google Fonts (aperçu en ligne), sans fichiers de déploiement
import { readFile, writeFile, mkdir, readdir, copyFile, rm, cp, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPage } from './src/render.mjs';
import { renderLegal } from './src/legal.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const preview = args.includes('--preview');
const only = args.filter(a => !a.startsWith('--'));
const exists = p => stat(p).then(() => true, () => false);

const css = await readFile(join(root, 'src/style.css'), 'utf8');
const js = await readFile(join(root, 'src/app.js'), 'utf8');
const FONTS = ['barlow-latin-400-normal.woff2', 'barlow-latin-600-normal.woff2', 'barlow-condensed-latin-700-normal.woff2', 'barlow-condensed-latin-800-normal.woff2'];
const today = new Date();
const ymd = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

const required = ['slug', 'name', 'phone', 'city', 'postalCode', 'colors', 'logo', 'seo', 'hero', 'card', 'promises', 'services', 'steps', 'zone', 'faq', 'hours', 'contact', 'legal'];

for (const file of (await readdir(join(root, 'clients'))).filter(f => f.endsWith('.json')).sort()) {
  const cfg = JSON.parse(await readFile(join(root, 'clients', file), 'utf8'));
  if (only.length && !only.includes(cfg.slug)) continue;
  const missing = required.filter(k => cfg[k] == null);
  if (missing.length) { console.error(`✗ ${file} : champs manquants → ${missing.join(', ')}`); process.exitCode = 1; continue; }

  const out = join(root, 'dist', cfg.slug);
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });
  const opts = { css, js, fonts: preview ? 'google' : 'local', year: today.getFullYear() };
  await writeFile(join(out, 'index.html'), renderPage(cfg, opts));
  await writeFile(join(out, 'mentions-legales.html'), renderLegal(cfg, opts));

  // Photos du client (clients/<slug>/photos/…), si elles existent
  const photos = join(root, 'clients', cfg.slug, 'photos');
  if (await exists(photos)) await cp(photos, join(out, 'photos'), { recursive: true });

  if (!preview) {
    await mkdir(join(out, 'fonts'));
    for (const f of FONTS) await copyFile(join(root, 'fonts', f), join(out, 'fonts', f));
    const indexable = !cfg.demo && cfg.domain;
    await writeFile(join(out, 'robots.txt'), indexable ? `User-agent: *\nAllow: /\nSitemap: ${cfg.domain}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
    if (indexable) {
      await writeFile(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${cfg.domain}/</loc><lastmod>${ymd}</lastmod></url>\n</urlset>\n`);
    }
    // En-têtes HTTP (Cloudflare Pages / Netlify) : sécurité + cache long des polices
    await writeFile(join(out, '_headers'), [
      '/*',
      '  X-Content-Type-Options: nosniff',
      '  Referrer-Policy: strict-origin-when-cross-origin',
      '  X-Frame-Options: SAMEORIGIN',
      '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
      '/fonts/*',
      '  Cache-Control: public, max-age=31536000, immutable',
      '',
    ].join('\n'));
  }
  const size = (await stat(join(out, 'index.html'))).size;
  console.log(`✓ ${cfg.slug} → dist/${cfg.slug}/  (index.html ${(size / 1024).toFixed(0)} Ko${preview ? ', aperçu' : ''})`);
}
