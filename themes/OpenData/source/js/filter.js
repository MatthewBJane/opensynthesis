// Search and filter for the dataset list. Every dataset is in the page already,
// so this only shows and hides them; without JavaScript the full list still shows.
{
  const STEP = 50;
  const $ = id => document.getElementById(id);
  const q = $('q'), category = $('category'), keyword = $('keyword'), type = $('type'), more = $('more'), count = $('count');
  // Drop accents, so that "Jane" finds "Jané"
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const items = [...document.querySelectorAll('.entry')].map(el => ({
    el, type: el.dataset.type, keywords: el.dataset.keywords.split('|'), text: plain(el.textContent + ' ' + el.dataset.search)
  }));
  let limit = STEP;

  // The keyword menu holds every category's keywords, or only those of the chosen category
  const groups = [...keyword.querySelectorAll('optgroup')];
  const names = new Map(groups.map(g => [g.label, new Set([...g.children].map(o => o.value))]));
  const narrow = () => {
    const kept = keyword.value;
    groups.forEach(g => g.remove());
    keyword.append(...groups.filter(g => !category.value || g.label === category.value));
    keyword.value = kept;
    if (keyword.selectedIndex < 0) keyword.value = '';
  };

  const draw = () => {
    const words = plain(q.value).split(/\s+/).filter(Boolean);
    const wanted = keyword.value ? new Set([keyword.value]) : names.get(category.value);
    let found = 0;
    for (const i of items) {
      const match = (!type.value || i.type === type.value) &&
        (!wanted || i.keywords.some(k => wanted.has(k))) && words.every(w => i.text.includes(w));
      if (match) found++;
      i.el.hidden = !match || found > limit;
    }
    count.textContent = found ? found + (found === 1 ? ' dataset' : ' datasets') : 'No datasets match your search.';
    more.hidden = found <= limit;
  };
  const change = () => {
    limit = STEP;
    draw();
    // Keep the search in the address, so that it can be shared and survives the back button
    const p = new URLSearchParams();
    if (q.value.trim()) p.set('q', q.value.trim());
    if (category.value) p.set('category', category.value);
    if (keyword.value) p.set('keyword', keyword.value);
    if (type.value) p.set('type', type.value);
    history.replaceState(null, '', p.size ? '?' + p : location.pathname);
  };

  const p = new URLSearchParams(location.search);
  q.value = p.get('q') || '';
  for (const s of [category, keyword, type]) {
    s.value = p.get(s.id) || '';
    if (s.selectedIndex < 0) s.value = '';
  }
  narrow();
  $('filter').hidden = false;
  q.addEventListener('input', change);
  category.addEventListener('change', () => { narrow(); change(); });
  keyword.addEventListener('change', change);
  type.addEventListener('change', change);
  // The list is already filtered, so submitting only puts a phone's keyboard away
  $('filter').addEventListener('submit', e => { e.preventDefault(); q.blur(); });
  more.addEventListener('click', () => { limit += STEP; draw(); });
  draw();
}
