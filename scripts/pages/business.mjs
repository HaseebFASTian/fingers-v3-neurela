import { products } from '../../src/products.js';
import { businessPath, contactPath, productPath } from '../../src/shop-paths.js';
import { e, informationPage } from './layout.mjs';

export function business(home) {
  const packRows = products.map(product => `<tr>
    <th scope="row"><a class="info-link" href="${productPath(product.id)}">${e(product.name)}</a></th>
    <td>${e(product.packs[0].packaging)}</td><td>${product.packs.map(pack => e(pack.size)).join(' · ')}</td>
  </tr>`).join('');
  return informationPage(home, {
    path: businessPath, title: 'For your business', description: 'Choose Neurela cheese for a café, restaurant, retail shelf or distribution enquiry. Compare all ten cheeses and their catalogue pack sizes.',
    banner: { id: 'trade-title', lead: 'For your', accent: 'business', photo: 'service-counter-banner' },
    content: `<section class="collection-section" aria-labelledby="trade-audience"><div class="info-heading"><h2 id="trade-audience">What are you buying for?</h2></div>
      <div class="trade-audiences">
        <article class="trade-audience"><img src="/assets/kitchen-naan-640.webp" width="640" height="427" loading="lazy" alt="Melted mozzarella on tomato naan pizzas"><div><h3>Restaurants &amp; cafés</h3><p>Start with the dish. Shreds spread across a pizza base, dice tuck into a pasta bake, and slices keep the burger station moving.</p><a class="info-link" href="${contactPath}?topic=food-service">Plan a food-service enquiry</a></div></article>
        <article class="trade-audience"><img src="/assets/products/neurela-cheddar-slices.webp" width="768" height="768" loading="lazy" alt="Neurela cheddar cheese slices in their retail pack"><div><h3>Retail &amp; distribution</h3><p>Start with the shelf. Compare smaller slice packs with larger pouches and blocks, then list the formats you want to discuss for your market.</p><a class="info-link" href="${contactPath}?topic=retail">Plan a retail enquiry</a></div></article>
      </div></section>
    <section class="collection-section info-tinted trade-guide" aria-labelledby="pack-guide-title">
      <div class="info-prose"><p class="eyebrow">Catalogue pack guide</p><h2 id="pack-guide-title">Choose the pack for the job.</h2><p>Open a cheese to see how it works in the kitchen and save a pack. You can compare your choices before you prepare an enquiry.</p><a class="info-link" href="/downloads/5-fingers-catalogue.pdf" download>Download the 5 Fingers catalogue (PDF)</a></div>
      <div class="trade-table"><table aria-labelledby="pack-guide-title"><thead><tr><th scope="col">Cheese</th><th scope="col">Format</th><th scope="col">Pack sizes</th></tr></thead><tbody>${packRows}</tbody></table></div>
    </section>
    <aside class="info-strip"><div><h2>Tell us what your business needs.</h2><p>Include your city, the cheese and pack size, and roughly how much your kitchen or shop uses.</p></div><a class="button button-dark" href="${contactPath}?topic=food-service">Prepare an enquiry</a></aside>`
  });
}
