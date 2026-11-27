export const shopPath = '/our-cheese/';
export const kitchenPath = '/in-the-kitchen/';

export function productPath(id) {
  return `${shopPath}${id.replace(/^neurela-/, '')}/`;
}
