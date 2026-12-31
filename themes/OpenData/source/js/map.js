// The Map page: every dataset as a dot on a canvas, arranged by keyword or by year.
// Positions by keyword come ready-made in data.json (see includes/generators/map.js).
(async () => {
  const $ = id => document.getElementById(id);
  const root = $('map'), panel = $('panel'), tip = $('tip'), find = $('find');
  const canvas = root.querySelector('canvas'), stage = canvas.parentNode, ctx = canvas.getContext('2d');
  const FONT = 'Inter, system-ui, sans-serif', INK = '#26323b', MUTE = '#5b6872', NEUTRAL = '#5b6872';
  const DOT = 3, FIRST_YEAR = 1995;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const plural = n => n + (n === 1 ? ' dataset' : ' datasets');
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  let data;
  try {
    const res = await fetch(root.dataset.src);
    if (!res.ok) throw new Error(res.status);
    data = await res.json();
  } catch {
    $('loading').textContent = 'The map could not load. Please reload the page to try again.';
    return;
  }
  $('loading').remove();
  const { cats, kws, sets } = data;
  const color = i => (cats[i] && cats[i].color) || NEUTRAL;
  const hubs = kws.filter(k => cats[k.cat].color);
  kws.forEach(k => { k.sets = []; });
  sets.forEach(s => {
    s.k.forEach(i => kws[i].sets.push(s));
    s.text = plain([s.t, s.s, s.j].join(' '));
    // Dots start in the middle and spread out to their places
    s.at = still ? { x: s.x, y: s.y } : { x: s.x * 0.05, y: s.y * 0.05 };
  });

  /* What is selected: {type: 'keyword' | 'category' | 'dataset' | 'search', …} or null */
  let picked = null, hover = null, lit = null, mode = 'keyword';
  let view = { x: 0, y: 0, k: 1 }, w = 0, h = 0, spread = still ? 1 : 0;
  let years = null, moving = 0, queued = false;

  const inCategory = i => sets.filter(s => s.k.some(k => kws[k].cat === i));
  // The datasets and keywords that a node lights up
  const reach = sel => {
    if (!sel) return null;
    if (sel.type === 'keyword') return { sets: new Set(sel.item.sets), kws: new Set([sel.item]) };
    if (sel.type === 'dataset') return { sets: new Set([sel.item]), kws: new Set(sel.item.k.map(i => kws[i])) };
    if (sel.type === 'category') return { sets: new Set(inCategory(sel.i)), kws: new Set(kws.filter(k => k.cat === sel.i)) };
    return { sets: new Set(sel.sets), kws: new Set(sel.kws) };
  };

  /* Years: one column each, stacked by category; the few before FIRST_YEAR share a column */
  const layYears = () => {
    const last = Math.max(...sets.map(s => s.year)), cols = new Map();
    for (let y = FIRST_YEAR - 1; y <= last; y++) cols.set(y, []);
    sets.forEach(s => cols.get(Math.max(s.year, FIRST_YEAR - 1)).push(s));
    const most = Math.max(...[...cols.values()].map(c => c.length));
    // As many dots side by side as fills the space best
    const size = per => ({ per, step: per * 7 + 5, w: cols.size * (per * 7 + 5), h: Math.ceil(most / per) * 7 + 30 });
    const best = [1, 2, 3, 4, 5, 6].map(size).reduce((a, b) => Math.min(w / b.w, h / b.h) > Math.min(w / a.w, h / a.h) ? b : a);
    const labels = [];
    let c = 0;
    for (const [year, list] of cols) {
      const x = c++ * best.step - best.w / 2;
      list.sort((a, b) => a.cat - b.cat).forEach((s, i) => {
        s.yx = x + (i % best.per) * 7 + 3.5;
        s.yy = best.h / 2 - 34 - Math.floor(i / best.per) * 7;
      });
      labels.push({ x: x + best.per * 3.5, text: year < FIRST_YEAR ? 'Pre-' + FIRST_YEAR : String(year), year });
    }
    years = { labels, y: best.h / 2 - 28, w: best.w, h: best.h };
  };
  const target = s => mode === 'year' ? { x: s.yx, y: s.yy } : s;

  /* Drawing */
  const redraw = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  const sx = x => (x - view.x) * view.k + w / 2, sy = y => (y - view.y) * view.k + h / 2;

  function draw() {
    queued = false;
    const ratio = devicePixelRatio || 1;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const now = hover && !picked ? reach(hover) : lit;
    const on = s => !now || now.sets.has(s);

    // Lines from datasets to keywords
    const lines = (list, alpha, width) => {
      if (alpha <= 0) return;
      ctx.lineWidth = width;
      ctx.globalAlpha = alpha;
      cats.forEach((c, i) => {
        if (!c.color) return;
        ctx.strokeStyle = c.color;
        ctx.beginPath();
        for (const s of list) for (const n of s.k) {
          if (kws[n].cat !== i || (now && !now.kws.has(kws[n]))) continue;
          ctx.moveTo(sx(s.at.x), sy(s.at.y));
          ctx.lineTo(sx(kws[n].x), sy(kws[n].y));
        }
        ctx.stroke();
      });
    };
    if (spread > 0) lines(now ? [...now.sets] : sets, spread * (now ? (now.sets.size > 200 ? 0.15 : 0.4) : 0.16), now ? 1 : 0.7);

    // Keywords
    for (const k of hubs) {
      if (spread <= 0) break;
      const strong = !now || now.kws.has(k);
      ctx.globalAlpha = spread * (strong ? 0.22 : 0.06);
      ctx.fillStyle = color(k.cat);
      ctx.beginPath();
      ctx.arc(sx(k.x), sy(k.y), k.r * view.k, 0, 7);
      ctx.fill();
      ctx.globalAlpha = spread * (strong ? 0.9 : 0.15);
      ctx.strokeStyle = color(k.cat);
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Datasets, with the ones in question on top
    const r = Math.max(1.4, DOT * view.k);
    for (const top of now ? [false, true] : [true]) {
      ctx.globalAlpha = top ? 1 : 0.13;
      for (let c = -1; c < cats.length; c++) {
        ctx.fillStyle = color(c);
        ctx.beginPath();
        for (const s of sets) {
          if (s.cat !== c || on(s) !== top) continue;
          const x = sx(s.at.x), y = sy(s.at.y);
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, 7);
        }
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    for (const sel of [picked, hover]) if (sel && sel.type === 'dataset') {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sx(sel.item.at.x), sy(sel.item.at.y), r + 3, 0, 7);
      ctx.stroke();
    }

    // Keyword names: biggest first, leaving out any that would overlap
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    if (spread > 0.5) {
      const taken = [];
      const rank = k => (now && now.kws.has(k) ? 1e4 : 0) + k.n;
      for (const k of [...hubs].sort((a, b) => rank(b) - rank(a))) {
        // From far out only the bigger keywords are named; zooming in names the rest
        if (now ? !now.kws.has(k) : k.r * view.k < Math.min(9, w / 90)) continue;
        const size = Math.min(20, Math.max(12, k.r * view.k * 0.5));
        ctx.font = `600 ${size}px ${FONT}`;
        // Inside its circle, or just below one that it would cover
        const cr = k.r * view.k, x = sx(k.x), y = sy(k.y) + (cr < 14 ? cr + size * 0.7 : 0), half = ctx.measureText(k.name).width / 2 + 3;
        if (x + half < 0 || x - half > w || y < -20 || y > h + 20) continue;
        const box = [x - half, y - size * 0.7, x + half, y + size * 0.7];
        if (taken.some(b => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) continue;
        taken.push(box);
        ctx.globalAlpha = (spread - 0.5) * 2;
        ctx.strokeStyle = '#ffffffe6';
        ctx.lineWidth = 4;
        ctx.strokeText(k.name, x, y);
        ctx.fillStyle = INK;
        ctx.fillText(k.name, x, y);
      }
    }

    // Years, as many as fit
    if (spread < 0.5 && years) {
      ctx.globalAlpha = 1 - spread * 2;
      ctx.font = `13px ${FONT}`;
      ctx.textBaseline = 'top';
      ctx.strokeStyle = '#dde6ed';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sx(-years.w / 2), sy(years.y));
      ctx.lineTo(sx(years.w / 2), sy(years.y));
      ctx.stroke();
      ctx.fillStyle = MUTE;
      const gap = (years.labels[1].x - years.labels[0].x) * view.k;
      const every = [1, 2, 5, 10].find(n => n * gap > 42) || 10;
      const [early, ...rest] = years.labels, left = sx(-years.w / 2), end = left + ctx.measureText(early.text).width;
      for (const l of rest) if (l.year % every === 0 && sx(l.x) - 22 > end) ctx.fillText(l.text, sx(l.x), sy(years.y) + 6);
      ctx.textAlign = 'left';
      ctx.fillText(early.text, left, sy(years.y) + 6);
    }
    ctx.globalAlpha = 1;
  }

  /* Movement: dots, lines and view all ease to where they should be */
  const animate = (to, dots) => {
    const id = ++moving, from = { ...view }, start = performance.now(), time = still ? 1 : dots ? 900 : 500;
    const was = dots && sets.map(s => ({ ...s.at })), had = spread, want = mode === 'keyword' ? 1 : 0;
    const step = t => {
      if (id !== moving) return;
      const p = Math.min(1, Math.max(0, (t - start) / time)), e = 1 - (1 - p) ** 3;
      if (to) for (const a of ['x', 'y', 'k']) view[a] = from[a] + (to[a] - from[a]) * e;
      if (dots) {
        sets.forEach((s, i) => {
          const g = target(s);
          s.at = { x: was[i].x + (g.x - was[i].x) * e, y: was[i].y + (g.y - was[i].y) * e };
        });
        spread = had + (want - had) * e;
      }
      draw();
      if (p < 1) requestAnimationFrame(step);
      else inFlight = null;
    };
    requestAnimationFrame(step);
  };
  // A new move may interrupt one that is still carrying the dots, so carry on with those too
  let inFlight = null;
  const go = (to, dots) => {
    dots = dots || inFlight === 'dots';
    inFlight = dots ? 'dots' : 'view';
    animate(to, dots);
  };
  const frame = (points, most) => {
    const xs = points.flatMap(p => [p.x - p.r, p.x + p.r]), ys = points.flatMap(p => [p.y - p.r, p.y + p.r]);
    const [a, b, c, d] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const k = Math.min(most, (w - 32) / (b - a), (h - 32) / (d - c));
    return { x: (a + b) / 2, y: (c + d) / 2, k };
  };
  const whole = () => mode === 'year'
    ? frame([{ x: -years.w / 2, y: -years.h / 2, r: 0 }, { x: years.w / 2, y: years.h / 2, r: 0 }], 3)
    : frame([...sets.map(s => ({ x: s.x, y: s.y, r: 5 })), ...hubs], 3);
  const around = () => {
    if (!lit || mode === 'year') return whole();
    const points = [...[...lit.sets].map(s => ({ x: s.x, y: s.y, r: 14 })), ...(picked.type === 'dataset' || picked.type === 'keyword' ? [...lit.kws].filter(k => hubs.includes(k)) : [])];
    return points.length ? frame(points, 3) : whole();
  };

  /* Panel. Names come from the data, so they are always set as text */
  const el = (tag, text, props) => Object.assign(document.createElement(tag), text == null ? {} : { textContent: text }, props);
  const button = (text, press) => { const b = el('button', text, { type: 'button' }); b.addEventListener('click', press); return b; };
  const chips = list => {
    const d = el('div', null, { className: 'chips' });
    d.append(...list.map(([k, n]) => button(n ? `${k.name} (${n})` : k.name, () => pick({ type: 'keyword', item: k }))));
    return d;
  };
  const listing = list => {
    const ul = el('ul');
    ul.append(...list.map(s => {
      const li = el('li'), b = button(s.t, () => pick({ type: 'dataset', item: s }));
      b.append(el('small', s.s));
      li.append(b);
      return li;
    }));
    return ul;
  };
  const link = (text, href) => { const p = el('p'); p.append(el('a', text, { href })); return p; };
  const base = root.dataset.root;

  const show = () => {
    panel.hidden = !picked;
    panel.replaceChildren();
    panel.scrollTop = 0;
    if (!picked) return;
    const { type, item } = picked;
    const top = el('div', null, { className: 'top' });
    top.append(el('span', { keyword: 'Keyword', dataset: 'Dataset', category: 'Category', search: 'Search' }[type]), button('Close', () => pick(null)));
    panel.append(top);
    if (type === 'dataset') {
      panel.append(el('h2', item.t), el('p', item.s));
      panel.append(el('p', [item.j, item.e, item.n].filter(Boolean).join(' · '), { className: 'meta' }));
      panel.append(link('Open this dataset', base + item.p), el('h3', 'Keywords'), chips(item.k.map(i => [kws[i]])));
    } else if (type === 'keyword') {
      const near = new Map();
      item.sets.forEach(s => s.k.forEach(i => { if (kws[i] !== item) near.set(kws[i], (near.get(kws[i]) || 0) + 1); }));
      panel.append(el('h2', item.name), el('p', plural(item.n) + ' · ' + cats[item.cat].name, { className: 'meta' }));
      panel.append(link('Show in the dataset list', base + '?keyword=' + encodeURIComponent(item.name)));
      if (near.size) panel.append(el('h3', 'Often appears with'), chips([...near].sort((a, b) => b[1] - a[1]).slice(0, 8)));
      panel.append(el('h3', 'Datasets'), listing(item.sets));
    } else if (type === 'category') {
      panel.append(el('h2', cats[picked.i].name), el('p', plural(cats[picked.i].n), { className: 'meta' }));
      panel.append(link('Show in the dataset list', base + '?category=' + encodeURIComponent(cats[picked.i].name)));
      panel.append(el('h3', 'Keywords'), chips(kws.filter(k => k.cat === picked.i).map(k => [k, k.n])));
    } else {
      panel.append(el('h2', picked.sets.length ? plural(picked.sets.length) : 'Nothing matches your search'));
      if (picked.kws.length) panel.append(el('h3', 'Keywords'), chips(picked.kws.map(k => [k, k.n])));
      if (picked.sets.length) panel.append(el('h3', 'Datasets'), listing(picked.sets));
    }
  };

  const name = sel => sel.type === 'dataset' ? sel.item.p : sel.type === 'keyword' ? sel.item.name : cats[sel.i].name;
  const pick = sel => {
    const inside = panel.contains(document.activeElement);
    picked = sel;
    hover = null;
    lit = reach(sel);
    tip.hidden = true;
    show();
    if (!sel || sel.type !== 'search') {
      find.value = '';
      history.replaceState(null, '', location.pathname + (sel ? '#' + encodeURIComponent(name(sel)) : ''));
    }
    // The pressed button is gone now, so hand the keyboard on
    if (inside) (sel ? panel.querySelector('button') : find).focus({ preventScroll: true });
    for (const b of $('legend').children) b.setAttribute('aria-pressed', String(!!sel && sel.type === 'category' && sel.i === +b.value));
    measure();
    go(around());
  };

  /* Pointer: hover, press, drag, pinch and wheel */
  const nearest = (px, py, touch) => {
    let best = null, reachPx = touch ? 22 : 12;
    for (const s of sets) {
      if (lit && !lit.sets.has(s)) continue;
      const d = Math.hypot(sx(s.at.x) - px, sy(s.at.y) - py) - DOT * view.k;
      if (d < reachPx) { reachPx = d; best = { type: 'dataset', item: s }; }
    }
    if (mode === 'keyword' && !(best && reachPx <= 2)) for (const k of hubs) {
      if (Math.hypot(sx(k.x) - px, sy(k.y) - py) <= Math.max(k.r * view.k, 10)) return { type: 'keyword', item: k };
    }
    return best;
  };
  const place = e => { const b = canvas.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const zoom = (by, px = w / 2, py = h / 2) => {
    const k = Math.min(12, Math.max(0.15, view.k * by));
    return { k, x: view.x + (px - w / 2) * (1 / view.k - 1 / k), y: view.y + (py - h / 2) * (1 / view.k - 1 / k) };
  };
  // Moving the view by hand stops an automatic move, but not dots on their way
  const jump = v => {
    if (inFlight === 'dots') return;
    moving++;
    inFlight = null;
    view = v;
    redraw();
  };
  const fingers = new Map();
  let travelled = 0;

  canvas.addEventListener('pointerdown', e => {
    if (e.button) return;
    canvas.setPointerCapture(e.pointerId);
    if (!fingers.size) travelled = 0;
    fingers.set(e.pointerId, place(e));
  });
  canvas.addEventListener('pointermove', e => {
    const p = place(e), old = fingers.get(e.pointerId);
    if (old) {
      travelled += Math.hypot(p[0] - old[0], p[1] - old[1]);
      const other = [...fingers].find(([id]) => id !== e.pointerId);
      let v = view;
      if (other) {
        const o = other[1], by = Math.hypot(p[0] - o[0], p[1] - o[1]) / Math.max(1, Math.hypot(old[0] - o[0], old[1] - o[1]));
        v = zoom(by, (p[0] + o[0]) / 2, (p[1] + o[1]) / 2);
      }
      const share = other ? 2 : 1;
      fingers.set(e.pointerId, p);
      if (travelled > 4) {
        canvas.classList.add('drag');
        tip.hidden = true;
        jump({ k: v.k, x: v.x - (p[0] - old[0]) / v.k / share, y: v.y - (p[1] - old[1]) / v.k / share });
      }
      return;
    }
    if (e.pointerType === 'touch') return;
    const next = nearest(...p);
    const changed = (next && next.item) !== (hover && hover.item);
    hover = next;
    canvas.classList.toggle('over', !!next);
    tip.hidden = !next;
    if (next) {
      const i = next.item;
      if (changed) tip.replaceChildren(...(next.type === 'keyword'
        ? [el('strong', i.name), el('span', plural(i.n))]
        : [el('strong', i.t), el('span', i.s), el('span', [i.e, i.n].filter(Boolean).join(' · '))]));
      tip.style.left = Math.max(4, Math.min(p[0] + 14, w - tip.offsetWidth - 4)) + 'px';
      tip.style.top = (p[1] + 18 + tip.offsetHeight > h ? Math.max(4, p[1] - tip.offsetHeight - 12) : p[1] + 18) + 'px';
    }
    if (changed) redraw();
  });
  const lift = e => {
    if (!fingers.delete(e.pointerId)) return;
    canvas.classList.remove('drag');
    if (e.type !== 'pointerup' || travelled > 4 || fingers.size) return;
    const hit = nearest(...place(e), e.pointerType === 'touch');
    if (hit || picked) pick(hit);
  };
  canvas.addEventListener('pointerup', lift);
  canvas.addEventListener('pointercancel', lift);
  canvas.addEventListener('pointerleave', () => { if (hover) { hover = null; tip.hidden = true; redraw(); } });
  canvas.addEventListener('wheel', e => {
    e.preventDefault();
    tip.hidden = true;
    jump(zoom(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : e.ctrlKey ? 0.01 : 0.0015)), ...place(e)));
  }, { passive: false });

  /* Controls */
  $('in').addEventListener('click', () => go(zoom(1.6)));
  $('out').addEventListener('click', () => go(zoom(1 / 1.6)));
  $('fit').addEventListener('click', () => { if (picked) pick(null); go(whole()); });
  $('random').addEventListener('click', () => pick({ type: 'dataset', item: sets[Math.floor(Math.random() * sets.length)] }));
  const arrange = to => {
    if (mode === to) return;
    mode = to;
    hover = null;
    $('by-keyword').setAttribute('aria-pressed', String(to === 'keyword'));
    $('by-year').setAttribute('aria-pressed', String(to === 'year'));
    go(around(), true);
  };
  $('by-keyword').addEventListener('click', () => arrange('keyword'));
  $('by-year').addEventListener('click', () => arrange('year'));
  find.addEventListener('input', () => {
    const words = plain(find.value).split(/\s+/).filter(Boolean);
    if (!words.length) return pick(null);
    const has = s => words.every(x => s.includes(x));
    const found = kws.filter(k => has(plain(k.name)));
    pick({ type: 'search', kws: found, sets: sets.filter(s => has(s.text) || s.k.some(i => found.includes(kws[i]))) });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && picked) pick(null); });

  cats.forEach((c, i) => {
    if (!c.color) return;
    const b = button('', () => pick(picked && picked.type === 'category' && picked.i === i ? null : { type: 'category', i }));
    const dot = el('i');
    dot.style.background = c.color;
    b.value = i;
    b.setAttribute('aria-pressed', 'false');
    b.append(dot, c.name);
    $('legend').append(b);
  });

  /* Size, and a selection named in the address */
  function measure() {
    const b = stage.getBoundingClientRect(), ratio = devicePixelRatio || 1;
    const nw = stage.clientWidth, nh = stage.clientHeight;
    if (!b.width || (nw === w && nh === h && canvas.width === Math.round(nw * ratio))) return false;
    w = nw;
    h = nh;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    layYears();
    return true;
  }
  const named = () => {
    let n;
    try { n = decodeURIComponent(location.hash.slice(1)); } catch { return null; }
    const item = kws.find(k => k.name === n), i = cats.findIndex(c => c.name === n && c.color), s = sets.find(x => x.p === n);
    return item ? { type: 'keyword', item } : i >= 0 ? { type: 'category', i } : s ? { type: 'dataset', item: s } : null;
  };
  addEventListener('hashchange', () => pick(named()));
  measure();
  view = whole();
  inFlight = still ? null : 'dots';
  const start = named();
  if (start) pick(start);
  else go(whole());
  new ResizeObserver(() => { if (measure()) go(around(), mode === 'year'); }).observe(stage);
  if (document.fonts) document.fonts.ready.then(redraw);
})();
