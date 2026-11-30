import { kitchenPath, productPath, shopPath, storyPath } from '../../src/shop-paths.js';
import { informationPage } from './layout.mjs';

const tableIdeas = [
  { photo: 'kitchen-naan', alt: 'Tomato and basil naan topped with mozzarella', title: 'Pizza for the table', text: 'A handful of mozzarella shreds reaches the edges of a naan without weighing down its crisp base.', link: 'Try the naan pizza', href: `${kitchenPath}#naan-pizza` },
  { photo: 'kitchen-toastie', alt: 'A toasted chutney and cheddar sandwich cut in half', title: 'A toastie for one', text: 'A cheddar slice fits neatly between two pieces of bread. A little green chutney gives the filling a sharp finish.', link: 'Explore cheddar slices', href: productPath('neurela-cheddar-slices') },
  { photo: 'kitchen-pasta', alt: 'Roasted pepper pasta with melted mozzarella', title: 'A tray to share', text: 'Fold mozzarella dice between the layers of pasta so the cheese finds its way into every serving.', link: 'Make the pasta bake', href: `${kitchenPath}#pepper-pasta-bake` },
];

export function story(home) {
  const ideas = tableIdeas.map(idea => `<article class="table-idea">
    <img src="/assets/${idea.photo}-640.webp" width="640" height="427" alt="${idea.alt}" loading="lazy">
    <div><h3>${idea.title}</h3><p>${idea.text}</p><a class="info-link" href="${idea.href}">${idea.link}</a></div>
  </article>`).join('');
  return informationPage(home, {
    path: storyPath, title: 'Our story', description: 'Meet Neurela, the cheese brand in the 5 Fingers Dairy family. Discover why we make mozzarella, cheddar and blends in five different cuts.',
    banner: { id: 'story-title', lead: 'Our', accent: 'story', photo: 'shared-table-banner' },
    content: `<section class="collection-section info-feature" aria-labelledby="family-title">
      <div class="info-prose"><p class="eyebrow">Part of 5 Fingers Dairy</p><h2 id="family-title">Cheese is our part of the family.</h2>
      <p>When the tava is hot and the bread is ready, a slice of cheddar is an easy choice. For a tray of naan pizzas, a pouch of mozzarella shreds makes more sense. Those two moments explain what we do at Neurela.</p>
      <p>We are the cheese brand in the 5 Fingers Dairy family, alongside Farm Fresh and Richislac. Our range brings mozzarella, cheddar and blends to the table as shreds, dice, noodle cut, slices and blocks. You choose the dish and how much prep you want to do.</p>
      <a class="button button-dark" href="${shopPath}">Find your cut</a></div>
      <figure class="info-feature-photo"><img src="/assets/cheese-counter.webp" srcset="/assets/cheese-counter-640.webp 640w, /assets/cheese-counter.webp 1440w" sizes="(max-width: 700px) 100vw, 47vw" width="1440" height="960" alt="Cheddar, mozzarella, shreds and slices laid out on a cheese counter"></figure>
    </section>
    <section class="collection-section info-tinted" aria-labelledby="table-title"><div class="info-heading"><h2 id="table-title">A different cut for each dish.</h2></div><div class="table-ideas">${ideas}</div></section>
    <aside class="info-strip"><div><h2>The 5 Fingers family</h2><p>Get to know the dairy brands behind the rest of your table.</p></div><a class="button button-dark" href="https://fingers-v3.pages.dev/our-brands/">Meet our family of brands</a></aside>`
  });
}
