const categories = require('../categories');

module.exports = function(hexo) {
    // Every page of a build asks for the same groups
    let cache, warned;
    hexo.extend.filter.register('before_generate', () => { cache = null; });
    hexo.extend.helper.register('keyword_categories', function() {
        if (!cache) {
            cache = categories(this.site);
            const other = cache.find(g => g.name === 'Other');
            if (other && !warned) {
                warned = true;
                hexo.log.warn('Keywords missing from source/_data/categories.yml: ' + other.keywords.map(t => t.name).join(', '));
            }
        }
        return cache;
    });
};
