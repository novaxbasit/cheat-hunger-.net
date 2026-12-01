#!/usr/bin/env node
/** Additional *converted-site* release gate, run after npm run build and validate. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SITE_DOMAIN } from '../src/config/site-url.mjs';

const errors = [];
const failed = (msg) => errors.push(msg);
const dist = join(process.cwd(), 'dist');
const sitemapPath = join(dist, 'sitemap.xml');
if (!existsSync(sitemapPath)) {
  console.error('Commercial content release check: run npm run build first (dist/sitemap.xml missing).');
  process.exit(2);
}
const xml = readFileSync(sitemapPath, 'utf8');
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replaceAll('&amp;', '&'));
const prefixes = { en: '', es: '/es', de: '/de', fr: '/fr' };
const pattern = /^\/(?:es\/|de\/|fr\/)?blog\/([^/]+)\/$/;
const posts = Object.fromEntries(Object.keys(prefixes).map((k) => [k, new Set()]));
for (const loc of locs) {
  let pathname;
  try { pathname = new URL(loc).pathname; } catch { failed(`Invalid sitemap URL: ${loc}`); continue; }
  const m = pathname.match(pattern);
  if (!m) continue;
  const locale = pathname.startsWith('/es/') ? 'es' : pathname.startsWith('/de/') ? 'de' : pathname.startsWith('/fr/') ? 'fr' : 'en';
  posts[locale].add(m[1]);
}
if (posts.en.size < 10) failed(`Expected at least 10 indexable English blog article URLs; found ${posts.en.size}.`);
for (const loc of ['es', 'de', 'fr']) for (const slug of posts.en) {
  if (!posts[loc].has(slug)) failed(`Missing indexable ${loc} counterpart for /blog/${slug}/.`);
}
for (const [locale, slugs] of Object.entries(posts)) {
  for (const slug of slugs) {
    const file = join(dist, ...(locale === 'en' ? [] : [locale]), 'blog', slug, 'index.html');
    if (!existsSync(file)) { failed(`Missing built article HTML: ${file}`); continue; }
    const html = readFileSync(file, 'utf8');
    if (!/<h1\b/i.test(html) || !/<article\b/i.test(html)) failed(`Missing article/H1 content in ${locale}/blog/${slug}/.`);
    if (/<meta[^>]+(?:name=["']robots["'][^>]+content=["'][^"']*noindex|content=["'][^"']*noindex[^>]+name=["']robots["'])/i.test(html)) failed(`Noindex blog article in sitemap: ${locale}/blog/${slug}/.`);
    // This is intentionally a minimum nonempty-content safeguard, NOT a helpfulness score.
    const articleMarkup = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1] ?? '';
    const bodyText = articleMarkup.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]*>/g, ' ').replace(/&(?:nbsp|amp|quot|lt|gt);/gi, ' ').replace(/\s+/g, ' ').trim();
    if (bodyText.length < 1200) failed(`Very short rendered article (${bodyText.length} characters): ${locale}/blog/${slug}/.`);
  }
}
const readme = join(process.cwd(), 'README.md');
if (!existsSync(readme)) failed('Missing root README.md.');
else {
  const txt = readFileSync(readme, 'utf8');
  if (/reusable astro\s*\+\s*codex|website template\s*[—-]|efficient edition|this is a scaffold|use this template for a new site|supply the six external prompt/i.test(txt)) failed('README still describes a reusable template instead of the finished site.');
  if (!txt.toLowerCase().includes(SITE_DOMAIN.toLowerCase())) failed(`README does not mention the configured domain ${SITE_DOMAIN}.`);
}
console.log(`English blog articles: ${posts.en.size}; ES: ${posts.es.size}; DE: ${posts.de.size}; FR: ${posts.fr.size}`);
if (errors.length) {
  for (const e of errors) console.error('FAIL:', e);
  console.error(`Commercial release check BLOCKED (${errors.length} issues). This does not measure SEO rankings or copy quality.`);
  process.exit(1);
}
console.log('Commercial release check PASS: rendered article count, locale coverage, basic page content, and site-specific README.');
console.log('Human review still required: distinct search intent, product evidence, legal transparency, and actual search performance.');
