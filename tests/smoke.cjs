/* Browser checks for every page. Needs Playwright: npm i -D playwright && npx playwright install chromium
   Run: node tests/smoke.cjs */
const { chromium } = require('playwright');
const { readdirSync, readFileSync } = require('node:fs');
const { createServer } = require('node:http');
const { join, extname, normalize } = require('node:path');

const root = join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff': 'font/woff' };
// Served over http because Chromium does not store localStorage reliably for file:// pages.
const server = createServer((req, res) => {
  const f = join(root, normalize(new URL(req.url, 'http://x').pathname));
  try { const body = readFileSync(f); res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream' }); res.end(body); } catch (e) { res.writeHead(404); res.end(); }
});
let base;
const url = (p) => base + p;
const pages = ['index.html', ...['chapters', 'laws', 'toolkit'].flatMap((d) => readdirSync(join(root, d)).map((f) => `${d}/${f}`))];
let failed = 0;
const check = (name, ok, info = '') => { if (!ok) { failed++; console.log('FAIL', name, info); } };

/* Runs in the page: overflow, headings, names, target size, contrast, broken links. */
function inspect() {
  const out = [], vis = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && !e.closest('dialog:not([open]), .sr'); };
  if (document.documentElement.scrollWidth > innerWidth) out.push('horizontal overflow ' + document.documentElement.scrollWidth + ' ' + [...document.querySelectorAll('main *')].filter((e) => vis(e) && !e.closest('.a-nav, .scroll, .arena') && e.getBoundingClientRect().right > innerWidth + 1).slice(0, 3).map((e) => e.tagName + '.' + e.className.toString()).join(', '));
  if (/(^|\n)(false|undefined|null|NaN)(\n|$)/.test(document.querySelector('main').innerText)) out.push('stray value in text');
  if (document.querySelectorAll('h1').length !== 1) out.push('h1 count');
  let last = 1; document.querySelectorAll('main h1, main h2, main h3, main h4').forEach((x) => { const n = +x.tagName[1]; if (n > last + 1) out.push('heading jump: ' + x.textContent.slice(0, 30)); last = n; });
  document.querySelectorAll('button, a, input, select, textarea').forEach((e) => {
    if (!vis(e)) return;
    const name = e.getAttribute('aria-label') || (e.labels && [...e.labels].map((l) => l.textContent).join('')) || e.textContent.trim() || e.title;
    if (!name) out.push('no name: ' + e.outerHTML.slice(0, 90));
    const r = e.getBoundingClientRect(); if (e.tagName === 'BUTTON' && !e.classList.contains('f-target') && (r.height < 24 || r.width < 24)) out.push('small target: ' + name);
  });
  const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); if (new Set(ids).size !== ids.length) out.push('duplicate id');
  const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgb = (c) => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); return [...cv.getImageData(0, 0, 1, 1).data]; };
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const seen = new Set(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const e = w.currentNode.parentElement; if (!w.currentNode.data.trim() || !vis(e) || e.closest('script, noscript, option, :disabled')) continue;
    const s = getComputedStyle(e), col = e.closest('svg') ? s.fill : s.color; let b = e, bg; while (b && (bg = rgb(getComputedStyle(b).backgroundColor))[3] < 250) b = b.parentElement;
    const a = lum(rgb(col).slice(0, 3)), z = lum((b ? bg : [255, 255, 255]).slice(0, 3)), ratio = (Math.max(a, z) + .05) / (Math.min(a, z) + .05), big = parseFloat(s.fontSize) >= 24;
    if (ratio < (big ? 3 : 4.5)) { const k = `contrast ${ratio.toFixed(2)}: ${e.tagName}.${e.className} "${w.currentNode.data.trim().slice(0, 25)}"`; if (!seen.has(k)) { seen.add(k); out.push(k); } }
  }
  return out;
}

