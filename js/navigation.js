/* Header, contents panel, search, theme, reading progress and footer. */
(function () {
  'use strict';
  const { h, icon } = U;

  /* ---------- Theme ---------- */
  const currentTheme = () => document.documentElement.dataset.theme;
  function themeButton() {
    const b = h('button.tool', { type: 'button' });
    const paint = () => {
      const dark = currentTheme() === 'dark';
      b.replaceChildren(icon(dark ? 'sun' : 'moon'));
      b.setAttribute('aria-label', dark ? 'Use light theme' : 'Use dark theme');
      b.title = b.getAttribute('aria-label');
    };
    b.addEventListener('click', () => {
      const t = currentTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = t;
      Store.set('theme', t);
      paint();
    });
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!Store.get('theme')) { document.documentElement.dataset.theme = e.matches ? 'dark' : 'light'; paint(); }
    });
    paint();
    return b;
  }

  /* ---------- Contents ---------- */
  function contentsDialog() {
    const here = document.body.dataset.id;
    const body = h('div.wrap');
    const d = h('dialog.contents', { 'aria-labelledby': 'contents-title' },
      h('div.contents-head', h('div.wrap', h('h2', { id: 'contents-title' }, 'Contents'),
        h('button.tool', { type: 'button', onclick: () => d.close() }, icon('close'), 'Close'))), body);
    d.fill = () => body.replaceChildren(
      h('ul.contents-list', UXP.chapters.map((c) => h('li',
        h('h3', h('a', { href: U.chapterUrl(c), 'aria-current': here === c.id && 'page' }, h('span.num', c.number), c.title)),
        h('ul', U.items(c).map((p) => h('li', h('a', { href: U.url(p), 'aria-current': here === p.id && 'page' },
          Progress.mark(p.id), h('span', U.name(p), h('span.sr', ', ' + Progress.label(p.id).toLowerCase()))))))))),
      h('div.contents-extra', h('a', { href: U.root() + 'index.html' }, 'Home'),
        h('a', { href: U.root() + 'toolkit/usability-audit.html' }, 'Usability audit toolkit'),
        h('a', { href: U.root() + 'index.html#progress' }, 'Your progress')));
    // Same-page links have to close the panel themselves.
    d.addEventListener('click', (e) => { if (e.target.closest('a')) d.close(); });
    return d;
  }

  /* ---------- Search ---------- */
  const strip = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '');
  const STOP = new Set('a an and are at be by can do for how i in is it my of on or the to too was what when why with'.split(' '));
  let index;
  function buildIndex() {
    index = U.all().map((p) => {
      const c = U.chapterOf(p);
      const body = [].concat(p.what || p.means, p.why || p.matters, p.psychology || [], p.behaviour || [], (p.examples || []).map((e) => `${e.name}: ${e.text}`),
        (p.apply || []).map((a) => `${a.t}. ${a.d}`), (p.mistakes || []).map((m) => `${m.m}. ${m.f}`), p.good.text || p.good, p.bad.text || p.bad, p.fix || [], p.spot || [], p.best || []);
      return { title: p.title, url: U.url(p), where: `Chapter ${c.number}, ${c.title}`, line: p.line, body,
        t: strip(p.title), k: strip((p.keywords || '') + ' ' + (p.group || '') + ' ' + c.title), l: strip(p.line), b: strip(body.join(' ')) };
    });
    UXP.chapters.forEach((c) => index.push({ title: c.title, url: U.chapterUrl(c), where: `Chapter ${c.number}`, line: c.summary, body: c.intro, t: strip(c.title), k: '', l: strip(c.summary), b: strip(c.intro.join(' ')) }));
    index.push({ title: 'Usability audit toolkit', url: U.root() + 'toolkit/usability-audit.html', where: 'Tool', line: 'Review an interface against all ten heuristics and export a report.', body: [], t: 'usability audit toolkit', k: 'review heuristic evaluation severity report export findings', l: '', b: '' });
  }
  function search(q) {
    if (!index) buildIndex();
    const words = strip(q).split(/\s+/).filter(Boolean);
    const useful = words.filter((t) => !STOP.has(t));
    const terms = useful.length ? useful : words;
    if (!terms.length) return [];
    return index.map((r) => {
      let score = 0, missing = 0;
      for (const t of terms) {
        const s = (r.t.startsWith(t) ? 60 : 0) + (r.t.includes(t) ? 40 : 0) + (r.k.includes(t) ? 18 : 0) + (r.l.includes(t) ? 10 : 0) + (r.b.includes(t) ? 4 : 0);
        if (!s) missing++;
        score += s;
      }
      // Every word should count, but one odd word shouldn't hide a good match.
      if (missing > terms.length / 2 || !score) return null;
      score /= 1 + missing * 2;
      let snip = r.line;
      if (!terms.some((t) => r.t.includes(t) || r.l.includes(t))) {
        const hit = r.body.join(' ').split(/(?<=[.?!])\s+/).find((s) => terms.some((t) => strip(s).includes(t)));
        if (hit) snip = hit;
      }
      return { ...r, score, snip };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 12);
  }
  function highlight(text, q) {
    const terms = q.trim().split(/\s+/).filter((t) => t.length > 1).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!terms.length) return [text];
    return text.split(new RegExp(`(${terms.join('|')})`, 'gi')).map((s, i) => i % 2 ? h('mark', s) : s);
  }
  function searchDialog() {
    let active = -1, results = [];
    const listEl = h('div.search-results', { role: 'listbox', id: 'search-list', 'aria-label': 'Results' });
    const note = h('p.search-note', { role: 'status' });
    const input = h('input', { type: 'search', role: 'combobox', 'aria-expanded': 'false', 'aria-controls': 'search-list', 'aria-autocomplete': 'list', 'aria-label': 'Search principles', placeholder: 'Search principles', autocomplete: 'off', spellcheck: 'false' });
    const d = h('dialog.search', { 'aria-label': 'Search' },
      h('div.search-bar', icon('search'), input, h('button.tool', { type: 'button', 'aria-label': 'Close search', onclick: () => d.close() }, icon('close'))), note, listEl);
    const setActive = (i) => {
      active = i;
      [...listEl.children].forEach((o, n) => o.setAttribute('aria-selected', n === i));
      if (i >= 0) { input.setAttribute('aria-activedescendant', 'opt-' + i); listEl.children[i].scrollIntoView({ block: 'nearest' }); }
      else input.removeAttribute('aria-activedescendant');
    };
    const run = () => {
      const q = input.value;
      results = search(q);
      listEl.replaceChildren(...results.map((r, i) => h('a', { role: 'option', id: 'opt-' + i, tabindex: '-1', href: r.url, 'aria-selected': 'false' },
        h('strong', highlight(r.title, q)), h('span.where', r.where), h('span.snip', highlight(r.snip, q)))));
      input.setAttribute('aria-expanded', String(!!results.length));
      note.textContent = !q.trim() ? 'Try a principle, a pattern or a problem, such as “spacing”, “error” or “too many options”.'
        : results.length ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : `Nothing matches “${q.trim()}”. Try a shorter or more general word.`;
      setActive(results.length ? 0 : -1);
    };
    input.addEventListener('input', run);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' && results.length) { e.preventDefault(); setActive((active + 1) % results.length); }
      else if (e.key === 'ArrowUp' && results.length) { e.preventDefault(); setActive((active - 1 + results.length) % results.length); }
      else if (e.key === 'Enter' && results[active]) { e.preventDefault(); location.href = results[active].url; d.close(); }
    });
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    d.openSearch = () => { if (d.open) return; input.value = ''; run(); d.showModal(); input.focus(); };
    return d;
  }

  /* ---------- Frame ---------- */
  function frame() {
    const contents = contentsDialog(), finder = searchDialog(), bar = h('div.read-bar', { 'aria-hidden': 'true' });
    const isAudit = document.body.dataset.page === 'audit';
    const head = h('header.site-head', h('div.wrap',
      h('a.wordmark', { href: U.root() + 'index.html' }, 'The UX Playbook'),
      h('button.tool', { type: 'button', 'aria-haspopup': 'dialog', 'aria-label': 'Contents', onclick: () => { contents.fill(); contents.showModal(); } }, icon('list'), h('span.wide-only', 'Contents')),
      h('a.tool.tool-audit', { href: U.root() + 'toolkit/usability-audit.html', 'aria-label': 'Audit toolkit', 'aria-current': isAudit && 'page' }, icon('clipboard'), h('span.wide-only', 'Audit toolkit')),
      h('button.tool', { type: 'button', 'aria-haspopup': 'dialog', 'aria-label': 'Search', onclick: finder.openSearch }, icon('search'), h('span.wide-only', 'Search'), h('kbd.wide-only', { 'aria-hidden': 'true' }, '/')),
      themeButton()), bar);
    document.body.prepend(h('a.skip', { href: '#main' }, 'Skip to content'), head);
    document.body.append(
      h('footer.site-foot', h('div.wrap', h('p', 'The UX Playbook. Understand the psychology, then design with it.'),
        h('a', { href: U.root() + 'index.html#chapters' }, 'Chapters'), h('a', { href: U.root() + 'toolkit/usability-audit.html' }, 'Audit toolkit'), h('a', { href: '#main' }, 'Back to top'))),
      contents, finder);

    document.addEventListener('keydown', (e) => {
      const typing = e.target.closest('input:not([type=range]):not([type=radio]):not([type=checkbox]), textarea, select, [contenteditable]');
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey)) {
        if (document.querySelector('dialog[open]')) return;
        e.preventDefault(); finder.openSearch();
      }
    });
    let queued = false;
    const paint = () => {
      queued = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(paint); } }, { passive: true });
    addEventListener('resize', paint);
    paint();
  }

  window.Nav = { frame, search };
})();
