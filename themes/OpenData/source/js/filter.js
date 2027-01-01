// Search and filter for the dataset list. Every dataset is in the page already,
// so this only shows and hides them; without JavaScript the full list still shows.
{
  const STEP = 50;
  const $ = id => document.getElementById(id);
  const q = $('q'), category = $('category'), keyword = $('keyword'), type = $('type'), more = $('more'), count = $('count'), csv = $('csv');
  // Drop accents, so that "Jane" finds "Jané"
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const items = [...document.querySelectorAll('.entry')].map(el => ({
    el, type: el.dataset.type, keywords: el.dataset.keywords.split('|'), text: plain(el.textContent + ' ' + el.dataset.search)
  }));
  let limit = STEP, matches = [];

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
    matches = items.filter(i => (!type.value || i.type === type.value) &&
        (!wanted || i.keywords.some(k => wanted.has(k))) && words.every(w => i.text.includes(w)));
    const shown = new Set(matches.slice(0, limit));
    for (const i of items) i.el.hidden = !shown.has(i);
    const found = matches.length;
    count.textContent = found ? found + (found === 1 ? ' dataset' : ' datasets') : 'No datasets match your search.';
    more.hidden = found <= limit;
    csv.hidden = !found;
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

  // The CSV holds every match, also those still behind "Show more", in the order of the list
  const row = ({ el, type, keywords }) => {
    const text = s => (el.querySelector(s)?.textContent || '').replace(/\s+/g, ' ').trim();
    const link = s => el.querySelector(s)?.href || '';
    const [, number, unit] = text('.facts span:last-child').match(/^(\d+) (.+)$/) || ['', '', ''];
    return {
      'Dataset': text('h2 a'),
      'Paper title': text('.paper'),
      'Authors': el.dataset.search,
      'Year': text('h2 a').match(/\((\d{4})/)?.[1] || '',
      'Journal': text('.journal'),
      'Effect size type': type,
      'Number': number,
      'Number of': unit,
      'Keywords': keywords.join('; '),
      'Data link': link('.links > a.primary'),
      'Paper link': link('.links > a:not(.primary)'),
      'OpenSynthesis page': link('h2 a'),
      'Abstract or summary': text('.abstract')
    };
  };
  const download = () => {
    const rows = matches.map(row);
    const cell = s => /[",]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    const lines = [Object.keys(rows[0]), ...rows.map(Object.values)].map(r => r.map(cell).join(','));
    // Excel needs the mark at the start to read accented names correctly
    const url = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\r\n') + '\r\n'], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'opensynthesis.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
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
  csv.addEventListener('click', download);
  draw();
}