(async () => {
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok)); base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  const exists = new Set(pages.map(url));
  for (const [width, scheme] of [[1440, 'light'], [820, 'dark'], [360, 'light'], [320, 'dark']]) {
    const ctx = await browser.newContext({ viewport: { width, height: 800 }, colorScheme: scheme, reducedMotion: 'reduce' });
    const page = await ctx.newPage(); let where = '';
    page.on('pageerror', (e) => check(`${where} script error`, false, e.message));
    page.on('response', (r) => check(`${where} missing file`, r.status() < 400, r.url()));
    for (const p of pages) {
      where = `${p} @${width}`; await page.goto(url(p)); await page.waitForTimeout(60);
      const problems = await page.evaluate(inspect); check(where, !problems.length, '\n   ' + problems.join('\n   '));
      if (width === 1440) for (const href of await page.$$eval('a[href]', (a) => a.map((x) => x.href.split('#')[0]))) if (!exists.has(href)) check(`${p} dead link`, false, href);
    }
    await ctx.close();
  }

  const ctx = await browser.newContext({ viewport: { width: 1280, height: 850 }, reducedMotion: 'reduce', acceptDownloads: true });
  const page = await ctx.newPage(); page.on('pageerror', (e) => check('script error in flow', false, e.message + e.stack));
  const go = (p) => page.goto(url(p)), text = (s) => page.locator(s).first().innerText(), btn = (n) => page.getByRole('button', { name: n, exact: true });

  // Search by keyboard
  await go('index.html'); await page.keyboard.press('/'); await page.keyboard.type('too many options');
  check('search finds', (await page.locator('.search-results a').count()) > 0);
  await page.locator('.search input').fill('zzzz'); check('search empty state', (await text('.search-note')).includes('Nothing matches'));
  await page.locator('.search input').fill('fitts'); check('search shows chapter', (await text('.search-results .where')).includes('Chapter 2'));
  await page.keyboard.press('Enter'); await page.waitForURL(/fitts-law/);
  // Progress, theme and persistence
  await btn('Mark as completed').click(); await page.getByRole('button', { name: 'Use dark theme' }).click(); await page.reload();
  check('completion persists', await btn('Completed').isVisible()); check('theme persists', await page.evaluate(() => document.documentElement.dataset.theme) === 'dark');
  await go('index.html'); check('home progress', (await text('.progress-sec h2')).includes('1 of 30'));
  // Contents and focus
  await page.getByRole('button', { name: 'Contents' }).click(); check('contents opens', await page.locator('dialog.contents').isVisible()); await page.keyboard.press('Escape');
  check('focus returns', await page.evaluate(() => document.activeElement.textContent) === 'Contents');
  await page.locator('.dotfield label', { hasText: 'Closure' }).click(); check('hero demo', (await text('.say')).includes('circle and a square'));
  // The whole sequence, start to finish
  await go('laws/jakobs-law.html'); let n = 1; while (await page.locator('.pager .next').count()) { await Promise.all([page.waitForNavigation(), page.locator('.pager .next').click()]); if (++n > 40) break; } check('next chain covers all pages', n === 31, n);

  // Demos
  const ro = (t) => page.waitForFunction((x) => [...document.querySelectorAll('.demo .readout')].some((e) => e.textContent.includes(x)), t, { timeout: 4000 }).catch(() => check('demo text', false, `${page.url().split('/').pop()}: ${t}`));
  const slide = (label, v) => page.getByLabel(label).evaluate((e, x) => { e.value = x; e.dispatchEvent(new Event('input')); }, v);
  const pick = (t) => page.locator('.demo .seg label', { hasText: new RegExp(`^${t}$`) }).first().click();
  await go('laws/jakobs-law.html'); await btn('Start errands').click(); for (const b of ['Fernhill', 'Search', 'Basket (2)']) await page.locator('.shop-nav').getByRole('button', { name: b, exact: true }).click(); await ro('Done in');
  await pick('Inventive'); await btn('Start errands').click(); for (const b of ['Origin', 'Wander', 'Drift', 'Gather']) await page.locator('.shop-nav').getByRole('button', { name: b }).click(); await ro('1 wrong turn'); await ro('same six links');
  await go('laws/hicks-law.html'); await slide('Options on the menu', 12); await btn('Start').click(); const dish = (await text('.demo .readout')).replace('Order: ', ''); await btn(dish).click(); await ro('one of 12');
  await go('laws/fitts-law.html'); await btn('Small and far').click(); await page.locator('.f-start').click(); await page.locator('.f-target').click(); await ro('Difficulty index'); check('fitts table', (await text('tbody tr')).includes('16 px') && (await text('tbody tr td:last-child')) === '0');
  await go('laws/doherty-threshold.html'); await slide('System delay', 100); for (const m of ['Nothing', 'The result, straight away']) { await pick(m); for (let i = 0; i < 5; i++) { await page.locator('.job:not(.ok)').first().click(); await page.waitForTimeout(150); } await ro('All done'); }
  await go('laws/teslers-law.html'); await btn('Give it all to the system').click(); await ro('Still six jobs');
  await go('laws/proximity.html'); await slide('Space between rows', 80); await slide('Space between columns', 30); await ro('six rows'); await slide('Space between label', 30); await ro('box above');
  await go('laws/similarity.html'); await page.locator('.seg').nth(1).locator('label', { hasText: 'By column' }).click(); await ro('Conflict'); await btn('I see rows').click(); await ro('colour won');
  await go('laws/common-region.html'); await pick('Across the pairs'); await ro('boundary wins'); await slide('Strength', 5); await ro('too faint');
  await go('laws/continuity.html'); await slide('Misalignment', 90); await ro('scattered');
  await go('laws/closure.html'); await slide('Outline removed', 85); await btn('This is where it falls apart').click(); await ro('circle at 85%');
  await go('laws/common-fate.html'); await btn('Move them').click(); await ro('became one thing');
  await go('laws/aesthetic-usability-effect.html'); await page.locator('.seg').nth(0).locator('label', { hasText: '2' }).click(); await page.locator('.seg').nth(1).locator('label', { hasText: '4' }).click(); await btn('Compare them').click(); await ro('extra trust');
  await go('laws/von-restorff-effect.html'); await btn('Highlight all').click(); await ro('Everything is highlighted'); await btn('Highlight 1').click(); const hot = await text('.tile.hot'); await btn('Take the glance test').click(); await ro('What stood out'); await page.locator('.demo .row').last().getByRole('button', { name: hot, exact: true }).click(); await ro('Yes, ' + hot);
  await go('laws/occams-razor.html'); for (const t of ['Welcome to a new era', 'Full name', 'Confirm email', 'Phone number', 'Send me offers']) await page.getByRole('button', { name: 'Remove: ' + t }).click(); await ro('razor stops'); await page.getByRole('button', { name: 'Remove: Password' }).click(); await ro('Too far');
  await go('laws/millers-law.html'); await btn('Show the digits').click(); const code = await text('.digits'); await page.waitForTimeout(5200); await page.getByLabel('Type the digits').fill(code); await btn('Check').click(); await ro('12 of 12');
  await go('laws/serial-position-effect.html'); await btn('Show the words').click(); const w1 = await text('.digits'); await page.waitForTimeout(18400); await page.getByLabel('Words you remember').fill(w1); await btn('Check').click(); await ro('1 of 12');
  await go('laws/zeigarnik-effect.html'); await page.getByLabel('Choose a photo').check(); await page.reload(); check('checklist persists', await page.getByLabel('Choose a photo').isChecked()); await btn('Leave for now').click(); await btn('Go back to setup').click();
  await go('laws/peak-end-rule.html'); await ro('worse than it was'); await pick('Same trip, better ending'); await ro('better than it was');
  await go('laws/postels-law.html'); const u = page.locator('.understood'); for (const v of ['98765 43210', '+91-9876543210', '(098765) 43210', '91 98765 43210']) { await page.getByLabel('Phone number').fill(v); check('phone ' + v, (await u.nth(0).innerText()).includes('+91 98765 43210')); }
  for (const [v, x] of [['6 March 2027', 'Saturday 6 March 2027'], ['march 6, 2027', '6 March 2027'], ['2027-03-06', '6 March 2027'], ['25/12/2027', '25 December 2027'], ['6 mar 27', '6 March 2027'], ['03/04/2027', 'Which did you mean'], ['31 feb', 'doesn’t exist'], ['tomorrow', 'Understood'], ['hello', 'couldn’t read']]) { await page.getByLabel('Date').fill(v); const got = (await u.nth(1).innerText()).replace(',', ''); check('date ' + v, got.includes(x), got); }
  await go('laws/pareto-principle.html'); await page.getByLabel('Sort by contacts').check(); for (let i = 0; i < 3; i++) await page.locator('.barrow input').nth(i).check(); await ro('best three');
  await go('laws/visibility-status.html'); await pick('Fixed'); await btn('Upload').click(); await page.waitForTimeout(4600); await ro('always knew');
  await go('laws/user-control.html'); await pick('Fixed'); await page.getByRole('button', { name: 'Delete Lease' }).click(); await btn('Undo').click(); await ro('Restored');
  await go('laws/consistency-standards.html'); await pick('Fixed'); for (let i = 0; i < 3; i++) await btn('Save').click(); await ro('0 wrong');
  await go('laws/error-prevention.html'); await btn('Search').last().click(); await ro('Error 412'); await pick('Fixed'); await page.locator('.stage .btn').click(); await ro('hard to go wrong');
  await go('laws/recognition-recall.html'); await pick('Fixed'); await page.getByRole('button', { name: /Q3 North/ }).click(); await ro('recognised');
  await go('laws/flexibility-efficiency.html'); await pick('Fixed'); check('no stray values in demo', !(await text('.stage')).includes('false')); await page.getByLabel('Select all').check(); await page.keyboard.press('e'); await ro('Done in 2 actions');
  await go('laws/aesthetic-minimalist.html'); await btn('₹5,349').click(); await ro('Right');
  await go('laws/error-recovery.html'); await pick('Fixed'); await btn('Pay ₹1,250').click(); await btn('Use a different card').click(); await ro('what to do');
  await go('laws/help-documentation.html'); await pick('Fixed'); await btn('What is this?').click(); await ro('Three short answers');
  await go('laws/match-real-world.html'); await btn('Execute mandate').click(); await ro('executed a mandate');

  // Audit toolkit
  await go('toolkit/usability-audit.html#error-prevention'); check('audit deep link', (await text('.a-panel h2')).startsWith('5.'));
  await page.getByLabel('Product').fill('=Demo | shop'); await page.locator('.a-rate .seg label', { hasText: 'Failed' }).click(); await page.getByRole('button', { name: 'Add a finding' }).click();
  await page.getByLabel('What did you observe?').fill('Return date can precede departure'); await page.getByLabel('Where?').fill('Search'); await page.locator('.a-finding .seg label', { hasText: 'Critical' }).click(); await page.getByLabel('What do you recommend?').fill('Disable impossible dates');
  await btn('Next heuristic').click(); await page.locator('.a-rate .seg label', { hasText: 'Passed' }).click(); await page.reload();
  check('audit persists', (await text('.a-progress')).includes('20% complete')); check('audit counts', (await page.locator('.a-counts dd').allInnerTexts()).join() === '1,0,1,1,0,0');
  await page.locator('.seg label', { hasText: 'Report' }).click(); check('report', (await text('.a-ranked')).includes('Disable impossible dates') && (await text('.a-report .lead')).includes('1 critical finding needs'));
  check('no stray values in report', !/\bfalse\b/.test(await text('.a-report')));
  const get = async (name) => { const [d] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name }).click()]); return readFileSync(await d.path(), 'utf8'); };
  check('markdown export', (await get('Download report')).includes('- Severity: Critical')); check('csv export', (await get('Findings (CSV)')).includes('"Critical"'));
  const json = await get('Save a copy'); await btn('Start a new audit').click(); await page.getByRole('button', { name: /Press again/ }).click(); check('audit cleared', (await text('.a-progress')).includes('0% complete'));
  await page.locator('input[type=file]').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(json) }); await page.waitForTimeout(200); check('audit import', (await text('.a-progress')).includes('20% complete'));
  await page.locator('input[type=file]').setInputFiles({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('nope') }); await page.waitForTimeout(600); check('bad import message', (await text('.a-tools')).includes('isn’t an audit file'));
  // Skip link
  await go('laws/closure.html'); await page.keyboard.press('Tab'); check('skip link first', await page.evaluate(() => document.activeElement.textContent) === 'Skip to content');

  await browser.close(); server.close();
  console.log(failed ? `${failed} checks failed` : `All checks passed on ${pages.length} pages at 4 widths.`);
  process.exit(failed ? 1 : 0);
})();
