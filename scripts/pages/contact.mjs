import { contactPath, faqPath, savedPath } from '../../src/shop-paths.js';
import { informationPage } from './layout.mjs';

export function contact(home) {
  const form = home.match(/<!-- shared-enquiry-panel -->\s*([\s\S]*?)\s*<!-- \/shared-enquiry-panel -->/)?.[1];
  if (!form) throw new Error('Shared Neurela enquiry form is missing from the homepage');
  return informationPage(home, {
    path: contactPath, title: 'Let’s talk cheese', description: 'Prepare a Neurela product, food-service or retail enquiry with your cheese selection and download a personal copy.',
    banner: { id: 'contact-page-title', lead: 'Let’s talk', accent: 'cheese', photo: 'cheese-parcel-banner' },
    content: `<div class="collection-section enquiry-page">
      ${form}
      <aside class="enquiry-aside" aria-label="Your cheese selection and help">
        <section class="enquiry-packs" aria-labelledby="chosen-title"><div class="selection-title"><h2 id="chosen-title">Selected packs</h2><span data-saved-count>0</span></div>
        <div id="saved-list" tabindex="-1"><p>Your saved cheeses appear here when JavaScript is enabled.</p></div><a class="info-link" href="${savedPath}">Open saved cheeses</a></section>
        <section class="enquiry-help"><h2>Looking for an answer?</h2><p>Check the guide for pack sizes, cheese cuts and saving products.</p><a class="info-link" href="${faqPath}">Browse questions &amp; answers</a></section>
        <section class="group-contact"><h2>5 Fingers Dairy</h2><p>For company and location information, visit our parent brand.</p><a class="button button-yellow" href="https://fingers-v3.pages.dev/contact/">Group contact page</a></section>
      </aside>
    </div>`
  });
}
