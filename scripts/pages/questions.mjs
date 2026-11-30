import { businessPath, contactPath, faqPath, kitchenPath, productPath, savedPath, shopPath } from '../../src/shop-paths.js';
import { e, icon, informationPage } from './layout.mjs';

const topics = [
  { id: 'cheese-and-packs', title: 'Cheese & packs', questions: [
    ['cheese-cuts', 'Which cuts does Neurela make?', 'Choose from shreds, dice, noodle cut, slices and blocks. At the cheese counter you can filter the range by cut and cheese type.', [[shopPath, 'Browse the cheese counter']]],
    ['blend-ratios', 'What do 70/30 and 50/50 mean?', 'They describe the proportions of mozzarella and cheddar in a blend. The 70/30 shreds lean towards mozzarella. The 50/50 shreds have equal proportions.', [[productPath('neurela-shredded-70-30'), 'See 70/30 shreds'], [productPath('neurela-shredded-50-50'), 'See 50/50 shreds']]],
    ['pack-sizes', 'Which pack sizes can I choose?', 'Cheddar and burger slices come in 200 g and 1 kg packs. Shredded blends come in 2 kg pouches. Shredded mozzarella, dice, noodle cut and blocks have 1 kg and 2 kg options.', [[`${businessPath}#pack-guide-title`, 'Compare pack sizes']]],
  ] },
  { id: 'in-your-kitchen', title: 'Using your cheese', questions: [
    ['pizza-cheese', 'Which cheese works on naan pizza?', 'Start with shredded mozzarella for an even layer, or try a mozzarella and cheddar blend. Our tava naan pizza recipe shows when to add the cheese and cover the pan.', [[productPath('neurela-shredded-mozzarella'), 'Explore shredded mozzarella'], [`${kitchenPath}#naan-pizza`, 'Make a naan pizza']]],
    ['blocks-or-slices', 'Should I choose a block or slices for sandwiches?', 'Choose slices when you want a ready portion for a toastie or burger. A cheddar block lets you cut thicker pieces or grate cheese for a filling.', [[productPath('neurela-cheddar-block'), 'View the cheddar block'], [`${kitchenPath}#cheddar-toastie`, 'Make a cheddar toastie']]],
    ['reading-the-label', 'Where can I check ingredients, allergens and storage instructions?', 'Read the printed label on the pack you have. It carries the ingredient and allergen information, storage directions and date marking for that pack. Keep the pack details handy when asking a product question.'],
  ] },
  { id: 'saved-and-enquiries', title: 'Saved cheeses & enquiries', questions: [
    ['saving-a-pack', 'How do I save a particular pack?', 'Open a product, choose its pack size and select “Save pack to enquiry”. Use the bag in the header to review your list. You can change the size there or remove the cheese before preparing the enquiry.', [[savedPath, 'Open saved cheeses']]],
    ['saved-duration', 'Will my cheeses still be there when I change pages?', 'Your choices travel between Neurela pages in the same browser tab. They are kept for that browsing session. Download your enquiry preview if you need a copy to come back to later.'],
    ['trade-enquiry', 'What should I include in a business enquiry?', 'Include your business type, city, the packs you are interested in and your approximate quantities. The business page has the full pack guide and separate starting points for retail and food service.', [[businessPath, 'Explore business packs']]],
    ['placing-orders', 'Can I place an order or send an enquiry here?', 'The Neurela enquiry form prepares a downloadable preview with your message and selected packs. For company information and next steps, visit the 5 Fingers Dairy contact page.', [[contactPath, 'Prepare an enquiry'], ['https://fingers-v3.pages.dev/contact/', 'Visit 5 Fingers Dairy']]],
  ] },
];

export function questions(home) {
  const contents = topics.map(topic => `<section class="answer-topic" id="${topic.id}" aria-labelledby="${topic.id}-heading">
    <h3 id="${topic.id}-heading">${e(topic.title)}</h3>
    ${topic.questions.map(([id, question, answer, links = []]) => `<details class="answer-item" id="${id}"><summary>${e(question)}</summary><p>${e(answer)}</p>${links.length ? `<div class="answer-actions">${links.map(([href, label]) => `<a class="info-link" href="${href}">${e(label)}</a>`).join('')}</div>` : ''}</details>`).join('')}
    </section>`).join('');
  return informationPage(home, {
    path: faqPath, title: 'Questions & answers', description: 'Answers about Neurela cheese cuts, pack sizes, cooking, product labels and how to prepare an enquiry.',
    banner: { id: 'questions-title', lead: 'Questions', accent: '& answers', photo: 'tasting-notes-banner' },
    script: '/src/faq.js',
    content: `<div class="collection-section answer-layout">
      <aside class="answer-index"><h2>Browse by topic</h2><nav aria-label="Question topics">${topics.map(topic => `<a href="#${topic.id}">${e(topic.title)}</a>`).join('')}</nav></aside>
      <section class="answer-library" aria-label="Frequently asked questions">
        <form id="faq-search" role="search" hidden><label for="faq-query">Find an answer</label><div class="answer-search">${icon('search')}<input type="search" id="faq-query" placeholder="Try 200 g, mozzarella or storage" maxlength="120" autocomplete="off"><button type="reset" hidden>Clear</button></div></form>
        <p class="answer-count" id="faq-count" role="status"></p>
        ${contents}
        <div class="answer-empty" id="no-answers" hidden><h3>No matching questions</h3><p>Try a cheese name or a shorter phrase.</p><button class="button button-dark" id="show-all-answers" type="button">Show all questions</button></div>
      </section></div>
      <aside class="info-strip"><div><h2>Have a different question?</h2><p>Tell us which cheese or pack you have in mind.</p></div><a class="button button-dark" href="${contactPath}?topic=product">Prepare a product enquiry</a></aside>`
  });
}
