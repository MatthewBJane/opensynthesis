/**
 * Sorts the site's keywords into the large categories in source/_data/categories.yml.
 * Returns [{name, color, count, keywords: [tag, …]}], where count is the number of
 * datasets with a keyword in that category and keywords run from most to least used.
 */
module.exports = function(site) {
    const left = new Map(site.tags.toArray().filter(t => t.length).map(t => [t.name, t]));
    const groups = (site.data.categories || []).map(({ name, color, keywords }) => {
        const tags = keywords.map(k => left.get(k)).filter(Boolean);
        keywords.forEach(k => left.delete(k));
        return { name, color, keywords: tags };
    });
    if (left.size) groups.push({ name: 'Other', keywords: [...left.values()] });
    return groups.filter(g => g.keywords.length).map(g => {
        const names = new Set(g.keywords.map(t => t.name));
        g.keywords.sort((a, b) => b.length - a.length || a.name.localeCompare(b.name));
        g.count = site.posts.filter(p => p.tags.toArray().some(t => names.has(t.name))).length;
        return g;
    });
};
