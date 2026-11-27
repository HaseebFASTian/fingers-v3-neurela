import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sitePages, sitemap } from './pages/index.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const isDist = process.argv.includes('--dist');
const base = isDist ? path.join(root, 'dist') : root;
const port = Number(process.env.PORT || 5177);
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript', '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.ttf':'font/ttf', '.txt':'text/plain', '.json':'application/json', '.pdf':'application/pdf', '.xml':'application/xml' };

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    if (pathname.includes('\\') || pathname.split('/').includes('..')) return res.writeHead(400).end();
    let data;
    let ext = path.extname(pathname);
    if (!ext && !pathname.endsWith('/')) {
      res.writeHead(308, { Location: pathname + '/' + url.search }).end();
      return;
    }
    if (pathname.endsWith('/') || pathname === '/sitemap.xml') {
      if (isDist) data = await readFile(path.join(base, pathname, pathname.endsWith('/') ? 'index.html' : ''));
      else {
        const pages = sitePages(await readFile(path.join(root, 'index.html'), 'utf8'));
        data = pathname === '/sitemap.xml' ? sitemap(pages) : pages.get(pathname);
        if (!data) throw new Error('Unknown page');
      }
      ext ||= '.html';
    } else {
      const directory = isDist || pathname.startsWith('/src/') ? base : path.join(root, 'public');
      data = await readFile(path.join(directory, pathname));
    }
    res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' }).end(data);
  } catch {
    const fallback = await readFile(path.join(isDist ? base : path.join(root, 'public'), '404.html'));
    res.writeHead(404, { 'Content-Type': types['.html'] }).end(fallback);
  }
}).listen(port, '127.0.0.1', () => console.log(`Local: http://127.0.0.1:${port}`));
