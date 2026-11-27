import { products } from '../../src/products.js';
import { productPresentation } from '../../src/product-presentation.js';
import { productPath, shopPath, kitchenPath } from '../../src/shop-paths.js';
import { cuts, cheeseNotes, scenes } from './cheese-notes.mjs';
import { e, icon, crumbs, layout } from './layout.mjs';

const byId = new Map(products.map(p => [p.id, p]));

function productCard(p, eager = false) {
  const look = productPresentation[p.id];
  const note = cheeseNotes[p.id];
  return `<article class="shelf-card" data-shelf-item data-cut="${p.format}" data-family="${e(note.family)}" data-search="${e([p.name, note.family, p.formatLabel, p.description, ...p.packs.map(o => o.size)].join(' '))}">
    <a class="shelf-link" href="${productPath(p.id)}"><div class="pack-stage tone-${look.tone}"><span class="pack-caption">${e(cuts[p.format])}</span><img loading="${eager ? 'eager' : 'lazy'}" decoding="async" width="768" height="768" src="${p.image}" alt=""></div>
    <div class="shelf-title"><h3>${e(p.name)}</h3><p>${p.packs.map(o => e(o.size)).join(' <span> / </span> ')}</p></div></a>
    <button type="button" class="shelf-save" data-save="${p.id}" aria-label="Save ${e(p.name)} to enquiry" aria-pressed="false">${icon('heart')}</button></article>`;
}

export function shop(home) {
  const description = 'Browse Neurela mozzarella, cheddar and cheese blends. Compare ten cheeses by cut and flavour, see their pack sizes and save a pack to your enquiry.';
  const sections = `<div class="counter-hero"><div class="counter-copy">${crumbs([['Our cheese']])}<h1>Our <em>cheese.</em></h1>
    <p>From a slice for one toastie to shreds for a whole tray of pizza. Find the cut, flavour and pack that fit your kitchen.</p>
    <a class="button button-yellow" href="#cheese-shelf">Browse the range ${icon('cheese')}</a></div>
    <div class="counter-photo"><img src="/assets/cheese-counter.webp" srcset="/assets/cheese-counter-640.webp 640w, /assets/cheese-counter.webp 1440w" sizes="(max-width:680px) 45vw, 57vw" alt="${e(scenes.counter.alt)}" width="1440" height="960" fetchpriority="high"></div></div>
    <section id="cheese-shelf" class="collection-section shelf-section" aria-labelledby="shelf-title"><div class="section-lead reveal"><h2 id="shelf-title">The cheese counter</h2><p>Choose a cheese to see its packs and cooking ideas.</p></div>
    <form class="shelf-filters" id="shelf-filters" role="search" hidden>
    <label class="shelf-search">Find a cheese<span>${icon('search')}<input type="search" name="q" placeholder="Try cheddar or 200 g" maxlength="100" autocomplete="off" enterkeyhint="search"></span></label>
    <label>Cut<select name="cut"><option value="">All cuts</option>${Object.entries(cuts).map(([key, name]) => `<option value="${key}">${name}</option>`).join('')}</select></label>
    <label>Cheese type<select name="type"><option value="">All types</option>${['Mozzarella', 'Cheddar', 'Blend', 'Burger cheese'].map(name => `<option>${name}</option>`).join('')}</select></label></form>
    <div class="shelf-meta"><p id="shelf-count" role="status">10 cheeses · 18 pack options</p><button type="button" data-clear-shelf hidden>Clear filters</button></div>
    <div class="shelf-grid">${products.map((product, index) => productCard(product, index < 4)).join('')}</div>
    <div class="shelf-empty" hidden><h3>No cheeses match that search.</h3><p>Try a different cut or clear your filters to browse the full range.</p><button class="button button-dark" type="button" data-clear-shelf>Show all cheese</button></div></section>
    <aside class="counter-footer collection-section"><div><h2>Choosing packs for your kitchen?</h2><p>Open a cheese, choose a pack and save it to your enquiry. The full 5 Fingers catalogue is also available to download.</p></div><a class="button button-dark" href="/downloads/5-fingers-catalogue.pdf" download>${icon('download')} Download catalogue</a></aside>`;
  return layout(home, { path: shopPath, section: shopPath, title: 'Our cheese', description, image: '/assets/cheese-counter.webp', content: sections });
}

export function detail(home, p) {
  const note = cheeseNotes[p.id];
  const look = productPresentation[p.id];
  const scene = scenes[note.scene];
  const dish = ({
    shredded: ['naan-pizza', 'Try a tomato & basil naan pizza'],
    noodle: ['naan-pizza', 'Explore our naan pizza recipe'],
    slices: ['cheddar-toastie', 'Make a green chutney toastie'],
    blocks: p.id.includes('cheddar') ? ['cheddar-toastie', 'Make a green chutney toastie'] : ['naan-pizza', 'Explore our naan pizza recipe'],
    diced: ['pepper-pasta-bake', 'Make roasted pepper pasta bake'],
  })[p.format];
  const sectionId = p.id;
  const related = note.related.map(s => byId.get('neurela-' + s));
  const content = `<div class="detail-wrap collection-section">${crumbs([['Our cheese',shopPath],[p.name]])}
    <section class="detail-lead" aria-labelledby="product-name"><div class="detail-image pack-stage tone-${look.tone}"><img src="${p.image}" alt="Neurela ${e(p.name)} pack" width="768" height="768" fetchpriority="high"></div>
    <div class="detail-purchase"><p class="cut-label">${e(p.formatLabel)} <span>·</span> ${e(note.family)}</p><h1 id="product-name">${e(p.name)}</h1><p class="product-intro">${e(note.intro)}</p>
    <form id="detail-pack" data-id="${sectionId}"><fieldset><legend>Choose your pack</legend><div class="pack-options">${p.packs.map((pack, index) => `<label><input type="radio" name="pack" value="${index}" ${index === 0 ? 'checked' : ''}><span>${e(pack.size)} <small>${e(pack.packaging)}</small></span></label>`).join('')}</div></fieldset>
    <div class="pack-actions"><button type="submit" class="button button-dark" disabled>${icon('heart')}<span data-pack-action>Save pack to enquiry</span></button><a href="/#contact">View enquiry</a></div>
    <p class="pack-feedback" role="status" data-pack-feedback></p><noscript><p>Enable JavaScript to save a pack, or <a href="/downloads/5-fingers-catalogue.pdf">download the catalogue</a>.</p></noscript></form></div></section></div>
    <section class="use-panel collection-section"><div class="use-art reveal scene-${note.scene}"><img src="/assets/${scene.image}.webp" alt="${e(scene.alt)}" loading="lazy" width="1200" height="800"></div>
    <div><h2>In your kitchen</h2><ul class="use-list">${note.uses.map(use => `<li>${e(use)}</li>`).join('')}</ul>
    <h3>Cook’s tip</h3><p>${e(note.tip)}</p><h3>Pairs well with</h3><p>${e(note.pair)}.</p><a class="dish-link" href="${kitchenPath}#${dish[0]}">${e(dish[1])}</a></div></section>
    <section class="related collection-section"><div class="section-lead reveal"><h2>More from the counter</h2><a href="${shopPath}">See all cheese</a></div><div class="related-grid">${related.map(product => productCard(product)).join('')}</div>
    <p class="label-note">For ingredients, allergens, storage and shelf life, check the label on your pack.</p></section>`;
  return layout(home, { path: productPath(p.id), section: shopPath, title: p.name, description: p.description + ' Explore pack sizes and kitchen uses.', image: p.image, content });
}
