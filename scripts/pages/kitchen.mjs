import { products } from '../../src/products.js';
import { kitchenPath, productPath, shopPath } from '../../src/shop-paths.js';
import { e, crumbs, layout } from './layout.mjs';

const recipes = [
  {
    id: 'naan-pizza', title: 'Tomato & basil naan pizza', time: '15 minutes', serves: '2', method: 'On the tava',
    image: 'kitchen-naan', alt: 'Naan pizzas topped with melted mozzarella, tomato sauce and fresh basil',
    intro: 'A ready-baked naan makes a quick base. A pan lid does the work of melting the cheese while the underside crisps.',
    cheese: 'shredded-mozzarella', alternative: 'shredded-70-30',
    ingredients: ['2 small, ready-baked naan', '4 tbsp thick tomato sauce', '80 g Neurela Shredded Mozzarella 100%', '1 tsp olive oil', 'A few basil leaves and a pinch of black pepper'],
    steps: ['Warm a heavy tava or frying pan over medium heat. Brush one side of each naan with a little oil.', 'Set the first naan oiled-side down. Spread half the tomato sauce almost to the edge, then scatter half the mozzarella over it.', 'Turn the heat to low and cover for 3–5 minutes. Check underneath and lift it out when the base is crisp and the cheese has melted. Repeat with the second naan, then finish both with basil and pepper.'],
  },
  {
    id: 'cheddar-toastie', title: 'Green chutney cheddar toastie', time: '15 minutes', serves: '2', method: 'In the pan',
    image: 'kitchen-toastie', alt: 'Golden pan-toasted sandwich halves with cheddar, tomato and coriander chutney',
    intro: 'Tangy green chutney cuts through the cheddar. A dry tomato slice and a thin spread of chutney keep the bread crisp.',
    cheese: 'cheddar-slices', alternative: 'cheddar-block',
    ingredients: ['4 slices of sandwich bread', '2 Neurela Cheddar Cheese Slices', '2 tsp thick coriander chutney', '1 small tomato, thinly sliced and patted dry', '2 tsp softened butter'],
    steps: ['Butter one side of each slice of bread. Turn two slices butter-side down and spread their insides with chutney.', 'Add one cheddar slice and a layer of tomato to each. Close with the remaining bread, butter-side out.', 'Toast in a frying pan over medium-low heat for about 3–4 minutes per side. Press lightly with a spatula. Rest for a minute before cutting so the filling stays inside.'],
  },
  {
    id: 'pepper-pasta-bake', title: 'Roasted pepper pasta bake', time: '40 minutes', serves: '4', method: 'From the oven',
    image: 'kitchen-pasta', alt: 'Baked penne with roasted peppers and pockets of mozzarella in a ceramic dish',
    intro: 'Stir some mozzarella dice through the pasta and keep the rest for the surface. You get little pockets of cheese all the way down to the bottom of the dish.',
    cheese: 'mozzarella-dice', alternative: 'dice-70-30',
    ingredients: ['300 g dry penne', '400 g tomato pasta sauce', '2 ready-roasted peppers, drained and sliced', '160 g Neurela Mozzarella Dice 100%', '1 tbsp olive oil and ½ tsp dried oregano'],
    steps: ['Heat the oven to 200°C (180°C fan). Boil the penne for 2 minutes less than its pack suggests. Reserve a mug of the cooking water, then drain.', 'Toss the pasta with the sauce, peppers, olive oil and oregano. Loosen with a splash of the cooking water. Fold in half the mozzarella dice.', 'Spoon into a baking dish and dot the remaining dice over the top. Bake for 15–20 minutes until the sauce bubbles at the edges. Let it stand for a few minutes before serving.'],
  },
];

const guide = [
  ['shredded','Shredded','Scatter loose handfuls over a wide base for coverage from the centre to the crust.'],
  ['diced','Diced','Tuck cubes into fillings or leave space between them for little pockets of cheese.'],
  ['slices','Slices','Lay a slice across a burger or inside bread when an even layer matters.'],
  ['blocks','Blocks','Choose how much to grate, shave or cube as you prepare the dish.'],
  ['noodle','Noodle cut','Lay longer mozzarella strands along baguettes or cross them over a flatbread.'],
];

