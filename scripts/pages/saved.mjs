import { products } from '../../src/products.js';
import { contactPath, productPath, savedPath, shopPath } from '../../src/shop-paths.js';
import { e, icon, informationPage } from './layout.mjs';

const startingPoints = [
  ['neurela-shredded-mozzarella', 'For pizza night'],
  ['neurela-cheddar-slices', 'For a toastie'],
  ['neurela-mozzarella-dice', 'For a pasta bake'],
];

export function saved(home) {
  const starters = startingPoints.map(([id, use]) => {
    const p = products.find(product => product.id === id);
    return `<a class="shortlist-pick" href="${productPath(id)}"><img width="100" height="100" loading="lazy" src="${p.image}" alt=""><span><small>${use}</small><strong>${e(p.name)}</strong></span></a>`;
  }).join('');
  return informationPage(home, {
    path: savedPath, title: 'Saved cheeses', description: 'Review your Neurela cheese shortlist, change pack sizes and carry the selected packs into an enquiry preview.',
    banner: { id: 'saved-title', lead: 'Saved', accent: 'cheeses', photo: 'cheesemonger-banner' },
    content: `<section class="collection-section shortlist-layout" aria-labelledby="shortlist-title">
      <div class="shortlist-main"><div class="info-heading"><h2 id="shortlist-title">Your shortlist</h2><p>Collect the cheeses you want to compare, then choose a pack for each one.</p></div>
        <div class="shortlist-empty" data-saved-empty hidden>${icon('bag')}<div><h3>Your list is empty</h3><p>Choose a cheese from the counter and use “Save pack to enquiry” to keep it here.</p><a class="button button-dark" href="${shopPath}">Browse our cheese</a></div></div>
        <div id="saved-list" tabindex="-1"></div>
        <a class="info-link" href="${shopPath}" data-saved-filled hidden>Add another cheese</a>
        <noscript><p>Enable JavaScript to save and edit packs in this tab, or <a class="info-link" href="${shopPath}">browse the cheese counter</a>.</p></noscript>
      </div>
      <aside class="shortlist-summary"><h2>Your enquiry</h2><p data-saved-filled hidden><b data-saved-count>0</b> selected. Your chosen pack sizes will appear in your preview.</p><p data-saved-empty hidden>You can also prepare a general enquiry without choosing a product.</p><a class="button button-yellow" href="${contactPath}">Prepare an enquiry</a><small>Your list stays in this browser tab during this session.</small></aside>
    </section>
    <section class="collection-section info-tinted" aria-labelledby="starting-title"><div class="info-heading"><h2 id="starting-title">Choose by dish</h2></div><div class="shortlist-picks">${starters}</div></section>`
  });
}
