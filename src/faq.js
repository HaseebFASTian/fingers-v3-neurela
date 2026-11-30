const search = document.querySelector('#faq-search');
const input = document.querySelector('#faq-query');
const clear = search.querySelector('[type="reset"]');
const count = document.querySelector('#faq-count');
const empty = document.querySelector('#no-answers');
const topics = [...document.querySelectorAll('.answer-topic')];
function searchable(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/(\d)\s*(kg|g)\b/g, '$1 $2');
}

const entries = topics.flatMap(topic => [...topic.querySelectorAll('details')].map(details => ({
  details,
  words: searchable(`${topic.querySelector('h3').textContent} ${details.textContent}`),
})));

function filterAnswers() {
  const terms = searchable(input.value.trim()).split(/\s+/).filter(Boolean);
  let matches = 0;
  for (const { details, words } of entries) {
    details.hidden = !terms.every(term => words.includes(term));
    if (!details.hidden) matches++;
  }
  for (const topic of topics) topic.hidden = !topic.querySelector('details:not([hidden])');
  clear.hidden = input.value.length === 0;
  count.textContent = terms.length ? `${matches} matching ${matches === 1 ? 'question' : 'questions'}` : '';
  empty.hidden = matches > 0;
}

function clearFilter() {
  input.value = '';
  filterAnswers();
}

function showLinkedAnswer() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target?.matches('.answer-item, .answer-topic')) return;
  clearFilter();
  if (target.matches('details')) target.open = true;
}

search.hidden = false;
search.addEventListener('submit', event => event.preventDefault());
input.addEventListener('input', filterAnswers);
search.addEventListener('reset', event => {
  event.preventDefault();
  clearFilter();
  input.focus();
});
document.querySelector('#show-all-answers').addEventListener('click', () => {
  clearFilter();
  input.focus();
});
document.querySelector('.answer-index nav').addEventListener('click', event => {
  if (event.target.closest('a[href^="#"]')) clearFilter();
});
window.addEventListener('hashchange', showLinkedAnswer);
showLinkedAnswer();
