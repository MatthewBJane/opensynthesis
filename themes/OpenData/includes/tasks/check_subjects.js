/**
 * Warn about datasets whose subjects are missing or not in the list in _config.yml,
 * because the subject filter can't find them.
 */
module.exports = function (hexo) {
    hexo.extend.filter.register('before_generate', function () {
        const known = hexo.config.subjects || [];
        hexo.locals.get('posts').forEach(function (post) {
            const subjects = [].concat(post.subjects || []);
            const unknown = subjects.filter(s => !known.includes(s));
            if (!subjects.length) hexo.log.warn(`${post.source}: no subjects`);
            if (unknown.length) hexo.log.warn(`${post.source}: unknown subjects: ${unknown.join(', ')}`);
        });
    });
};
