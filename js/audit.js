/* Usability audit toolkit: rate ten heuristics, log findings, export a report. Saved in localStorage. */
(function () {
  'use strict';
  const { h, icon, btn } = U;
  const KEY = 'audit';
  const STATUS = { pass: ['Passed', 'check'], improve: ['Needs improvement', 'warn'], fail: ['Failed', 'cross'] };
  const SEV = ['Critical', 'Major', 'Minor'];
  const SEV_HELP = { Critical: 'Stops people completing the task, or causes real harm. Fix before release.', Major: 'Causes delay, errors or frustration for many people. Fix soon.', Minor: 'A small annoyance or a cosmetic problem. Fix when convenient.' };
  const blank = () => ({ meta: { product: '', scope: '', reviewer: '', date: new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10) }, items: {} });

  /** Accept only the shape we understand, whether it comes from storage or an imported file. */
  function clean(raw) {
    const out = blank(), str = (v) => typeof v === 'string' ? v.slice(0, 5000) : '';
    if (!raw || typeof raw !== 'object') return out;
    Object.keys(out.meta).forEach((k) => { if (raw.meta && typeof raw.meta[k] === 'string') out.meta[k] = str(raw.meta[k]); });
    UXP.heuristics.forEach(({ id }) => {
      const it = raw.items && raw.items[id]; if (!it || typeof it !== 'object') return;
      out.items[id] = { status: STATUS[it.status] ? it.status : null, notes: str(it.notes),
        findings: (Array.isArray(it.findings) ? it.findings : []).filter((f) => f && typeof f === 'object').map((f) => ({ observation: str(f.observation), where: str(f.where), severity: SEV.includes(f.severity) ? f.severity : 'Major', recommendation: str(f.recommendation) })) };
    });
    return out;
  }

  let data, current, main;
  const item = (id) => data.items[id] || (data.items[id] = { status: null, notes: '', findings: [] });
  const saveNote = h('span.small.muted', { role: 'status' });
  let timer;
  function save() {
    const ok = Store.set(KEY, data);
    clearTimeout(timer);
    timer = setTimeout(() => { saveNote.textContent = ok ? 'Saved in this browser' : 'Couldn’t save. Export a copy before you leave.'; }, 400);
    drawSummary();
  }
  const rated = () => UXP.heuristics.filter((x) => data.items[x.id] && data.items[x.id].status);
  const findings = () => UXP.heuristics.flatMap((x) => ((data.items[x.id] || {}).findings || []).map((f) => ({ ...f, h: x })));
  const badge = (s) => h('span.badge.' + (s || 'none'), s ? icon(STATUS[s][1]) : '', s ? STATUS[s][0] : 'Not rated');

  /* ---------- Summary strip ---------- */
  const strip = h('div.a-strip');
  function drawSummary() {
    const n = rated().length, pc = n * 10, f = findings(), c = (s) => rated().filter((x) => data.items[x.id].status === s).length;
    strip.replaceChildren(
      h('div.a-progress', h('p', h('strong', pc + '% complete'), h('span.muted', `, ${n} of 10 rated`)),
        h('div.a-segs', { role: 'progressbar', 'aria-valuenow': pc, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': 'Audit completion' }, UXP.heuristics.map((x) => h('i.' + ((data.items[x.id] || {}).status || 'none'))))),
      h('dl.a-counts', [['Passed', c('pass')], ['Needs improvement', c('improve')], ['Failed', c('fail')], ...SEV.map((s) => [s + ' findings', f.filter((x) => x.severity === s).length])].map(([k, v]) => h('div', h('dt', k), h('dd', v)))));
    navEl.querySelectorAll('button').forEach((b) => { const id = b.dataset.id, it = data.items[id] || {}, k = (it.findings || []).length;
      b.querySelector('.st').replaceChildren(badge(it.status), k ? h('span', `${k} ${k === 1 ? 'finding' : 'findings'}`) : ''); b.toggleAttribute('aria-current', false); if (id === current) b.setAttribute('aria-current', 'true'); });
  }

  /* ---------- Review ---------- */
  const navEl = h('ol.a-nav');
  const panel = h('section.a-panel', { 'aria-label': 'Selected heuristic' });
  function select(id, focus) {
    current = id;
    try { history.replaceState(null, '', '#' + id); } catch (e) { /* not available in some embeds */ }
    drawPanel(); drawSummary();
    if (focus) { panel.querySelector('h2').focus({ preventScroll: true }); if (panel.getBoundingClientRect().top < 60 || panel.getBoundingClientRect().top > innerHeight * .6) panel.scrollIntoView(); }
  }
  function drawPanel() {
    const x = U.find(current), it = item(current), i = UXP.heuristics.indexOf(x);
    const listEl = h('div.a-findings');
    const text = (label, obj, key, multi, ph) => h('label.field', h('span', label), (() => { const e = h(multi ? 'textarea.input' : 'input.input', { placeholder: ph }); e.value = obj[key]; e.addEventListener('input', () => { obj[key] = e.value; save(); }); return e; })());
    const drawFindings = (focus) => {
      listEl.replaceChildren(...it.findings.map((f, n) => {
        const hint = h('p.small.muted', SEV_HELP[f.severity]);
        return h('fieldset.a-finding', h('legend', `Finding ${n + 1}`),
          text('What did you observe?', f, 'observation', true, 'After pressing Pay, nothing changes for three seconds.'),
          text('Where?', f, 'where', false, 'Checkout, step 3'),
          h('div', U.seg({ label: 'Severity', options: SEV.map((s) => [s, s]), value: f.severity, onchange: (v) => { f.severity = v; hint.textContent = SEV_HELP[v]; save(); } }), hint),
          text('What do you recommend?', f, 'recommendation', true, 'Change the button to “Paying…” straight away and disable it.'),
          h('div.row', btn('Remove finding', () => { const gone = it.findings.splice(n, 1)[0]; save(); drawFindings(); const u = btn('Undo', () => { it.findings.splice(n, 0, gone); save(); drawFindings(); undo.replaceChildren(); }); undo.replaceChildren(h('span', 'Finding removed.'), u); u.focus(); }, 'danger')));
      }));
      if (focus) listEl.lastChild.querySelector('textarea').focus();
    };
    const undo = h('div.undo', { role: 'status' });
    drawFindings();
    panel.replaceChildren(
      h('h2', { tabindex: '-1' }, `${x.n}. ${x.title}`),
      h('p.lead', x.line),
      h('details.fold', { open: true }, h('summary', 'What to check', icon('plus')), h('div', h('ul.ticks', x.spot.map((t) => h('li', icon('search'), t))), h('p', { style: 'margin-top:1rem' }, h('a', { href: U.url(x) }, 'Read the full explanation')))),
      h('div.a-rate', U.seg({ label: 'Result', options: Object.entries(STATUS).map(([k, v]) => [k, v[0]]), value: it.status, onchange: (v) => { it.status = v; if (v !== 'pass' && !it.findings.length) nudge.textContent = 'Add at least one finding, so the team knows what to change.'; else nudge.textContent = ''; save(); } }),
        btn('Clear rating', () => { it.status = null; save(); drawPanel(); panel.querySelector('.a-rate input').focus(); })),
      h('div', h('h3', 'Findings'), listEl, undo, btn([icon('plus'), 'Add a finding'], () => { it.findings.push({ observation: '', where: '', severity: 'Major', recommendation: '' }); nudge.textContent = ''; undo.replaceChildren(); save(); drawFindings(true); })),
      text('General observations', it, 'notes', true, 'Anything worth noting, including what works well.'),
      h('div.row.a-next', i > 0 && btn('Previous', () => select(UXP.heuristics[i - 1].id, true)), i < 9 ? btn('Next heuristic', () => select(UXP.heuristics[i + 1].id, true), 'primary') : btn('See the report', () => setView('report', true), 'primary')));
    const nudge = h('p.small', { role: 'status', style: 'color:var(--orange-text)' });
    panel.querySelector('.a-rate').append(nudge);
  }

  /* ---------- Report ---------- */
  const report = h('div.a-report');
  const verdict = () => { const n = rated().length, f = findings(), k = f.filter((x) => x.severity === 'Critical').length, fails = rated().filter((x) => data.items[x.id].status === 'fail').length;
    return !n ? 'Nothing has been rated yet. Go back to the review and start with any heuristic.' : (n < 10 ? `This is a partial audit: ${10 - n} of 10 heuristics haven’t been rated. ` : '') + (k ? `${k} critical ${k === 1 ? 'finding needs' : 'findings need'} attention before anything else.` : fails ? `No critical findings, but ${fails} ${fails === 1 ? 'heuristic' : 'heuristics'} failed.` : f.length ? 'No critical findings and nothing failed outright. The findings below are refinements.' : 'No problems recorded so far.'); };
  const ranked = () => findings().sort((a, b) => SEV.indexOf(a.severity) - SEV.indexOf(b.severity));
  function drawReport() {
    const m = data.meta, f = ranked(), noted = UXP.heuristics.filter((x) => (data.items[x.id] || {}).notes);
    report.replaceChildren(
      h('h2', { tabindex: '-1' }, m.product ? `Usability audit: ${m.product}` : 'Usability audit'),
      h('p.muted', [m.scope && `Scope: ${m.scope}`, m.reviewer && `Reviewer: ${m.reviewer}`, m.date && `Date: ${m.date}`].filter(Boolean).join('. ')),
      h('p.lead', { style: 'margin-top:1rem' }, verdict()),
      h('div.row.no-print', { style: 'margin-block:var(--s3)' }, btn('Download report (Markdown)', () => download('md', 'text/markdown', markdown()), 'primary'), btn('Findings (CSV)', () => download('csv', 'text/csv', csv())), btn('Print or save as PDF', () => print())),
      h('h3', 'Findings, most severe first'),
      f.length ? h('ol.a-ranked', f.map((x) => h('li', h('span.sev.' + x.severity.toLowerCase(), x.severity), h('div', h('p', h('strong', x.observation || 'No description yet')), h('p.small.muted', `${x.h.n}. ${U.name(x.h)}`, x.where && `, ${x.where}`), x.recommendation && h('p', 'Recommendation: ', x.recommendation))))) : h('p.muted', { style: 'margin-top:.5rem' }, 'No findings recorded yet.'),
      h('h3', { style: 'margin-top:var(--s5)' }, 'Results by heuristic'),
      h('ul.a-results', UXP.heuristics.map((x) => h('li', h('span', `${x.n}. ${U.name(x)}`), badge((data.items[x.id] || {}).status)))),
      !noted.length ? '' : h('div', h('h3', { style: 'margin-top:var(--s5)' }, 'General observations'), noted.map((x) => h('p', { style: 'margin-top:.75rem' }, h('strong', U.name(x) + '. '), data.items[x.id].notes))));
  }
  function markdown() {
    const m = data.meta, esc = (s) => s.replace(/\s*\n\s*/g, ' ').trim(), L = [`# Usability audit${m.product ? ': ' + esc(m.product) : ''}`, ''];
    [['Scope', m.scope], ['Reviewer', m.reviewer], ['Date', m.date]].forEach(([k, v]) => v && L.push(`- ${k}: ${esc(v)}`));
    L.push(`- Completion: ${rated().length} of 10 heuristics rated`, '', verdict(), '', '## Findings', '');
    const f = ranked(); if (!f.length) L.push('No findings recorded.');
    f.forEach((x, i) => { L.push(`### ${i + 1}. ${esc(x.observation) || 'No description'}`, '', `- Severity: ${x.severity}`, `- Heuristic: ${x.h.n}. ${x.h.title}`); if (x.where) L.push(`- Where: ${esc(x.where)}`); if (x.recommendation) L.push(`- Recommendation: ${esc(x.recommendation)}`); L.push(''); });
    L.push('', '## Results by heuristic', '', '| Heuristic | Result | Findings | Observations |', '| --- | --- | --- | --- |');
    UXP.heuristics.forEach((x) => { const it = data.items[x.id] || {}; L.push(`| ${x.n}. ${x.title} | ${it.status ? STATUS[it.status][0] : 'Not rated'} | ${(it.findings || []).length} | ${esc(it.notes || '').replace(/\|/g, '\\|')} |`); });
    return L.join('\n') + '\n';
  }
  function csv() {
    // A leading apostrophe stops spreadsheets running text as a formula.
    const q = (s) => { s = String(s); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
    return '\ufeff' + [['Severity', 'Heuristic', 'Where', 'Observation', 'Recommendation'], ...ranked().map((x) => [x.severity, `${x.h.n}. ${x.h.title}`, x.where, x.observation, x.recommendation])].map((r) => r.map(q).join(',')).join('\r\n');
  }
  function download(ext, type, text) {
    const slug = data.meta.product.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'usability';
    const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' })), download: `${slug}-audit.${ext}` });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  /* ---------- Frame ---------- */
  let review, viewSeg;
  function setView(v, focus) {
    review.hidden = v !== 'review'; report.hidden = v !== 'report';
    if (v === 'report') drawReport();
    viewSeg.querySelectorAll('input').forEach((i) => { i.checked = i.value === v; });
    if (focus) { report.querySelector('h2').focus({ preventScroll: true }); viewSeg.scrollIntoView(); }
  }
  function render(root) {
    main = root;
    data = clean(Store.get(KEY, null));
    const wanted = location.hash.slice(1);
    current = UXP.heuristics.some((x) => x.id === wanted) ? wanted : (UXP.heuristics.find((x) => !(data.items[x.id] || {}).status) || UXP.heuristics[0]).id;
    const file = h('input', { type: 'file', accept: '.json,application/json', class: 'sr', tabindex: '-1', 'aria-hidden': 'true', onchange: async () => {
      const f = file.files[0]; if (!f) return;
      try { const raw = JSON.parse(await f.text()); if (!raw || !raw.items) throw 0; data = clean(raw); save(); rebuild(); saveNote.textContent = `Loaded ${f.name}`; }
      catch (e) { clearTimeout(timer); saveNote.textContent = `${f.name} isn’t an audit file. Choose a .json file saved from this toolkit.`; }
      file.value = ''; } });
    const wipe = btn('Start a new audit', () => {
      if (!wipe.dataset.sure) { wipe.dataset.sure = 1; wipe.textContent = 'This clears everything. Press again to confirm'; setTimeout(() => { delete wipe.dataset.sure; wipe.textContent = 'Start a new audit'; }, 5000); return; }
      delete wipe.dataset.sure; wipe.textContent = 'Start a new audit'; data = blank(); current = UXP.heuristics[0].id; save(); rebuild(); }, 'danger');
    const metaBox = h('div.a-meta');
    const rebuild = () => {
      const f = (label, key, type, ph) => h('label.field', h('span', label), h('input.input', { type: type || 'text', placeholder: ph, value: data.meta[key], oninput: (e) => { data.meta[key] = e.target.value; save(); } }));
      metaBox.replaceChildren(f('Product', 'product', 'text', 'Fernhill shop'), f('What you’re reviewing', 'scope', 'text', 'Checkout on mobile'), f('Reviewer', 'reviewer'), f('Date', 'date', 'date'));
      drawPanel(); drawSummary(); if (!report.hidden) drawReport();
    };
    navEl.append(...UXP.heuristics.map((x) => h('li', h('button', { type: 'button', 'data-id': x.id, onclick: () => select(x.id, true) }, h('span.n', x.n), h('span.t', U.name(x)), h('span.st')))));
    review = h('div.a-review', h('nav', { 'aria-label': 'Heuristics' }, navEl), panel);
    viewSeg = h('div', U.seg({ label: 'View', hideLabel: true, options: [['review', 'Review'], ['report', 'Report']], value: 'review', onchange: (v) => setView(v) }));
    report.hidden = true;
    main.append(h('div.wrap.audit',
      h('header.a-head.no-print', h('h1', 'Usability audit'), h('p.lead', 'Work through the ten heuristics, record what you find, and leave with a ranked report.')),
      h('div.no-print', metaBox), h('div.a-sticky.no-print', strip),
      h('div.a-tools.no-print', viewSeg, saveNote, h('div.row', btn('Save a copy (JSON)', () => download('json', 'application/json', JSON.stringify(data, null, 2))), btn('Open a copy', () => file.click()), file, wipe)),
      review, report));
    rebuild();
  }
  window.Audit = { render, clean };
})();
