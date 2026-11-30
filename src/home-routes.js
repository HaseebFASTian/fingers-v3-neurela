import { sectionRoutes } from './shop-paths.js';

function followFormerSection() {
  const id = location.hash.slice(1);
  if (Object.hasOwn(sectionRoutes, id)) location.replace(sectionRoutes[id] + location.search);
}
followFormerSection();
window.addEventListener('hashchange', followFormerSection);
