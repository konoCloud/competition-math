// After the build, list every page in dist/ and write sitemap.xml and robots.txt.
// Uses the same SITE and BASE settings as the build.
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const site = (process.env.SITE || 'http://localhost:4321').replace(/\/$/, '');
const base = (process.env.BASE || '/').replace(/\/?$/, '/');
const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name === 'index.html') pages.push(relative('dist', dir).split('\\').join('/'));
  }
};
walk('dist');
const skip = new Set(['progress', 'review', 'print', 'account']); // personal pages, marked noindex
for (let i = pages.length - 1; i >= 0; i--) if (skip.has(pages[i].split('/')[0])) pages.splice(i, 1);
const priority = (path) => (path === '' ? '1.0' : /^topics\/[^/]+$|^mock$|^contests$/.test(path) ? '0.9' : path.startsWith('topics/') ? '0.8' : '0.6');
const urls = pages.sort().map((path) => {
  const loc = `${site}${base}${path ? `${path}/` : ''}`;
  return `  <url><loc>${loc}</loc><priority>${priority(path)}</priority></url>`;
});
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}${base}sitemap.xml\n`);
console.log(`sitemap.xml: ${urls.length} pages`);
