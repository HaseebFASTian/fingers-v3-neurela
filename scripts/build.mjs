import { mkdir, cp, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { sitePages, sitemap } from './pages/index.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dest = path.join(root, 'dist');
await mkdir(dest, { recursive: true });
await cp(path.join(root, 'src'), path.join(dest, 'src'), { recursive: true });
await cp(path.join(root, 'public'), dest, { recursive: true });
const pages = sitePages(await readFile(path.join(root, 'index.html'), 'utf8'));
for (const [route, html] of pages) {
  const directory = path.join(dest, route);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), html);
}
await writeFile(path.join(dest, 'sitemap.xml'), sitemap(pages));
console.log(`Built ${pages.size} static pages and sitemap in dist/`);
