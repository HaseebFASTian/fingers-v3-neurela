const form = document.querySelector('#shelf-filters');

if (form) {
  const items = [...document.querySelectorAll('[data-shelf-item]')];
  const status = document.querySelector('#shelf-count');
  const empty = document.querySelector('.shelf-empty');
  const clear = document.querySelector('.shelf-meta [data-clear-shelf]');
  const { q, cut, type } = form.elements;

  function hydrate() {
    const params = new URLSearchParams(location.search);
    q.value = (params.get('q') || '').slice(0, q.maxLength);
    for (const field of [cut, type]) {
      const value = params.get(field.name);
      field.value = [...field.options].some(option => option.value === value) ? value : '';
    }
  }

  function filter(updateUrl = false) {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matching = items.filter(item => {
      const text = item.dataset.search.toLowerCase();
      const show = (!cut.value || item.dataset.cut === cut.value) && (!type.value || item.dataset.family === type.value) && words.every(word => text.includes(word));
      item.hidden = !show;
      return show;
    });
    const active = Boolean(cut.value || type.value || words.length);
    status.textContent = active ? `${matching.length} ${matching.length === 1 ? 'cheese' : 'cheeses'} found` : '10 cheeses · 18 pack options';
    clear.hidden = !active;
    empty.hidden = matching.length > 0;
    if (!updateUrl) return;
    const url = new URL(location.href);
    for (const field of [q, cut, type]) {
      const value = field.value.trim();
      if (value) url.searchParams.set(field.name, value);
      else url.searchParams.delete(field.name);
    }
    history.replaceState(history.state, '', url);
  }

  form.hidden = false;
  hydrate();
  filter();
  form.addEventListener('input', () => filter(true));
  form.addEventListener('submit', event => { event.preventDefault(); filter(true); });
  document.querySelectorAll('[data-clear-shelf]').forEach(button => {
    button.addEventListener('click', () => { form.reset(); filter(true); q.focus(); });
  });
  window.addEventListener('pageshow', () => { hydrate(); filter(); });
}

function openLinkedRecipe() {
  if (!location.hash) return;
  const card = document.getElementById(location.hash.slice(1));
  if (!card?.matches('.recipe-card')) return;
  card.querySelector('details').open = true;
}

openLinkedRecipe();
window.addEventListener('hashchange', openLinkedRecipe);
