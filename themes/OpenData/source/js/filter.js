// Search and filter for the dataset list. Every dataset is in the page already,
// so this only shows and hides them; without JavaScript the full list still shows.
{
  const STEP = 50;
  const $ = id => document.getElementById(id);
  const q = $('q'), subject = $('subject'), type = $('type'), more = $('more'), count = $('count');
  // Drop accents, so that "Jane" finds "Jané"
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const items = [...document.querySelectorAll('.entry')].map(el => ({
    el, type: el.dataset.type, subjects: el.dataset.subjects.split('|'), text: plain(el.textContent + ' ' + el.dataset.search)
  }));
  let limit = STEP;

  const draw = () => {
    const words = plain(q.value).split(/\s+/).filter(Boolean);
    let found = 0;
    for (const i of items) {
      const match = (!subject.value || i.subjects.includes(subject.value))
        && (!type.value || i.type === type.value) && words.every(w => i.text.includes(w));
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
    if (subject.value) p.set('subject', subject.value);
    if (type.value) p.set('type', type.value);
    history.replaceState(null, '', p.size ? '?' + p : location.pathname);
  };

  const p = new URLSearchParams(location.search);
  q.value = p.get('q') || '';
  type.value = p.get('type') || '';
  subject.value = p.get('subject') || '';
  // An address with an unknown choice shows everything
  for (const s of [subject, type]) if (s.selectedIndex < 0) s.value = '';
  $('filter').hidden = false;
  q.addEventListener('input', change);
  subject.addEventListener('change', change);
  type.addEventListener('change', change);
  $('filter').addEventListener('submit', e => e.preventDefault());
  more.addEventListener('click', () => { limit += STEP; draw(); });
  draw();
}
