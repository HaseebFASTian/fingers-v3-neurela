import { products } from '../../src/products.js';
import { productPath, shopPath, kitchenPath, storyPath, businessPath, faqPath, savedPath, contactPath } from '../../src/shop-paths.js';
import { origin } from './layout.mjs';
import { kitchen } from './kitchen.mjs';
import { shop, detail } from './shop.mjs';
import { business } from './business.mjs';
import { contact } from './contact.mjs';
import { questions } from './questions.mjs';
import { saved } from './saved.mjs';
import { story } from './story.mjs';

export function sitePages(home) {
  const pages = new Map([['/', home], [shopPath, shop(home)]]);
  for (const product of products) pages.set(productPath(product.id), detail(home, product));
  pages.set(kitchenPath, kitchen(home));
  pages.set(storyPath, story(home));
  pages.set(businessPath, business(home));
  pages.set(faqPath, questions(home));
  pages.set(savedPath, saved(home));
  pages.set(contactPath, contact(home));
  return pages;
}

export function sitemap(pages) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...pages.keys()].map(route => `\n  <url><loc>${origin}${route}</loc></url>`).join('')}\n</urlset>\n`;
}
