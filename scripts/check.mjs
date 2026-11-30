import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { products } from '../src/products.js';
import { shopPath, kitchenPath, productPath, sectionRoutes, businessPath, contactPath, faqPath } from '../src/shop-paths.js';
import { sitePages } from './pages/index.mjs';
import { origin } from './pages/layout.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const pages = sitePages(await readFile(path.join(root, 'index.html'), 'utf8'));
for (const route of new Set(Object.values(sectionRoutes))) assert.ok(pages.has(route), `Missing page for a former home section: ${route}`);
for (const product of products) {
  assert.ok(pages.get(businessPath).includes(`href="${productPath(product.id)}"`), `Pack guide is missing ${product.name}`);
}
assert.ok(pages.get(faqPath).includes('src="/src/faq.js"'));
assert.ok(pages.get(contactPath).includes('<form id="enquiry-form" method="dialog">'));
const idsByPage = new Map();
const assets = new Set();

assert.equal(products.length, 10);
assert.equal(products.reduce((sum, p) => sum + p.packs.length, 0), 18);
assert.equal(new Set(products.map(p => p.id)).size, products.length);
for (const p of products) {
  assert.ok(p.brand === 'Neurela' && p.category === 'Cheese');
  assets.add(p.image);
  const detail = pages.get(productPath(p.id));
  assert.ok(detail, `Missing detail page for ${p.name}`);
  assert.equal([...detail.matchAll(/type="radio" name="pack"/g)].length, p.packs.length);
}
assert.equal([...pages.get(shopPath).matchAll(/data-shelf-item /g)].length, products.length);
assert.equal([...pages.get(kitchenPath).matchAll(/class="recipe-directions"/g)].length, 3);

for (const [route, html] of pages) {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, `Duplicate ID on ${route}`);
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, `Expected one h1 on ${route}`);
  assert.ok(html.includes(`<link rel="canonical" href="${origin}${route}">`));
  idsByPage.set(route, new Set(ids));
  for (const match of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const entry of match[1].split(',')) assets.add(entry.trim().split(/\s+/)[0]);
  }
}
for (const [route, html] of pages) {
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll('&amp;', '&'), origin + route);
    if (url.origin !== origin) continue;
    if (pages.has(url.pathname)) {
      assert.ok(!url.hash || idsByPage.get(url.pathname).has(url.hash.slice(1)), `Missing anchor ${url.pathname}${url.hash} on ${route}`);
    } else {
      assert.ok(!url.pathname.endsWith('/'), `Missing route ${url.pathname} on ${route}`);
      assets.add(url.pathname);
    }
  }
}
for (const stylesheet of [...assets].filter(asset => asset.endsWith('.css'))) {
  const css = await readFile(path.join(root, stylesheet), 'utf8');
  for (const match of css.matchAll(/url\(['"]?(\/[^)'" ]+)/g)) assets.add(match[1]);
}
for (const asset of assets) await access(path.join(root, asset.startsWith('/src/') ? '' : 'public', asset));
console.log(`Validated ${pages.size} pages, 10 cheeses, 18 packs, 3 recipes, ${assets.size} local assets and all page links.`);
