/* Everything that is remembered between visits. Falls back to memory when storage is blocked. */
(function () {
  'use strict';
  const memory = {};
  const Store = {
    get(key, fallback) {
      try { const v = localStorage.getItem('uxp:' + key); return v == null ? (key in memory ? memory[key] : fallback) : JSON.parse(v); }
      catch (e) { return key in memory ? memory[key] : fallback; }
    },
    set(key, value) {
      memory[key] = value;
      try { localStorage.setItem('uxp:' + key, JSON.stringify(value)); return true; } catch (e) { return false; }
    },
    remove(key) {
      delete memory[key];
      try { localStorage.removeItem('uxp:' + key); } catch (e) { /* nothing stored */ }
    }
  };

  const list = (k) => { const v = Store.get(k, []); return Array.isArray(v) ? v : []; };
  const Progress = {
    visit(id) { const v = list('visited'); if (!v.includes(id)) { v.push(id); Store.set('visited', v); } Store.set('last', id); },
    visitChapter(id) { const v = list('chapters'); if (!v.includes(id)) { v.push(id); Store.set('chapters', v); } },
    chapterVisited: (id) => list('chapters').includes(id),
    isVisited: (id) => list('visited').includes(id),
    isDone: (id) => list('done').includes(id),
    toggle(id) {
      const d = list('done'), i = d.indexOf(id);
      if (i < 0) d.push(id); else d.splice(i, 1);
      Store.set('done', d);
      return i < 0;
    },
    state(id) { return this.isDone(id) ? 'done' : this.isVisited(id) ? 'visited' : 'new'; },
    count() { const all = U.all(); return { total: all.length, done: all.filter((x) => this.isDone(x.id)).length, visited: all.filter((x) => this.isVisited(x.id)).length }; },
    last: () => Store.get('last', null),
    reset() { ['visited', 'done', 'chapters', 'last'].forEach(Store.remove); }
  };
  const LABEL = { done: 'Completed', visited: 'Visited', new: 'Not started' };
  Progress.label = (id) => LABEL[Progress.state(id)];
  Progress.mark = (id) => U.h('span.mark.' + Progress.state(id), { 'aria-hidden': 'true' });

  window.Store = Store;
  window.Progress = Progress;
})();
