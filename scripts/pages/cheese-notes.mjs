export const cuts = {
  shredded: 'Shredded', diced: 'Diced', slices: 'Slices', blocks: 'Blocks', noodle: 'Noodle cut',
};

export const cheeseNotes = {
  'neurela-shredded-70-30': {
    family: 'Blend',
    intro: 'Reach for this mozzarella and cheddar blend when you want an even layer of cheese across a whole tray. The loose shreds fit around toppings, from the middle of a pizza right out to the crust.',
    uses: ['Scatter over a tomato and basil pizza before baking.', 'Finish a tray of roasted peppers and onions.', 'Cover sauced pasta with a light, even layer.'],
    tip: 'Dress the base first, then scatter from a little height. Fill any bare patches by hand so the middle and edges get a similar covering.',
    pair: 'Tomato, oregano and roasted peppers', scene: 'pizza', related: ['shredded-50-50','dice-70-30'],
  },
  'neurela-shredded-50-50': {
    family: 'Blend',
    intro: 'This equal blend brings mozzarella and cheddar together in one handful. The fine pieces are easy to layer between sheets of pasta or sprinkle across a family-sized dish.',
    uses: ['Layer into a vegetable lasagne.', 'Top macaroni with cheese and a handful of breadcrumbs.', 'Fold into a toasted mushroom wrap.'],
    tip: 'For a pasta bake, save some shreds for the top. Keep the rest between layers of sauce and pasta so there is cheese in the middle as well.',
    pair: 'Mushrooms, thyme and toasted crumbs', scene: 'counter', related: ['shredded-70-30','cheddar-block'],
  },
  'neurela-shredded-mozzarella': {
    family: 'Mozzarella',
    intro: 'Mild mozzarella in ready-cut strands makes it easy to cover a pizza without grating a block. Use a light layer for a flatbread or tuck a handful between folds of dough.',
    uses: ['Top tomato flatbreads with mozzarella and basil.', 'Fill folded calzones with roasted vegetables.', 'Finish a tray of aubergine baked in tomato sauce.'],
    tip: 'Pat wet toppings dry before the cheese goes on. Leave a narrow border of bare dough so you can see the crust as it turns golden.',
    pair: 'Basil, cherry tomatoes and olive oil', scene: 'pizza', related: ['mozzarella-block','noodle-cut'],
  },
  'neurela-mozzarella-dice': {
    family: 'Mozzarella',
    intro: 'Small pieces of mozzarella give you control over exactly where the cheese goes. Space the dice on a pizza for little pockets of cheese or tuck individual cubes into a filling.',
    uses: ['Dot a flatbread with mozzarella and roasted tomatoes.', 'Tuck dice into a potato croquette before sealing it.', 'Distribute through a warm bowl of pasta just before serving.'],
    tip: 'On a pizza, leave a little space between cubes. The sauce stays visible and each slice gets distinct pockets of mozzarella.',
    pair: 'Cherry tomatoes, black pepper and basil', scene: 'pizza', related: ['dice-70-30','mozzarella-block'],
  },
  'neurela-noodle-cut': {
    family: 'Mozzarella',
    intro: 'These long strips are mozzarella cut into a noodle shape. Lay the strands across an open sandwich or arrange them along a narrow flatbread for an even covering from end to end.',
    uses: ['Lay lengthwise on garlic bread.', 'Cross the strands over a mushroom flatbread.', 'Tuck into a baked roll with tomato sauce.'],
    tip: 'Loosen the strands with your fingers before arranging them. Cross a second layer over the first on wider pieces of bread.',
    pair: 'Garlic butter, parsley and mushrooms', scene: 'counter', related: ['shredded-mozzarella','mozzarella-block'],
  },
  'neurela-dice-70-30': {
    family: 'Blend',
    intro: 'This mozzarella and cheddar blend comes in dice for dishes where you want pockets of cheese. The pieces are easy to distribute through a filling or portion across several individual bakes.',
    uses: ['Fold into sauced pasta before baking.', 'Mix with peppers for a stuffed potato filling.', 'Dot over individual tray pizzas.'],
    tip: 'For stuffed potatoes, fold the dice into the warm potato flesh just before refilling the skins. Keep a few pieces for the surface.',
    pair: 'Roasted peppers, sweetcorn and spring onion', scene: 'counter', related: ['mozzarella-dice','shredded-70-30'],
  },
  'neurela-burger-slices': {
    family: 'Burger cheese',
    intro: 'Ready-cut slices make it easy to build a stack, whether you are cooking one burger or lining up a row of buns. The flat shape sits neatly over a patty and reaches into the corners of a sandwich.',
    uses: ['Lay over a hot burger patty.', 'Fold a slice into a breakfast bun with egg.', 'Layer with mushrooms in a toasted sandwich.'],
    tip: 'Have the bun and toppings ready first. Add a slice to the hot patty near the end of cooking and cover briefly before building your burger.',
    pair: 'Griddled onions, pickles and toasted buns', scene: 'burger', related: ['cheddar-slices','cheddar-block'],
  },
  'neurela-cheddar-slices': {
    family: 'Cheddar',
    intro: 'Neurela cheddar in ready-cut slices gives toasties and burgers a tidy layer of cheese. The slices make it simple to portion sandwiches, especially when more than one is on the pan.',
    uses: ['Layer into a tomato and cheddar toastie.', 'Top a potato patty with a slice.', 'Fold into a warm omelette just before serving.'],
    tip: 'For a toastie, keep the cheddar just inside the edge of the bread. Cook over moderate heat so the centre warms as the crust colours.',
    pair: 'Tomato, chutney and buttered bread', scene: 'burger', related: ['burger-slices','cheddar-block'],
  },
  'neurela-cheddar-block': {
    family: 'Cheddar',
    intro: 'Choose a block when the dish calls for more than one cut. Grate cheddar finely for a sauce, shave it into a sandwich or cut small cubes to set beside crackers and pickles.',
    uses: ['Grate and stir into a warm white sauce.', 'Slice thinly for a ploughman-style sandwich.', 'Cut into small cubes for a snack board.'],
    tip: 'Grate what you need while the block is cold. For a sauce, remove the pan from the heat and stir in small handfuls until each has melted.',
    pair: 'Mustard, crisp apples and pickled onions', scene: 'board', related: ['cheddar-slices','mozzarella-block'],
  },
  'neurela-mozzarella-block': {
    family: 'Mozzarella',
    intro: 'A block of mild mozzarella lets you choose the thickness. Slice it for a layered bake, grate it over a pizza or cut chunky pieces for a folded flatbread.',
    uses: ['Slice for a baked aubergine and tomato dish.', 'Grate coarsely over pizza dough.', 'Cut small batons for stuffed bread rolls.'],
    tip: 'Decide on the cut before you start. Thin slices suit quick bakes, while coarser pieces work well tucked into a filling.',
    pair: 'Roast aubergine, tomato and fresh basil', scene: 'board', related: ['shredded-mozzarella','mozzarella-dice'],
  },
};

export const scenes = {
  counter: { image: 'cheese-counter', alt: 'Cheddar slices, mozzarella dice and shreds on a cheesemonger’s counter' },
  pizza: { image: 'pizza-pull', alt: 'A slice lifting from a baked pizza with melted mozzarella' },
  burger: { image: 'burger-melt', alt: 'A toasted burger bun with a layer of melted cheese' },
  board: { image: 'cheese-board', alt: 'Cheddar and mozzarella prepared in different cuts on a wooden board' },
};
