export const shopPath = '/our-cheese/';
export const kitchenPath = '/in-the-kitchen/';
export const storyPath = '/our-story/';
export const businessPath = '/for-your-business/';
export const faqPath = '/faqs/';
export const savedPath = '/enquiry-list/';
export const contactPath = '/contact/';

export function productPath(id) {
  return `${shopPath}${id.replace(/^neurela-/, '')}/`;
}

export const sectionRoutes = {
  range: shopPath,
  inspiration: kitchenPath,
  about: storyPath,
  business: businessPath,
  faq: faqPath,
  contact: contactPath,
  'saved-list': savedPath,
  'enquiry-form': contactPath,
  'enquiry-preview': contactPath,
};
