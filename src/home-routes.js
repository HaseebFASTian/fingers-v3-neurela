import { shopPath, kitchenPath } from './shop-paths.js';

const formerSections = new Map([['#range', shopPath], ['#inspiration', kitchenPath]]);
function followFormerSection() {
  const page = formerSections.get(location.hash);
  if (page) location.replace(page + location.search);
}
followFormerSection();
window.addEventListener('hashchange', followFormerSection);
