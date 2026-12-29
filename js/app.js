/* Page renderers. Each HTML file is a thin shell naming the page and the content it shows. */
(function () {
  'use strict';
  const { h, icon } = U;
  const para = (a) => a.map((t) => h('p', t));
  const main = document.getElementById('main');
  const state = (id) => h('span.state', Progress.mark(id), Progress.label(id));

  /* ================= Home ================= */
  function dotField() {
    const N = 48, NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 700 430');
    svg.setAttribute('role', 'img');
    svg.innerHTML = '<g class="regions"><rect x="8" y="22" width="250" height="386" rx="4" fill="none" stroke="var(--orange)" stroke-width="2.5"/><rect x="354" y="22" width="338" height="386" rx="4" fill="none" stroke="var(--orange)" stroke-width="2.5"/></g>';
    const regions = svg.firstChild;
    const dots = Array.from({ length: N }, () => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 11); svg.append(c); return c; });
    const grid = (i) => [45 + (i % 8) * 87, 50 + Math.floor(i / 8) * 66];
    const modes = {
      proximity: ['Proximity', 'Now they are three groups. All that changed is the space between them.', (i) => { const c = i % 8, r = Math.floor(i / 8), g = c < 2 ? 0 : c < 5 ? 1 : 2; return [30 + c * 52 + g * 135, 60 + r * 62]; }],
      similarity: ['Similarity', 'An even grid again, but the orange dots now belong to each other.', grid, (i) => { const c = i % 8, r = Math.floor(i / 8); return (r + c) % 7 === 2 || r + c === 3 || r - c === -3; }],
      continuity: ['Continuity', 'Two lines crossing. Nobody sees two bent lines that happen to touch.', (i) => { const t = (i % 24) / 23; return [20 + t * 660, i < 24 ? 390 - 350 * t * t : 40 + 350 * Math.pow(t, .8)]; }, (i) => i >= 24],
      closure: ['Closure', 'A circle and a square. Neither one is complete.', (i) => { if (i < 24) { const a = (i / 23) * Math.PI * 1.62 - .4; return [175 + 150 * Math.cos(a), 215 + 150 * Math.sin(a)]; }
        const k = i - 24, side = Math.floor(k / 6), t = (k % 6) * 44; return [[400 + t, 65], [680, 85 + t], [660 - t, 365], [400, 345 - t]][side]; }],
      region: ['Common region', 'The spacing is even, yet a boundary is enough to make two sets.', grid]
    };
    const say = h('p.say.muted', { 'aria-live': 'polite' });
    const show = (key) => {
      const [name, text, pos, hot] = modes[key];
      dots.forEach((d, i) => {
        const [x, y] = pos(i);
        d.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        d.style.transitionDelay = U.calm() ? '0s' : (i % 12) * 12 + 'ms';
        d.style.fill = hot && hot(i) ? 'var(--orange)' : 'var(--blue)';
      });
      regions.style.opacity = key === 'region' ? 1 : 0;
      svg.setAttribute('aria-label', `Forty-eight dots arranged to show ${name.toLowerCase()}.`);
      say.textContent = text;
    };
    show('proximity');
    return h('figure.dotfield', svg, h('figcaption',
      U.seg({ label: 'The same forty-eight dots, arranged by', options: Object.entries(modes).map(([k, m]) => [k, m[0]]), value: 'proximity', onchange: show }), say));
  }

  function renderHome() {
    const last = U.find(Progress.last());
    const feat = UXP.featured.map(U.find);
    main.append(
      h('section.hero', h('div.wrap',
        h('div.grid.hero-grid',
          h('h1', 'The UX Playbook'),
          h('div.hero-copy',
            h('p.lead', 'Good interfaces feel obvious because someone understood how people see, decide and remember. This is a working guide to that understanding: twenty principles, ten heuristics, and something to try on every page.'),
            h('a.btn.primary', { href: '#chapters' }, 'Explore the principles')),
          dotField()))),

      h('section.section.why', h('div.wrap',
        h('div.grid', h('h2', 'You already use these. Knowing them lets you choose.'),
          h('div.why-main.prose',
            h('p', 'Most designers can feel when a screen is wrong. Fewer can say why, and fewer still can say it in a way that settles an argument. Principles give you the words: the button is far from the field, the list has no beginning or end, the wait has no explanation.'),
            h('p', 'They aren’t laws in the way gravity is. They describe tendencies, some better supported than others, and each has situations where it doesn’t apply. This playbook tells you about those, too.'))),
        h('div.grid.how',
          h('div', h('h3', 'How to use it'),
            h('ul', h('li', 'Read a chapter in order when you want the full picture. Each builds on the one before it.'),
              h('li', 'Search when you’re stuck. Type the problem, not the theory.'),
              h('li', 'Try the demonstration before reading the explanation. It sticks better.'),
              h('li', 'Take the audit toolkit to something you’re working on this week.'))),
          h('div', h('h3', 'Who it’s for'),
            h('ul', h('li', 'UX and product designers who want reasons to go with their instincts.'),
              h('li', 'UI developers who make a hundred small design decisions a day, often alone.'),
              h('li', 'Researchers, writers and product managers who review work and want to be specific.')))))),

      h('section.toc-chapters', { id: 'chapters' }, h('div.wrap',
        h('h2', { style: 'padding-block:var(--s5) var(--s3)' }, 'Six chapters'),
        UXP.chapters.map((c) => { const n = U.items(c).length, done = U.items(c).filter((p) => Progress.isDone(p.id)).length, noun = c.number === 6 ? 'heuristic' : 'principle';
          return h('a.toc-row', { href: U.chapterUrl(c) }, h('span.n', { 'aria-hidden': 'true' }, c.number),
            h('h3', h('span.sr', `Chapter ${c.number}: `), c.title),
            h('div', h('p', c.summary), h('p.meta', h('span', `${n} ${noun}${n > 1 ? 's' : ''}`), h('span', done ? `${done} completed` : Progress.chapterVisited(c.id) ? 'Visited' : '')))); }))),

      h('section.section', { 'aria-labelledby': 'feat' }, h('div.wrap',
        h('h2.sr', { id: 'feat' }, 'Featured principles'),
        h('div.feature', Figures.el(feat[0].id), h('div.txt', h('h3', h('a', { href: U.url(feat[0]) }, feat[0].title)), h('p.lead', feat[0].line), h('p', feat[0].what[0]))),
        h('div.feature.type', h('div.txt', h('h3.sr', feat[1].title), h('a.big', { href: U.url(feat[1]) }, feat[1].line),
          h('div.under', h('p', h('strong', feat[1].title + '. '), feat[1].why[0]), h('p', feat[1].why[1])))),
        h('div.feature.flip', Figures.el(feat[2].id), h('div.txt', h('h3', h('a', { href: U.url(feat[2]) }, feat[2].title)), h('p.lead', 'There is no triangle in this picture.'), h('p', feat[2].what[1]))),
        h('div.feature.type', h('div.txt', h('h3.sr', feat[3].title), h('a.big', { href: U.url(feat[3]) }, feat[3].line),
          h('div.under', h('p', h('strong', feat[3].title + '. '), feat[3].what[0]), h('p', feat[3].why[0])))))),
      progressSection(last),
      h('section.section.band.closing', h('div.wrap',
        h('h2.sr', 'Apply it'),
        h('p.lead', 'Pick one principle and use it on something real before the end of the day. That is worth more than reading all thirty.'),
        h('ul.plain', h('li', h('h3', 'In a review'), h('p', 'Name the principle and the element. “These two gaps are equal, so the label belongs to neither field.”')),
          h('li', h('h3', 'In a sketch'), h('p', 'Write the one thing people should notice at the top of the page, and design the rest around it.')),
          h('li', h('h3', 'In a release'), h('p', 'Spend an hour with the audit toolkit and rank what you find by how much it hurts.'))),
        h('a.btn.primary', { href: 'toolkit/usability-audit.html' }, 'Open the audit toolkit'))));
  }

  function progressSection(last) {
    const sec = h('section.section.progress-sec', { id: 'progress', style: 'border-top:1px solid var(--ink)' });
    const draw = () => {
      const n = Progress.count(), ch = UXP.chapters.filter((c) => Progress.chapterVisited(c.id)).length;
      const go = U.find(Progress.last()) || UXP.principles[0];
      const resetBtn = U.btn('Clear progress', () => {
        if (resetBtn.dataset.sure) { Progress.reset(); draw(); sec.querySelector('h2').focus(); return; }
        resetBtn.dataset.sure = '1'; resetBtn.textContent = 'Clear all progress? Press again to confirm';
        setTimeout(() => { if (resetBtn.isConnected) { delete resetBtn.dataset.sure; resetBtn.textContent = 'Clear progress'; } }, 5000);
      });
      sec.replaceChildren(h('div.wrap',
        h('h2', { tabindex: '-1' }, n.done === n.total ? 'You’ve finished the playbook' : n.done ? `${n.done} of ${n.total} completed` : 'Your progress'),
        h('p.prose', { style: 'margin-top:1rem' }, n.visited ? `You’ve opened ${n.visited} of ${n.total} pages and ${ch} of 6 chapters. This is kept in your browser and nowhere else.` : 'Nothing opened yet. Pages you visit fill in here, and you can mark the ones you’ve understood as completed. It’s kept in your browser and nowhere else.'),
        h('ul.progress-map', UXP.chapters.map((c) => h('li', h('a', { href: U.chapterUrl(c), style: 'color:var(--ink)' }, c.title),
          h('div.pips', U.items(c).map((p) => h('a.pip', { href: U.url(p), title: U.name(p), 'aria-label': `${U.name(p)}, ${Progress.label(p.id).toLowerCase()}` }, Progress.mark(p.id))))))),
        h('p.legend', h('span', h('span.mark.new'), 'Not started'), h('span', h('span.mark.visited'), 'Visited'), h('span', h('span.mark.done'), 'Completed')),
        h('div.finish', h('a.btn.primary', { href: U.url(go) }, Progress.last() ? `Continue with ${U.name(go)}` : `Start with ${U.name(go)}`), n.visited > 0 && resetBtn)));
    };
    draw();
    return sec;
  }

  /* ================= Chapter ================= */
  function renderChapter(id) {
    const c = UXP.chapters.find((x) => x.id === id), items = U.items(c);
    Progress.visitChapter(id);
    const card = (p, H) => h('a.c-item', { href: U.url(p) }, Figures.el(p.id), h('div', h(H || 'h2', p.title), h('p', p.line), state(p.id)));
    const layouts = {
      spread: () => h('div.band', h('div.wrap.c-spread', items.map((p) => { const a = h('a.c-item', { href: U.url(p) }, h('div', h('h2', p.title), h('p', p.line), state(p.id)), Figures.el(p.id)); return a; }))),
      stagger: () => h('ul.wrap.c-stagger', items.map((p) => h('li', card(p)))),
      plates: () => h('div.wrap.c-plates', h('h2', 'The Gestalt principles'),
        h('ul.plates', items.filter((p) => p.group).map((p) => h('li', card(p, 'h3')))),
        h('h2', { style: 'margin-top:var(--s6)' }, 'Preference, attention and restraint'), ledger(items.filter((p) => !p.group), 'h3')),
      ledger: () => h('div.wrap', ledger(items)),
      facing: () => h('ul.c-facing', items.map((p, i) => h('li', { class: i ? 'band' : '' }, card(p)))),
      index: () => h('div.wrap.c-index', items.map((p) => h('details', { id: p.id },
        h('summary', h('span.n', { 'aria-hidden': 'true' }, p.n), h('h2', p.title), icon('plus')),
        h('div.inner', h('div.stack', h('p', p.line), h('p', h('a', { href: U.url(p) }, 'Read and try it'), h('a', { href: U.root() + 'toolkit/usability-audit.html#' + p.id }, 'Audit this')), state(p.id)),
          h('div.stack', h('p', h('strong', 'Good: '), p.good), h('p', h('strong', 'Bad: '), p.bad))))))
    };
    const ledger = (list, H) => h('ul.c-ledger', list.map((p) => h('li', h('a.c-item', { href: U.url(p) }, Figures.el(p.id), h('div', h(H || 'h2', p.title), state(p.id)), h('p', p.line)))));
    const i = UXP.chapters.indexOf(c);
    main.append(
      h('header.wrap.c-hero', h('p.crumb', h('a', { href: U.root() + 'index.html#chapters' }, `Chapter ${c.number} of 6`)), h('h1', c.title)),
      h('div.wrap', h('div.grid.c-intro', h('div.prose', h('p.lead', c.intro[0]), h('p', c.intro[1])),
        h('aside', h('h2', { style: 'font:500 1rem/1.3 var(--sans)' }, 'The question to ask'), h('p', c.question)))),
      layouts[c.layout](),
      id === 'usability-heuristics' && h('section.section.band.tool-cta', h('div.wrap', h('div.grid', h('h2', 'Now use them on something real'),
        h('div', h('p', 'The audit toolkit walks through all ten, records findings with a severity, and turns them into a report you can share.'), h('a.btn.primary', { href: U.root() + 'toolkit/usability-audit.html', style: 'margin-top:1.5rem' }, 'Start an audit'))))) || '',
      pager(i > 0 && [U.chapterUrl(UXP.chapters[i - 1]), 'Previous chapter', UXP.chapters[i - 1].title], i < 5 ? [U.chapterUrl(UXP.chapters[i + 1]), 'Next chapter', UXP.chapters[i + 1].title] : [U.root() + 'toolkit/usability-audit.html', 'Next', 'Usability audit toolkit']));
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target && target.tagName === 'DETAILS') target.open = true;
  }

  const pager = (prev, next) => h('nav.wrap', { 'aria-label': 'Previous and next' }, h('div.pager',
    prev && h('a.prev', { href: prev[0], rel: 'prev' }, h('span', prev[1]), h('strong', prev[2])),
    next && h('a.next', { href: next[0], rel: 'next' }, h('span', next[1]), h('strong', next[2]))));

  /* ================= Principle and heuristic pages ================= */
  const block = (id, title, ...kids) => { const s = h('section.block', { id, 'aria-labelledby': id + '-h' }, h('h2', { id: id + '-h' }, title), kids); s.dataset.toc = title; return s; };
  const versus = (good, bad) => h('div.versus',
    h('div.yes', h('p.verdict', icon('check'), 'Works'), good), h('div.no', h('p.verdict', icon('cross'), 'Doesn’t work'), bad));
  const ticks = (list) => h('ul.ticks', list.map((t) => h('li', icon('check'), t)));

  function demoSection(p) {
    const d = Demos[p.demo];
    const stage = h('div.demo-body');
    const s = h('section.demo', { id: 'try', 'aria-labelledby': 'try-h' }, h('div.wrap',
      h('div.demo-head', h('h2', { id: 'try-h' }, d.title), h('p', d.intro)), stage));
    s.dataset.toc = 'Try it';
    d.mount(stage);
    return s;
  }

  function sideNav(sections, again) {
    const links = sections.map((s) => h('a', { href: '#' + s.id }, s.dataset.toc));
    const nav = h('nav', { 'aria-label': again ? 'On this page, repeated' : 'On this page' }, matchMedia('(max-width: 640px)').matches
      ? h('details.fold', h('summary', 'On this page', icon('plus')), h('ol.toc', links.map((a) => h('li', a))))
      : h('ol.toc', links.map((a) => h('li', a))));
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.toggleAttribute('aria-current', false));
      const a = links[sections.indexOf(e.target)]; if (a) a.setAttribute('aria-current', 'true');
    }), { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach((s) => io.observe(s));
    return h('div.side', { class: again ? 'again' : '' }, nav);
  }

  function closing(p) {
    const status = h('span.muted', { role: 'status' });
    const b = U.btn('', () => { const done = Progress.toggle(p.id); paint(); status.textContent = done ? (() => { const n = Progress.count(); return `${n.done} of ${n.total} completed.`; })() : 'Removed from completed.'; }, 'primary');
    const paint = () => { const done = Progress.isDone(p.id); b.replaceChildren(...(done ? [icon('check'), 'Completed'] : ['Mark as completed'])); b.setAttribute('aria-pressed', done); };
    paint();
    const all = U.all(), i = all.indexOf(p), a = all[i - 1], z = all[i + 1];
    const link = (x, label) => x && [U.url(x), label, U.name(x)];
    return [
      h('section.section.band.takeaways', { id: 'takeaways', 'aria-labelledby': 'tk' }, h('div.wrap', h('h2', { id: 'tk' }, 'Key takeaways'), h('ol.plain', p.takeaways.map((t) => h('li', t))), h('div.finish', b, status))),
      h('section.section', { 'aria-labelledby': 'rel' }, h('div.wrap', h('h2', { id: 'rel' }, 'Related principles'),
        h('ul.related-list', p.related.map(U.find).map((r) => h('li', h('a', { href: U.url(r) }, h('strong', U.name(r)), h('span', r.line))))))),
      pager(link(a, 'Previous'), z ? link(z, 'Next') : [U.root() + 'toolkit/usability-audit.html', 'Next', 'Usability audit toolkit'])
    ];
  }

  function crumb(p) { const c = U.chapterOf(p); return h('p.crumb', h('a', { href: U.chapterUrl(c) }, `Chapter ${c.number}: ${c.title}`)); }

  function renderPrinciple(p) {
    const head = {
      split: () => h('header.p-hero.split', h('div.wrap', h('div.grid', h('div.head', crumb(p), h('h1', p.title), h('p.line', p.line)), Figures.el(p.id)))),
      wide: () => h('header.p-hero.wide', h('div.wrap', crumb(p), h('h1', p.title), h('div.grid.low', Figures.el(p.id), h('p.line', p.line)))),
      dark: () => h('header.p-hero.dark.band', h('div.wrap', h('div.grid', Figures.el(p.id), h('div.head', crumb(p), h('h1', p.title), h('p.line', p.line)))))
    }[p.layout]();

    const exClass = { split: 'ex-ledger', wide: 'ex-lead', dark: 'ex-cols' }[p.layout];
    const demo = demoSection(p);
    const what = block('what', 'What is it?', h('div.prose', para(p.what)));
    what.classList.add('opening');
    const why = block('why', 'Why does it matter?', h('div.prose', para(p.why)));
    const psych = block('psychology', 'The psychology behind it', h('div.prose', para(p.psychology)));
    const beh = block('behaviour', 'How it changes what people do', h('div.prose', para(p.behaviour)));
    const ex = block('examples', 'In real products', h('ul.' + exClass, p.examples.map((e) => h('li', h('h3', e.name), h('p', e.text)))));
    const vs = block('good-bad', 'Done well, done badly', versus([h('h3', p.good.title), h('p', p.good.text)], [h('h3', p.bad.title), h('p', p.bad.text)]));
    const apply = block('apply', 'Using it in your interface', h('ul.moves', p.apply.map((a) => h('li', h('h3', a.t), h('p', a.d)))));
    const wrong = block('mistakes', 'Common mistakes', p.mistakes.map((m, i) => h('details.fold', { open: i === 0 }, h('summary', m.m, icon('plus')), h('div', h('p', m.f)))));
    const best = block('best', 'Best practices', ticks(p.best));
    const limits = block('limits', 'When it might not apply', h('div.prose', para(p.limits)));
    limits.classList.add('limits');
    const src = block('sources', 'Sources', h('ul.sources', { role: 'list' }, p.source.map((s) => h('li', s))));

    const first = p.demoFirst ? [] : [what, why, psych, beh];
    const second = (p.demoFirst ? [what, why, psych, beh] : []).concat([ex, vs, apply, wrong, best, limits, src]);
    const order = p.demoFirst ? [demo, ...second] : [...first, demo, ...second];
    // With the demo in the middle the page has two text columns, each with its own margin navigation.
    const column = (blocks, again) => h('div.wrap', h('div.grid.p-body', sideNav(order, again), h('div.main-col', blocks)));
    main.append(head, ...(p.demoFirst ? [demo, column(second)] : [column(first), demo, column(second, true)]), ...closing(p));
  }

  function renderHeuristic(p) {
    const means = block('means', 'What it means', h('div.prose', para(p.means)));
    means.classList.add('opening');
    const secs = [means,
      block('matters', 'Why it matters', h('div.prose', para(p.matters)))];
    const rest = [
      block('good-bad', 'A good example and a bad one', versus(h('p', { style: 'margin-top:.5rem' }, p.good), h('p', { style: 'margin-top:.5rem' }, p.bad))),
      block('spot', 'How to spot violations', h('ul.ticks', p.spot.map((t) => h('li', icon('search'), t)))),
      block('fix', 'How to fix them', ticks(p.fix),
        h('p', { style: 'margin-top:var(--s4)' }, h('a.btn', { href: U.root() + 'toolkit/usability-audit.html#' + p.id }, icon('clipboard'), 'Audit your product for this')))];
    const demo = demoSection(p);
    const order = [...secs, demo, ...rest];
    const col = (b, again) => h('div.wrap', h('div.grid.p-body', sideNav(order, again), h('div.main-col', b)));
    main.append(
      h('header.p-hero.num', h('div.wrap', h('div.grid', h('div.numeral', { 'aria-hidden': 'true' }, p.n), h('div.head', crumb(p), h('h1', h('span.sr', `Heuristic ${p.n}: `), p.title), h('p.line', p.line))))),
      col(secs), demo, col(rest, true), ...closing(p));
  }

  /* ================= Start ================= */
  function reveal() {
    if (U.calm() || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    main.querySelectorAll('.fig').forEach((f) => { if (f.getBoundingClientRect().top > innerHeight) { f.classList.add('js-reveal'); io.observe(f); } });
  }

  const { page, id } = document.body.dataset;
  main.replaceChildren();
  Nav.frame();
  if (page === 'home') renderHome();
  if (page === 'chapter') renderChapter(id);
  if (page === 'law') { const p = U.find(id); Progress.visit(id); Progress.visitChapter(U.chapterOf(p).id); (p.n ? renderHeuristic : renderPrinciple)(p); }
  if (page === 'audit') Audit.render(main);
  reveal();
  // Content is rendered after load, so honour deep links once it exists.
  if (location.hash.length > 1) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) requestAnimationFrame(() => t.scrollIntoView()); }
})();