function cheeseLink(slug) {
  const p = products.find(item => item.id === 'neurela-' + slug);
  return `<a href="${productPath(p.id)}">${e(p.name)}</a>`;
}

function recipeCard(recipe) {
  return `<article class="recipe-card reveal" id="${recipe.id}" aria-labelledby="${recipe.id}-title">
    <div class="recipe-top"><div class="recipe-image"><img src="/assets/${recipe.image}.webp" srcset="/assets/${recipe.image}-640.webp 640w, /assets/${recipe.image}.webp 1440w" sizes="(max-width:680px) 40vw, 32vw" alt="${e(recipe.alt)}" width="1440" height="960" loading="lazy" decoding="async"></div>
    <div class="recipe-intro"><p class="recipe-meta">${e(recipe.method)} <span>·</span> ${e(recipe.time)} <span>·</span> Serves&nbsp;${recipe.serves}</p>
    <h3 id="${recipe.id}-title">${e(recipe.title)}</h3><p class="recipe-desc">${e(recipe.intro)}</p></div></div>
    <details class="recipe-directions"><summary aria-label="Ingredients and method for ${e(recipe.title)}"><span>Ingredients &amp; method</span><i aria-hidden="true"></i></summary>
    <div class="recipe-body"><h4>Ingredients</h4><ul>${recipe.ingredients.map(i=>`<li>${e(i)}</li>`).join('')}</ul>
    <h4>Method</h4><ol>${recipe.steps.map(step=>`<li>${e(step)}</li>`).join('')}</ol>
    <div class="recipe-cheeses"><h4>Cheese for this dish</h4>${cheeseLink(recipe.cheese)}<p>Another option</p>${cheeseLink(recipe.alternative)}</div></div>
    </details></article>`;
}

export function kitchen(home) {
  const description = 'Cook along with Neurela. Make a naan pizza on the tava, a green chutney cheddar toastie or a roasted pepper pasta bake, with ingredients, methods and cheese packs for each dish.';
  const content = `<section class="kitchen-cover collection-section" aria-labelledby="kitchen-name">
    <div class="cookbook-intro">${crumbs([['In the kitchen']])}<h1 id="kitchen-name">In the <em>kitchen.</em></h1><p>Make naan pizza on the tava, toast cheddar with green chutney, or take a bubbling pasta bake straight to the table.</p>
    <a href="#recipes" class="button button-dark">Choose a recipe</a></div><div class="cookbook-photo"><img src="/assets/kitchen-worktop.webp" srcset="/assets/kitchen-worktop-640.webp 640w, /assets/kitchen-worktop.webp 1440w" sizes="(max-width:680px) 38vw, 52vw" alt="Hands scattering mozzarella over tomato-topped naan on a wooden kitchen counter" width="1440" height="960" fetchpriority="high"></div></section>
    <section id="recipes" class="cookbook collection-section" aria-labelledby="recipes-title"><div class="section-lead reveal"><h2 id="recipes-title">What’s cooking?</h2><p>Open a dish for the ingredients, method and cheese.</p></div>
    <div class="recipe-grid">${recipes.map(recipeCard).join('')}</div></section>
    <section class="cut-guide collection-section" aria-labelledby="guide-title"><div><h2 id="guide-title">Which cut for which dish?</h2><p>Start with what you’re making, then choose how you want the cheese to sit, spread or melt.</p></div><ul>${guide.map(([cut,name,hint])=>`<li><a href="${shopPath}?cut=${cut}#cheese-shelf"><strong>${name}</strong><span>${e(hint)}</span></a></li>`).join('')}</ul></section>`;
  return layout(home, { path: kitchenPath, section: kitchenPath, title: 'In the kitchen', description, image: '/assets/kitchen-worktop.webp', content });
}
