/**
 * The Map page and its data. The layout is worked out here, while the site is built,
 * so that the page opens straight away and looks the same on every visit.
 */
const { stripHTML } = require('hexo-util');
const categories = require('../categories');

const round = n => Math.round(n * 10) / 10;

async function build(site) {
    const d3 = await import('d3-force');
    const cats = categories(site);
    // Categories without a color say how a study was done, so they aren't drawn
    const drawn = cats.filter(c => c.color);
    const kws = [];
    const byName = new Map();
    cats.forEach((c, cat) => c.keywords.forEach(t => {
        byName.set(t.name, kws.length);
        kws.push({ name: t.name, cat, n: t.length, r: 4 + 1.1 * Math.sqrt(t.length) });
    }));

    const sets = site.posts.toArray()
        .sort((a, b) => b.date - a.date || a.title.localeCompare(b.title) || a.path.localeCompare(b.path))
        .map(p => {
            const k = p.tags.toArray().map(t => byName.get(t.name));
            // A dataset takes the category that most of its keywords are in, or the first of those
            const votes = {};
            k.filter(i => cats[kws[i].cat].color).forEach(i => { votes[kws[i].cat] = (votes[kws[i].cat] || 0) + 1; });
            const most = Math.max(...Object.values(votes));
            const first = k.find(i => votes[kws[i].cat] === most);
            return { p, k, cat: first === undefined ? -1 : kws[first].cat };
        });

    // Place the categories first: near the ones they share datasets with, without overlap
    const homes = drawn.map(c => ({ r: 0, c }));
    sets.forEach(s => { if (s.cat >= 0) homes[s.cat].r++; });
    homes.forEach(h => { h.r = 30 + 9 * Math.sqrt(h.r); });
    const shared = [];
    homes.forEach((a, i) => homes.forEach((b, j) => {
        if (j <= i) return;
        const n = sets.filter(s => s.k.some(k => kws[k].cat === i) && s.k.some(k => kws[k].cat === j)).length;
        shared.push({ source: i, target: j, distance: a.r + b.r, strength: Math.min(0.5, n / 120) });
    }));
    // Spread sideways, since screens are wider than tall
    homes.forEach((h, i) => { h.x = 60 * (i - 2.5); h.y = i % 2 ? 20 : -20; });
    d3.forceSimulation(homes)
        .force('link', d3.forceLink(shared).distance(l => l.distance).strength(l => l.strength))
        .force('collide', d3.forceCollide(h => h.r).strength(1))
        .force('x', d3.forceX().strength(0.03)).force('y', d3.forceY().strength(0.3))
        .stop().tick(300);

    const nodes = [];
    const at = (n, cat, spread) => {
        const h = homes[cat] || { x: 0, y: 0 };
        const a = nodes.length * 2.4, d = spread * Math.sqrt((nodes.length % 97) / 97);
        nodes.push(Object.assign(n, { home: h, x: h.x + d * Math.cos(a), y: h.y + d * Math.sin(a) }));
    };
    kws.forEach(k => { if (cats[k.cat].color) { k.big = true; at(k, k.cat, 60); } });
    sets.forEach(s => at(s, s.cat, 90));
    // Rare keywords pull hardest, so that datasets gather by their specific subject
    const links = sets.flatMap(s => {
        const own = s.k.filter(i => kws[i].big);
        const total = own.reduce((sum, i) => sum + 1 / Math.sqrt(kws[i].n), 0);
        return own.map(i => ({ source: s, target: kws[i], strength: 0.6 / Math.sqrt(kws[i].n) / total }));
    });
    d3.forceSimulation(nodes)
        .force('link', d3.forceLink(links).distance(l => l.target.r + 12).strength(l => l.strength).iterations(2))
        .force('charge', d3.forceManyBody().strength(n => n.big ? -6 * n.r : -3).distanceMax(260))
        .force('collide', d3.forceCollide(n => n.big ? n.r + 4 : 4.4).iterations(2))
        .force('x', d3.forceX(n => n.home.x).strength(n => n.big ? 0.09 : 0.04))
        .force('y', d3.forceY(n => n.home.y).strength(n => n.big ? 0.09 : 0.04))
        .stop().tick(400);

    return {
        cats: cats.map(c => ({ name: c.name, color: c.color, n: c.count })),
        kws: kws.map(k => ({ name: k.name, cat: k.cat, n: k.n, r: round(k.r), x: k.big && round(k.x), y: k.big && round(k.y) })),
        sets: sets.map(({ p, k, cat, x, y }) => ({
            t: p.title, s: stripHTML(p.subtitle || ''), j: p.journal, year: p.date.year(), e: p.effect_size,
            n: p.count && p.count + ' ' + p.count_type, p: p.path, cat, k, x: round(x), y: round(y)
        }))
    };
}

module.exports = function(hexo) {
    hexo.extend.generator.register('map', site => [
        { path: 'map/', layout: ['map'], data: { title: 'Map', map: true } },
        { path: 'map/data.json', data: () => build(site).then(JSON.stringify) }
    ]);
};
