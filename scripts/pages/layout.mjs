export const origin = 'https://fingers-v3-neurela.pages.dev';

export function e(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

export function icon(id) {
  return `<svg class="icon" aria-hidden="true"><use href="#icon-${id}"/></svg>`;
}

export function pageBanner({ id, lead, accent, photo }) {
  const base = `/assets/${photo}`;
  return `<header class="page-banner">
    <picture aria-hidden="true">
      <source media="(max-width: 700px)" srcset="${base}-mobile.webp">
      <img src="${base}.webp" width="1920" height="360" alt="" fetchpriority="high">
    </picture>
    <h1 id="${id}">${e(lead)} <span>${e(accent)}</span></h1>
  </header>`;
}

// The homepage owns the masthead, menu and footer, including the original logo and icons.
function fragment(home, pattern) {
  const part = home.match(pattern)?.[0];
  if (!part) throw new Error('Shared Neurela navigation or footer is missing');
  return part;
}

export function layout(home, { path, title, description, image, section = path, content, stylesheet, script }) {
  const shared = part => part
    .replace('class="active" href="#home"', 'href="#home"')
    .replaceAll('href="#home"', 'href="/#home"')
    .replace(/<a\b[^>]*>/g, tag => {
      if (!tag.includes(`href="${section}"`)) return tag;
      const marked = tag.includes(' class="')
        ? tag.replace(/ class="([^"]*)"/, (_, names) => ` class="${names} active"`)
        : tag.replace('<a ', '<a class="active" ');
      return marked.slice(0, -1) + ` aria-current="${path === section ? 'page' : 'location'}">`;
    });
  const defs = fragment(home, /<svg class="icon-definitions"[\s\S]*?<\/defs><\/svg>/);
  const header = shared(fragment(home, /<header id="site-header"[\s\S]*?<\/header>/));
  const footer = shared(fragment(home, /<footer class="site-footer"[\s\S]*?<\/footer>/)).replace('href="/#home">Back to top', 'href="#page-top">Back to top');
  const quickNav = shared(fragment(home, /<nav class="mobile-bottom-nav"[\s\S]*?<\/nav>/));
  const menu = shared(fragment(home, /<dialog id="menu-dialog"[\s\S]*?<\/dialog>/));
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#442313"><title>${e(title)} | Neurela</title>
<meta name="description" content="${e(description)}"><link rel="canonical" href="${origin}${path}">
<meta property="og:title" content="${e(title)} | Neurela"><meta property="og:description" content="${e(description)}"><meta property="og:url" content="${origin}${path}"><meta property="og:image" content="${origin}${image}">
<link rel="icon" href="/assets/neurela-logo.webp" type="image/webp"><link rel="preload" href="/fonts/road-rage.ttf" as="font" type="font/ttf" crossorigin><link rel="preload" href="/fonts/outfit-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/src/styles.css"><link rel="stylesheet" href="/src/mobile.css"><link rel="stylesheet" href="/src/collection.css">${stylesheet ? `<link rel="stylesheet" href="${stylesheet}">` : ''}
</head><body class="inner-page" id="page-top">
<a class="skip-link" href="#main">Skip to content</a>${defs}${header}
<main id="main">${content}</main>${footer}${quickNav}${menu}
<div id="toast" class="toast" role="status" aria-live="polite"></div><script type="module" src="/src/main.js"></script><script type="module" src="/src/collection.js"></script>${script ? `<script type="module" src="${script}"></script>` : ''}
</body></html>`;
}

export function informationPage(home, { path, title, description, banner, content, script }) {
  return layout(home, {
    path, title, description, script, image: `/assets/${banner.photo}.webp`,
    stylesheet: '/src/information.css', content: pageBanner(banner) + content,
  });
}

export function crumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="/#home">Home</a></li>${items.map(([name, href]) => `<li>${href ? `<a href="${href}">${e(name)}</a>` : `<span aria-current="page">${e(name)}</span>`}</li>`).join('')}</ol></nav>`;
}
