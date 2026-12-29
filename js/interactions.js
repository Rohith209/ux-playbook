/* Interactive demonstrations. Each entry has a title, an intro and a mount(root) function.
   All people, prices and figures inside demos are sample data. */
(function () {
  'use strict';
  const { h, btn, range, seg, toggle, secs, icon, shuffle } = U;
  const D = {};
  window.Demos = D;

  const say = (cls) => h('p.readout' + (cls || ''), { role: 'status' });
  const controls = (...k) => h('div.controls', k);
  const stage = (...k) => h('div.stage', k);
  const split = (l, r) => h('div.demo-split', l, r);
  const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  const NS = 'http://www.w3.org/2000/svg';
  const sv = (tag, a, text) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (text != null) e.textContent = text; return e; };
  const board = (w, hgt, label) => sv('svg', { viewBox: `0 0 ${w} ${hgt}`, role: 'img', 'aria-label': label || '' });

  /* ---------- Jakob ---------- */
  D.jakob = {
    title: 'Same shop, two sets of habits',
    intro: 'You’ll get three small errands. Do them in the familiar shop first, then in the inventive one, and compare your times.',
    mount(root) {
      const tasks = [['home', 'Go to the homepage'], ['search', 'Search for something'], ['cart', 'Open your basket']];
      const shops = {
        familiar: { name: 'Familiar', items: [['home', 'Fernhill'], ['new', 'New in'], ['sale', 'Sale'], ['search', 'Search'], ['account', 'Account'], ['cart', 'Basket (2)']] },
        odd: { name: 'Inventive', items: [['account', 'Self'], ['cart', 'Gather'], ['sale', 'Drift'], ['home', 'Origin'], ['new', 'Bloom'], ['search', 'Wander']] }
      };
      const results = {};
      const task = say(), area = stage(), table = h('div.readout');
      let shop = 'familiar', step = -1, t0 = 0, wrong = 0;
      const draw = () => {
        area.replaceChildren(h('div.shop.' + shop, h('div.shop-nav', { role: 'group', 'aria-label': shops[shop].name + ' shop navigation' }, shops[shop].items.map(([id, label]) => h('button', { type: 'button', onclick: () => press(id) }, label))),
          h('div.shop-body', { 'aria-hidden': 'true' }, [1, 2, 3].map(() => h('i')))));
      };
      const start = () => { step = 0; wrong = 0; t0 = performance.now(); task.textContent = 'Errand 1 of 3: ' + tasks[0][1].toLowerCase() + '.'; };
      const press = (id) => {
        if (step < 0) { task.textContent = 'Press “Start errands” first.'; return; }
        if (id !== tasks[step][0]) { wrong++; task.textContent = `Not there. ${tasks[step][1]}.`; return; }
        step++;
        if (step < 3) { task.textContent = `Found it. Errand ${step + 1} of 3: ${tasks[step][1].toLowerCase()}.`; return; }
        results[shop] = { t: performance.now() - t0, wrong }; step = -1;
        const a = results.familiar, b = results.odd;
        task.textContent = `Done in ${secs(results[shop].t)} with ${wrong} wrong ${wrong === 1 ? 'turn' : 'turns'}.` + (!b ? ' Now switch to the inventive shop.' : !a ? ' Now try the familiar one.' : '');
        table.replaceChildren(...Object.keys(shops).filter((k) => results[k]).map((k) => h('p', h('strong', shops[k].name + ': '), `${secs(results[k].t)}, ${results[k].wrong} wrong`)));
        if (a && b) table.append(h('p', b.t > a.t || b.wrong > a.wrong ? 'Both shops have the same six links. The second one made you read, guess and check, because nothing you already knew applied.' : 'You were just as quick in the second one. Knowing the errands in advance helps. Try it on somebody who hasn’t seen the page.'));
      };
      root.append(controls(seg({ label: 'Shop', options: [['familiar', 'Familiar'], ['odd', 'Inventive']], value: shop, onchange: (v) => { shop = v; step = -1; task.textContent = 'Press “Start errands” when you’re ready.'; draw(); } }), btn('Start errands', start, 'primary')), task, area, table);
      task.textContent = 'Press “Start errands” when you’re ready.';
      draw();
    }
  };

  /* ---------- Hick ---------- */
  D.hick = {
    title: 'How long does lunch take?',
    intro: 'Set the size of the menu, then find the dish you’re asked for. The order is shuffled each time, as an unfamiliar menu would be. Your times build up in the chart.',
    mount(root) {
      const dishes = ['Lentil soup', 'Mushroom pie', 'Paneer wrap', 'Fish cakes', 'Bean chilli', 'Pad thai', 'Greek salad', 'Ramen', 'Falafel', 'Risotto', 'Goulash', 'Onion tart', 'Gnocchi', 'Dal', 'Club sandwich', 'Laksa', 'Quiche', 'Tacos', 'Omelette', 'Moussaka', 'Poke bowl', 'Jollof rice', 'Pierogi', 'Tomato pasta'];
      let n = 4, target = null, t0 = 0;
      const log = [];
      const msg = say(), menu = h('div.menu-grid'), chart = h('div.chart');
      const draw = (active) => {
        const opts = shuffle(dishes).slice(0, n);
        target = active ? opts[Math.floor(Math.random() * n)] : null;
        menu.replaceChildren(...opts.map((d) => h('button.dish', { type: 'button', onclick: () => pick(d) }, d)));
        menu.classList.toggle('idle', !active);
        if (active) { msg.textContent = `Order: ${target}`; t0 = performance.now(); }
      };
      const pick = (d) => {
        if (!target) { msg.textContent = 'Press “Start” to get an order.'; return; }
        if (d !== target) { msg.textContent = `That’s ${d}. You want: ${target}`; return; }
        const t = performance.now() - t0; log.push([n, t]); target = null; menu.classList.add('idle');
        msg.textContent = `${secs(t)} to find one of ${n}. ` + (log.length < 3 ? 'Try a different menu size.' : 'Keep going, and watch the shape of the dots.');
        plot();
      };
      const plot = () => {
        const s = board(420, 240, `Your times for ${log.length} attempts`), max = Math.max(3000, ...log.map((l) => l[1])) * 1.1;
        const X = (v) => 46 + (v - 2) / 22 * 350, Y = (t) => 200 - t / max * 180;
        s.append(sv('path', { d: 'M46 14V200H400', class: 'axis' }), sv('text', { x: 222, y: 234, 'text-anchor': 'middle' }, 'Number of options'), sv('text', { x: 46, y: 218, 'text-anchor': 'middle' }, '2'), sv('text', { x: 396, y: 218, 'text-anchor': 'middle' }, '24'), sv('text', { x: 38, y: 24, 'text-anchor': 'end' }, Math.round(max / 1000) + ' s'), sv('text', { x: 38, y: 202, 'text-anchor': 'end' }, '0'));
        log.forEach(([k, t], i) => s.append(sv('circle', { cx: X(k), cy: Y(t), r: 6, class: i === log.length - 1 ? 'dot-b' : 'dot-a' })));
        if (!log.length) s.append(sv('text', { x: 222, y: 110, 'text-anchor': 'middle' }, 'Your times will appear here'));
        chart.replaceChildren(s);
      };
      root.append(split(h('div', controls(range({ label: 'Options on the menu', min: 2, max: 24, value: n, oninput: (v) => { n = v; target = null; draw(false); msg.textContent = 'Press “Start” to get an order.'; } }), btn('Start', () => draw(true), 'primary')), msg, menu),
        h('div', chart, h('p.small.muted', 'Strictly, this mixes searching with choosing. Real menus do too. With known options in a fixed place, Hick’s curve is flatter.'))));
      msg.textContent = 'Press “Start” to get an order.';
      draw(false); plot();
    }
  };

  /* ---------- Fitts ---------- */
  D.fitts = {
    title: 'Race yourself to the target',
    intro: 'Press the starting dot, then hit the orange target as quickly as you can. Change its size and distance and see what happens to your time.',
    mount(root) {
      let size = 72, dist = 40, t0 = 0, live = false, misses = 0;
      const msg = say(), tbody = h('tbody'), arena = h('div.arena');
      const go = h('button.f-start', { type: 'button', 'aria-label': 'Start' }), tgt = h('button.f-target', { type: 'button', 'aria-label': 'Target' });
      arena.append(go, tgt);
      const place = () => { tgt.style.width = tgt.style.height = size + 'px'; tgt.style.left = `calc(3.5rem + (100% - 3.5rem - ${size}px) * ${dist / 100})`; };
      const px = () => { const a = go.getBoundingClientRect(), b = tgt.getBoundingClientRect(); return Math.abs(b.left + b.width / 2 - a.left - a.width / 2); };
      go.addEventListener('click', (e) => { e.stopPropagation(); live = true; misses = 0; t0 = performance.now(); arena.classList.add('live'); msg.textContent = 'Go!'; });
      tgt.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!live) { msg.textContent = 'Press the starting dot first.'; return; }
        const t = performance.now() - t0, d = px(), id = Math.log2(d / size + 1);
        live = false; arena.classList.remove('live');
        msg.textContent = `${secs(t)}${misses ? `, with ${misses} ${misses === 1 ? 'miss' : 'misses'}` : ''}. Difficulty index: ${id.toFixed(1)}.`;
        tbody.prepend(h('tr', h('td', size + ' px'), h('td', Math.round(d) + ' px'), h('td', id.toFixed(1)), h('td', secs(t)), h('td', misses)));
        while (tbody.children.length > 6) tbody.lastChild.remove();
      });
      arena.addEventListener('click', () => { if (live) { misses++; msg.textContent = 'Missed. Keep going.'; } });
      const set = (s, d) => { rs.input.value = s; rd.input.value = d; rs.input.dispatchEvent(new Event('input')); rd.input.dispatchEvent(new Event('input')); };
      const rs = range({ label: 'Target size', min: 12, max: 120, step: 4, value: size, format: (v) => v + ' px', oninput: (v) => { size = v; place(); } });
      const rd = range({ label: 'Distance', min: 10, max: 100, step: 5, value: dist, format: (v) => v + '%', oninput: (v) => { dist = v; place(); } });
      root.append(controls(rs, rd, h('div.row', btn('Large and near', () => set(100, 20)), btn('Small and far', () => set(16, 100)))), arena, msg,
        h('div.scroll', { tabindex: '0', role: 'region', 'aria-label': 'Your attempts' }, h('table', h('caption', 'Your last six attempts'), h('thead', h('tr', ['Size', 'Distance', 'Difficulty', 'Time', 'Misses'].map((t) => h('th', { scope: 'col' }, t)))), tbody)),
        h('p.small.muted', 'The difficulty index is log₂(distance ÷ size + 1). Attempts with the same index should take roughly the same time, however different they look.'));
      msg.textContent = 'Press the starting dot on the left.';
      place();
    }
  };

  /* ---------- Doherty ---------- */
  D.doherty = {
    title: 'Five small jobs, one slow system',
    intro: 'Tick off all five items. Then change the delay or the kind of feedback and do it again. The work is identical each time.',
    mount(root) {
      const jobs = ['Reply to Asha', 'Approve the invoice', 'Book the room', 'Share the notes', 'Close the ticket'];
      let delay = 1500, mode = 'none', t0 = 0, wait = 0, left = 5, run = 0;
      const msg = say(), listEl = h('ul.jobs'), logEl = h('ul.log');
      const reset = () => {
        run++; t0 = 0; wait = 0; left = 5;
        msg.textContent = 'The clock starts with your first tick.';
        listEl.replaceChildren(...jobs.map((j) => {
          const b = h('button.job', { type: 'button', 'aria-pressed': 'false' }, h('span.box'), h('span', j), h('span.st'));
          const mine = run;
          b.addEventListener('click', () => {
            if (b.dataset.busy) { if (mode === 'none') msg.textContent = 'Did it register? Nothing tells you.'; return; }
            b.dataset.busy = 1; if (!t0) t0 = performance.now();
            const done = () => { b.classList.add('ok'); b.setAttribute('aria-pressed', 'true'); b.firstChild.replaceChildren(icon('check')); b.lastChild.textContent = ''; };
            const finish = () => { if (--left) return; const total = performance.now() - t0; msg.textContent = `All done in ${secs(total)}.`; logEl.prepend(h('li', `${{ none: 'No feedback', busy: 'Shows it’s working', instant: 'Responds first' }[mode]}, ${delay} ms: ${secs(total)}, of which ${secs(wait)} was the system`)); };
            if (mode === 'instant') { done(); b.lastChild.textContent = 'Syncing'; setTimeout(() => { if (mine === run) b.lastChild.textContent = 'Saved'; }, delay); finish(); return; }
            if (mode === 'busy') b.lastChild.textContent = 'Saving…';
            // One request at a time, as in a system that blocks while it works.
            listEl.classList.add('blocked'); [...listEl.querySelectorAll('.job')].forEach((x) => { if (x !== b) x.disabled = true; });
            setTimeout(() => { if (mine !== run) return; wait += delay; listEl.classList.remove('blocked'); [...listEl.querySelectorAll('.job')].forEach((x) => { x.disabled = false; }); done(); finish(); }, delay);
          });
          return h('li', b);
        }));
      };
      root.append(split(h('div', controls(
        range({ label: 'System delay', min: 100, max: 3000, step: 100, value: delay, format: (v) => v + ' ms', oninput: (v) => { delay = v; reset(); } }),
        seg({ label: 'What you see while it works', options: [['none', 'Nothing'], ['busy', 'A status'], ['instant', 'The result, straight away']], value: mode, onchange: (v) => { mode = v; reset(); } }), btn('Start over', reset))),
        h('div', listEl, msg, logEl)));
      reset();
    }
  };

  /* ---------- Tesler ---------- */
  D.tesler = {
    title: 'Where should the work live?',
    intro: 'Paying for a delivery involves six pieces of work. Move each one between the person and the system. The total never changes, but the form does.',
    mount(root) {
      const work = [
        ['type', 'Identify the card type', 'Card type', 'Read from the first digits'],
        ['format', 'Format the card number', 'Card number, 16 digits, no spaces', 'Spaces added and removed for you'],
        ['city', 'Look up the city', 'City', 'Filled in from the postcode'],
        ['state', 'Look up the region', 'State or region', 'Filled in from the postcode'],
        ['bill', 'Copy the billing address', 'Billing address', 'Same as delivery, unless changed'],
        ['date', 'Work out a delivery date', 'Preferred date (DD-MMM-YYYY)', 'Earliest date suggested']];
      const sys = new Set();
      const cols = h('div.work-cols'), form = h('div.mock-form'), msg = say();
      const draw = () => {
        const col = (title, inSys) => { const items = work.filter((w) => sys.has(w[0]) === inSys);
          return h('div', h('h3', `${title}: ${items.length}`), h('ul', items.map((w) => h('li', h('button', { type: 'button', 'data-k': w[0], 'aria-label': `${w[1]}. Move to ${inSys ? 'the person' : 'the system'}`, onclick: () => { inSys ? sys.delete(w[0]) : sys.add(w[0]); draw(); cols.querySelector(`[data-k="${w[0]}"]`).focus(); } }, w[1])))), !items.length && h('p.muted.small', 'Nothing here')); };
        cols.replaceChildren(col('The person does', false), col('The system does', true));
        form.replaceChildren(h('p.mock-title', 'Delivery and payment'), ...[['', 'Name'], ['', 'Postcode'], ...(sys.has('format') ? [['', 'Card number']] : [])].map(([, l]) => h('div.mf', l)),
          ...work.filter((w) => !sys.has(w[0])).map((w) => h('div.mf.extra', w[2])), ...work.filter((w) => sys.has(w[0])).map((w) => h('div.auto', icon('check'), w[3])));
        const n = sys.size;
        msg.textContent = n === 0 ? 'Six jobs for every customer, on every order. The developers had an easy week.' : n === 6 ? 'Still six jobs, but now they are done once, in code. Is any of them a decision the person would want to see?' : `${6 - n} for the person, ${n} for the system. Total: still 6.`;
      };
      root.append(controls(h('div.row', btn('Give it all to the system', () => { work.forEach((w) => sys.add(w[0])); draw(); }, 'primary'), btn('Give it all to the person', () => { sys.clear(); draw(); }))), msg, split(cols, form));
      draw();
    }
  };

  /* ---------- Gestalt ---------- */
  D.proximity = {
    title: 'Change nothing but the gaps',
    intro: 'The dots are identical and there are always thirty-six of them. Adjust the spacing and see when columns turn into rows.',
    mount(root) {
      let gx = 60, gy = 24, lab = 6;
      const s = board(480, 400, ''), dots = Array.from({ length: 36 }, () => sv('circle', { r: 9, class: 'dot-a' })), msg = say();
      s.append(...dots);
      const draw = () => {
        const w = gx * 5, hh = gy * 5, k = Math.min(1, 440 / w, 360 / hh);
        dots.forEach((d, i) => { d.setAttribute('cx', 240 + ((i % 6) * gx - w / 2) * k); d.setAttribute('cy', 200 + (Math.floor(i / 6) * gy - hh / 2) * k); });
        const r = gx / gy;
        const t = r > 1.25 ? 'You probably see six columns.' : r < 0.8 ? 'You probably see six rows.' : 'The gaps are nearly equal, so it’s simply a block of dots.';
        msg.textContent = t; s.setAttribute('aria-label', 'Grid of 36 dots. ' + t);
      };
      const form = h('div.prox-form', ['First name', 'Last name', 'City'].map((l) => h('div', h('span', l), h('i'))));
      const fm = h('p.readout', { role: 'status' });
      const formDraw = () => { form.style.setProperty('--near', lab + 'px'); form.style.setProperty('--far', 34 - lab + 'px'); fm.textContent = lab < 13 ? 'Each label clearly belongs to the box under it.' : lab > 21 ? 'Now each label seems to belong to the box above.' : 'Which box does “Last name” describe? You have to work it out.'; };
      root.append(split(h('div', stage(s), controls(range({ label: 'Space between columns', min: 22, max: 80, value: gx, format: (v) => v + ' px', oninput: (v) => { gx = v; draw(); } }), range({ label: 'Space between rows', min: 22, max: 80, value: gy, format: (v) => v + ' px', oninput: (v) => { gy = v; draw(); } })), msg),
        h('div', stage(form), controls(range({ label: 'Space between label and its field', min: 2, max: 32, value: lab, format: (v) => v + ' px', oninput: (v) => { lab = v; formDraw(); } })), fm)));
      draw(); formDraw();
    }
  };

  D.similarity = {
    title: 'Set colour against shape',
    intro: 'The spacing is even in both directions, so any groups you see come from similarity alone. Put two properties in conflict and find out which one wins for you.',
    mount(root) {
      const st = { color: 'rows', shape: 'none', size: 'none' };
      const s = board(480, 400, ''), msg = say(), vote = h('div.row');
      const on = (v, r, c) => v === 'rows' ? r % 2 === 0 : v === 'cols' ? c % 2 === 0 : false;
      const draw = () => {
        s.replaceChildren();
        for (let i = 0; i < 36; i++) {
          const r = Math.floor(i / 6), c = i % 6, x = 65 + c * 70, y = 30 + r * 68, R = on(st.size, r, c) ? 22 : 13, cls = on(st.color, r, c) ? 'dot-b' : 'dot-a';
          s.append(on(st.shape, r, c) ? sv('rect', { x: x - R, y: y - R, width: 2 * R, height: 2 * R, class: cls }) : sv('circle', { cx: x, cy: y, r: R, class: cls }));
        }
        const act = Object.entries(st).filter(([, v]) => v !== 'none'), dirs = new Set(act.map(([, v]) => v)), nm = { color: 'colour', shape: 'shape', size: 'size' };
        const t = !act.length ? 'Everything matches, so there’s nothing to group.' : dirs.size === 1 ? `Everything points to ${dirs.has('rows') ? 'rows' : 'columns'}${act.length > 1 ? ', and with more than one cue it’s hard to see anything else' : ''}.` : `Conflict: ${act.map(([k, v]) => `${nm[k]} says ${v === 'rows' ? 'rows' : 'columns'}`).join(', ')}. Which do you see first?`;
        msg.textContent = t; s.setAttribute('aria-label', 'Grid of 36 shapes. ' + t);
        vote.replaceChildren(...(dirs.size === 2 ? ['rows', 'cols'].map((d) => btn(d === 'rows' ? 'I see rows' : 'I see columns', () => { const win = act.filter(([, v]) => v === d).map(([k]) => nm[k]); msg.textContent = `For you, ${win.join(' and ')} won. ${win.includes('colour') ? 'That’s the usual result: colour tends to beat shape.' : 'Colour often wins, so this is worth trying at other sizes or in dark mode.'}`; })) : []));
      };
      const opt = (k, l) => seg({ label: l, options: [['none', 'Same'], ['rows', 'By row'], ['cols', 'By column']], value: st[k], onchange: (v) => { st[k] = v; draw(); } });
      root.append(split(stage(s), h('div', controls(opt('color', 'Colour'), opt('shape', 'Shape'), opt('size', 'Size')), msg, vote)));
      draw();
    }
  };

  D.region = {
    title: 'Boundary against distance',
    intro: 'These dots come in close pairs. Switch on regions that cut across the pairs and see which grouping survives.',
    mount(root) {
      let mode = 'none', strength = 60;
      const s = board(520, 220, ''), msg = say();
      const X = (i) => 40 + Math.floor(i / 2) * 99 + (i % 2) * 44;
      const draw = () => {
        s.replaceChildren();
        const pairs = mode === 'with' ? [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9]] : mode === 'across' ? [[1, 2], [3, 4], [5, 6], [7, 8]] : [];
        pairs.forEach(([a, b]) => s.append(sv('rect', { x: X(a) - 22, y: 62, width: X(b) - X(a) + 44, height: 96, rx: 4, class: 'zone', style: `opacity:${strength / 100}` })));
        for (let i = 0; i < 10; i++) s.append(sv('circle', { cx: X(i), cy: 110, r: 13, class: 'dot-a' }));
        const t = mode === 'none' ? 'Distance is in charge: five pairs.' : mode === 'with' ? 'The boundary agrees with the spacing. The pairs couldn’t be clearer.' : strength < 25 ? 'The boundary is too faint to compete. The close pairs are back.' : 'The boundary wins. Dots that are further apart now belong together, and close neighbours have been separated.';
        msg.textContent = t; s.setAttribute('aria-label', 'Ten dots in a row. ' + t);
      };
      root.append(stage(s), controls(seg({ label: 'Regions', options: [['none', 'None'], ['with', 'Around the pairs'], ['across', 'Across the pairs']], value: mode, onchange: (v) => { mode = v; draw(); } }), range({ label: 'Strength of the boundary', min: 5, max: 100, step: 5, value: strength, format: (v) => v + '%', oninput: (v) => { strength = v; draw(); } })), msg);
      draw();
    }
  };

  D.continuity = {
    title: 'How much can a line wobble?',
    intro: 'You’ll see two curves crossing, though there are only separate dots. Push them off course until the paths fall apart, then use colour to try to rescue them.',
    mount(root) {
      let j = 0, color = false;
      const rnd = Array.from({ length: 48 }, () => [Math.random() * 2 - 1, Math.random() * 2 - 1]);
      const s = board(600, 340, ''), msg = say();
      const dots = rnd.map(() => sv('circle', { r: 7 })); s.append(...dots);
      const draw = () => {
        dots.forEach((d, i) => { const t = (i % 24) / 23, x = 30 + t * 540, y = i < 24 ? 300 - 260 * t * t : 40 + 260 * Math.pow(t, .8);
          d.setAttribute('cx', x + rnd[i][0] * j * .5); d.setAttribute('cy', y + rnd[i][1] * j); d.setAttribute('class', color && i >= 24 ? 'dot-b' : 'dot-a'); });
        const t = j < 18 ? 'Two smooth paths that cross. Nobody reads this as two bent lines that touch.' : j < 55 ? 'The paths are still there, but your eye has to work for them.' : color ? 'Colour keeps two sets apart, though they’re clouds now and not lines.' : 'It’s just scattered dots. There’s no path left to follow.';
        msg.textContent = t; s.setAttribute('aria-label', 'Forty-eight dots. ' + t);
      };
      root.append(stage(s), controls(range({ label: 'Misalignment', min: 0, max: 100, value: 0, oninput: (v) => { j = v; draw(); } }), toggle('Colour the second path', false, (v) => { color = v; draw(); })), msg);
      draw();
    }
  };

  D.closure = {
    title: 'How little is enough?',
    intro: 'Take away more and more of the outline. Press the button at the moment it stops being a shape and becomes separate pieces.',
    mount(root) {
      const shapes = { circle: ['Circle', 'M200 50a150 150 0 1 1-.01 0Z'], star: ['Star', 'M200 40l47 96 106 15-77 75 18 105-94-50-94 50 18-105-77-75 106-15Z'], house: ['House', 'M80 180 200 70l120 110v150H80Z'] };
      let key = 'circle', miss = 30;
      const marks = {}, path = sv('path', { fill: 'none', class: 'shape-line' }), s = board(400, 380, ''), msg = say(), logEl = h('p.readout');
      s.append(path);
      const draw = () => {
        path.setAttribute('d', shapes[key][1]);
        const L = path.getTotalLength(), seg = L / 9;
        path.setAttribute('stroke-dasharray', miss ? `${seg * (1 - miss / 100)} ${seg * miss / 100}` : 'none');
        path.setAttribute('stroke-dashoffset', seg * .3);
        s.setAttribute('aria-label', `${shapes[key][0]} with ${miss} percent of its outline missing`);
        msg.textContent = miss === 0 ? 'A complete outline. Nothing for you to do.' : miss < 50 ? `${miss}% is missing, and you probably still call it a ${key}.` : miss < 80 ? `More than half of it is gone. Is it still a ${key}?` : 'Mostly gaps. Knowing the answer helps you see it.';
      };
      root.append(split(stage(s), h('div', controls(seg({ label: 'Shape', options: Object.entries(shapes).map(([k, v]) => [k, v[0]]), value: key, onchange: (v) => { key = v; draw(); } }), range({ label: 'Outline removed', min: 0, max: 95, value: miss, format: (v) => v + '%', oninput: (v) => { miss = v; draw(); } }), btn('This is where it falls apart', () => { marks[key] = miss; logEl.textContent = 'Your limits: ' + Object.entries(marks).map(([k, v]) => `${k} at ${v}%`).join(', ') + (Object.keys(marks).length > 1 ? '. Simple, familiar shapes usually survive longest.' : '. Try another shape.'); }, 'primary')), msg, logEl)));
      draw();
    }
  };

  D.fate = {
    title: 'Who is travelling together?',
    intro: 'Every dot looks the same and sits in an even grid. Press the button and a group will show itself by moving.',
    mount(root) {
      const groups = { diagonal: ['A diagonal', [0, 9, 18, 27, 36, 45]], scatter: ['Strangers', [3, 10, 20, 25, 38, 47]], block: ['A block', [18, 19, 20, 26, 27, 28]] };
      let key = 'scatter', together = true, busy = false;
      const s = board(560, 360, 'Grid of 48 identical dots'), msg = say();
      const dots = Array.from({ length: 48 }, (_, i) => { const c = sv('circle', { cx: 42 + (i % 8) * 68, cy: 36 + Math.floor(i / 8) * 58, r: 11, class: 'dot-a mover' }); s.append(c); return c; });
      const go = () => {
        if (busy) return; busy = true;
        const g = groups[key][1];
        const dirs = [[26, -18], [-26, -18], [22, 20], [-24, 18], [0, -26], [0, 26]];
        g.forEach((i, n) => { const [x, y] = together ? [26, -18] : dirs[n]; dots[i].style.transform = `translate(${x}px, ${y}px)`; if (U.calm()) dots[i].classList.add('told'); });
        msg.textContent = together ? 'Six dots moved the same way at the same time, and became one thing. Now they’re about to stop and disappear into the grid.' : 'The same six dots moved, but each in its own direction. You saw movement and no group.';
        setTimeout(() => { g.forEach((i) => { dots[i].style.transform = ''; dots[i].classList.remove('told'); }); setTimeout(() => { busy = false; }, 700); }, U.calm() ? 2500 : 1300);
      };
      root.append(split(stage(s), h('div', controls(seg({ label: 'Which six dots', options: Object.entries(groups).map(([k, v]) => [k, v[0]]), value: key, onchange: (v) => { key = v; } }), toggle('Move in the same direction', true, (v) => { together = v; }), btn('Move them', go, 'primary')), msg)));
      msg.textContent = 'Nothing sets the group apart until it moves.';
    }
  };

  /* ---------- Aesthetic-usability ---------- */
  D.aesthetic = {
    title: 'Rate two transfer screens',
    intro: 'Give each screen a quick score for how easy it looks to use. Trust your first impression, then reveal what the two have in common.',
    mount(root) {
      const score = {};
      const out = h('div.readout', { role: 'status' });
      const screen = (cls) => h('div.bank.' + cls, { 'aria-hidden': 'true' }, h('b', 'Transfer'), h('span.lab', 'Ref. designator'), h('i', 'Optional'), h('span.lab', 'Sum'), h('i', '0.00'), h('span.lab', 'Counterparty'), h('i', 'Select'), h('div', h('em', 'Clear'), h('em', 'Proceed')));
      const rate = (k) => seg({ label: 'How easy does it look? (1 is hard, 5 is easy)', options: [1, 2, 3, 4, 5].map((n) => [n, String(n)]), onchange: (v) => { score[k] = v; reveal.disabled = !(score.a && score.b); } });
      const reveal = btn('Compare them', () => {
        const d = score.b - score.a;
        out.replaceChildren(h('p', `You gave ${score.a} to the plain screen and ${score.b} to the polished one. `, d > 0 ? 'The polish earned extra trust.' : d < 0 ? 'You resisted the polish, or expected the question. Most people score the second one higher.' : 'You scored them equally, which is the right answer and an uncommon one.'),
          h('p', 'They have the same four problems:'), h('ul', { style: 'padding-left:1.2em' }, ['An optional reference comes before the amount.', '“Counterparty” and “Ref. designator” are not words customers use.', '“Clear” and “Proceed” look the same and sit side by side.', 'Nothing says what the transfer costs or when it arrives.'].map((t) => h('li', t))));
      }, 'primary');
      reveal.disabled = true;
      root.append(split(h('div.stack', h('h3', 'Screen A'), stage(screen('plain')), rate('a')), h('div.stack', h('h3', 'Screen B'), stage(screen('posh')), rate('b'))), h('div.row', { style: 'margin-top:1.5rem' }, reveal), out);
    }
  };

  /* ---------- Von Restorff ---------- */
  D.restorff = {
    title: 'Spend your emphasis',
    intro: 'Highlight one tile, then keep adding more. After that, take the glance test: you’ll see the grid for one second and say what stood out.',
    mount(root) {
      const names = ['Notes', 'Files', 'Tasks', 'Mail', 'Forms', 'Chat', 'Calls', 'Boards', 'Pages', 'Sheets', 'Goals', 'Polls'];
      let hot = new Set(['Calls']), test = null;
      const grid = h('div.tiles'), msg = say(), ask = h('div.row');
      const paint = (hide) => { grid.replaceChildren(...names.map((n) => h('button.tile', { type: 'button', class: hot.has(n) && !hide ? 'hot' : '', 'aria-pressed': String(hot.has(n)), disabled: !!test, onclick: () => { hot.has(n) ? hot.delete(n) : hot.add(n); paint(); talk(); grid.children[names.indexOf(n)].focus(); } }, hide ? '\u00a0' : n))); };
      const talk = () => { const k = hot.size; msg.textContent = k === 0 ? 'Nothing stands out, so the eye wanders or goes to the first tile.' : k === 1 ? `“${[...hot][0]}” is the odd one out. It would be hard not to look at it.` : k <= 3 ? `${k} highlights. You notice them, but they’ve started to share the attention.` : k < 9 ? `${k} highlights. They’re a second group now, not an exception.` : k < 12 ? `${k} highlighted. The plain ones are now the unusual ones.` : 'Everything is highlighted, so nothing is. You’re back where you began, but louder.'; };
      const glance = () => {
        if (test) return; ask.replaceChildren(); msg.textContent = 'Look…'; test = 1; paint();
        setTimeout(() => { paint(true); msg.textContent = 'What stood out?'; const pool = shuffle([...new Set([...[...hot].slice(0, 1), ...shuffle(names)])].slice(0, 5));
          ask.replaceChildren(...pool.map((n) => btn(n, () => { const ok = hot.has(n); test = null; paint(); ask.replaceChildren(); msg.textContent = !hot.size ? 'Nothing was highlighted, so it was a guess. That’s the point.' : ok && hot.size === 1 ? `Yes, ${n}. One second was enough, because only one thing was different.` : ok ? `${n} was one of ${hot.size} highlighted. Could you have named the others?` : `It wasn’t ${n}. ${hot.size > 3 ? 'With so many highlights, no single one sticks.' : 'Try again with a single highlight.'}`; }))); }, 1000);
      };
      const setN = (k) => { if (test) return; hot = new Set(shuffle(names).slice(0, k)); paint(); talk(); };
      root.append(split(grid, h('div', controls(h('div.row', btn('Highlight 1', () => setN(1)), btn('Highlight 4', () => setN(4)), btn('Highlight all', () => setN(12))), btn('Take the glance test', glance, 'primary')), msg, ask)), h('p.small.muted', { style: 'margin-top:1rem' }, 'You can also press any tile to highlight it.'));
      paint(); talk();
    }
  };

  /* ---------- Occam ---------- */
  D.occam = {
    title: 'Take things away until it breaks',
    intro: 'This sign-up screen has collected ten elements over the years. Remove whatever you like. If someone could no longer sign up safely, you’ll hear about it.',
    mount(root) {
      const parts = [['title', 'Create your account', 'title', 1], ['tag', 'Welcome to a new era of getting things done', 'text'], ['name', 'Full name', 'field'], ['email', 'Email', 'field', 1], ['email2', 'Confirm email', 'field'], ['pw', 'Password, at least 12 characters', 'field', 1], ['phone', 'Phone number', 'field'], ['news', 'Send me offers from partners', 'text'], ['go', 'Create account', 'button', 1], ['terms', 'By continuing you agree to the terms', 'text', 1]];
      const why = { title: 'Without a heading, people can’t tell if they are signing up or signing in.', email: 'There’s no way to reach the person or let them back in.', pw: 'The account now has no protection.', go: 'There’s no way to finish.', terms: 'It’s small, but people have a right to know what they’re agreeing to.' };
      const gone = new Set();
      const card = h('div.occam'), msg = say();
      const draw = () => {
        card.replaceChildren(...parts.filter((p) => !gone.has(p[0])).map((p) => h('div.op.' + p[2], h('span', p[1]), h('button', { type: 'button', 'aria-label': 'Remove: ' + p[1], onclick: () => { gone.add(p[0]); draw(); (card.querySelector('button') || undo).focus(); } }, icon('cross')))));
        const broken = parts.filter((p) => p[3] && gone.has(p[0])), extra = parts.filter((p) => !p[3] && !gone.has(p[0]));
        msg.textContent = broken.length ? 'Too far. ' + why[broken[broken.length - 1][0]] : !gone.size ? 'Ten elements. Which would nobody miss?' : extra.length ? `${parts.length - gone.size} left, and it still works. ${extra.length} more could go.` : 'Five left. It still does the whole job, and there’s nothing more to remove. That’s where the razor stops.';
        undo.disabled = !gone.size;
      };
      const undo = btn('Put the last one back', () => { gone.delete([...gone].pop()); draw(); });
      root.append(split(stage(card), h('div', msg, h('div.row', undo, btn('Start over', () => { gone.clear(); draw(); })))));
      draw();
    }
  };

  /* ---------- Miller ---------- */
  D.miller = {
    title: 'Hold this for a moment',
    intro: 'You’ll see twelve digits for five seconds, then type what you remember. Try them in one run, then in groups.',
    mount(root) {
      let grouped = false, code = '', busy = false;
      const best = { run: [], grp: [] };
      const screen = h('div.digits', { 'aria-live': 'assertive' }, 'Ready?'), msg = say(), res = h('p.readout');
      const input = h('input.input', { inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'Type the digits you remember', disabled: true });
      const fmt = (c) => grouped ? c.replace(/(\d{3})(?=\d)/g, '$1 ') : c;
      const start = () => {
        if (busy) return; busy = true;
        code = Array.from({ length: 12 }, () => Math.floor(Math.random() * 10)).join('');
        screen.textContent = fmt(code); input.value = ''; input.disabled = true; msg.textContent = 'Memorise it. Five seconds.';
        setTimeout(() => { screen.textContent = grouped ? '___ ___ ___ ___' : '____________'; input.disabled = false; input.focus(); msg.textContent = 'Now type it. Spaces don’t matter.'; busy = false; }, 5000);
      };
      const check = (e) => {
        e.preventDefault();
        if (!code || input.disabled) { msg.textContent = 'Press “Show the digits” first.'; return; }
        const got = input.value.replace(/\D/g, ''); let ok = 0; for (let i = 0; i < 12; i++) if (got[i] === code[i]) ok++;
        screen.textContent = fmt(code); input.disabled = true; best[grouped ? 'grp' : 'run'].push(ok); code = '';
        msg.textContent = `${ok} of 12 in the right place.`;
        const a = best.run, b = best.grp;
        res.textContent = [a.length && `One run: ${mean(a).toFixed(1)} on average`, b.length && `In groups: ${mean(b).toFixed(1)} on average`].filter(Boolean).join('. ') + '. ' + (a.length && b.length ? (mean(b) > mean(a) ? 'The digits weren’t easier. The packaging was.' : 'Grouping hasn’t helped yet. A few more rounds will even out the luck.') : 'Now try the other way.');
      };
      root.append(controls(seg({ label: 'Show the digits', options: [['run', 'In one run'], ['grp', 'In groups of three']], value: 'run', onchange: (v) => { if (busy) return; grouped = v === 'grp'; screen.textContent = 'Ready?'; code = ''; input.disabled = true; } }), btn('Show the digits', start, 'primary')), stage(screen), h('form.inline', { onsubmit: check }, input, h('button.btn', { type: 'submit' }, 'Check')), msg, res);
    }
  };

  /* ---------- Serial position ---------- */
  D.serial = {
    title: 'Which words survive?',
    intro: 'Twelve words will appear, one every second and a half. When they’ve finished, type as many as you can in any order. Repeat it a few times and the curve appears.',
    mount(root) {
      const pool = ['candle', 'river', 'button', 'garden', 'ticket', 'window', 'pepper', 'blanket', 'anchor', 'violin', 'ladder', 'cactus', 'mirror', 'basket', 'planet', 'hammer', 'island', 'pillow', 'rocket', 'lemon', 'tunnel', 'feather', 'bottle', 'castle', 'magnet', 'pencil', 'orchid', 'saddle', 'teapot', 'walnut', 'zipper', 'compass', 'meadow', 'ribbon', 'lantern', 'biscuit'];
      const hits = Array(12).fill(0); let rounds = 0, words = [], busy = false;
      const screen = h('div.digits', { 'aria-live': 'assertive' }, 'Ready?'), msg = say(), chart = h('div.chart'), listEl = h('p.readout');
      const area = h('textarea.input', { rows: 3, disabled: true, 'aria-label': 'Words you remember', placeholder: 'Type the words here' });
      const plot = () => {
        const s = board(480, 230, rounds ? 'Share of rounds each position was remembered: ' + hits.map((v, i) => `${i + 1}: ${Math.round(v / rounds * 100)}%`).join(', ') : 'No rounds yet');
        s.append(sv('path', { d: 'M10 190H470', class: 'axis' }));
        hits.forEach((v, i) => { const H = rounds ? v / rounds * 170 : 0, x = 14 + i * 38; s.append(sv('rect', { x, y: 190 - Math.max(H, 3), width: 28, height: Math.max(H, 3), class: i < 2 || i > 9 ? 'dot-b' : 'dot-a' }), sv('text', { x: x + 14, y: 208, 'text-anchor': 'middle' }, i + 1)); });
        s.append(sv('text', { x: 240, y: 227, 'text-anchor': 'middle' }, rounds ? `Position in the list, ${rounds} ${rounds === 1 ? 'round' : 'rounds'}` : 'Position in the list')); chart.replaceChildren(s);
      };
      const start = () => {
        if (busy) return; busy = true; words = shuffle(pool).slice(0, 12); area.value = ''; area.disabled = true; listEl.textContent = ''; msg.textContent = 'Just watch.';
        let i = 0; const next = () => { if (i < 12) { screen.textContent = words[i++]; setTimeout(next, 1500); } else { screen.textContent = 'Go'; area.disabled = false; area.focus(); msg.textContent = 'Any order. Spelling only has to be close to right.'; busy = false; } }; next();
      };
      const check = () => {
        if (!words.length || area.disabled) { msg.textContent = 'Press “Show the words” first.'; return; }
        const got = new Set(area.value.toLowerCase().split(/[^a-z]+/)); let n = 0; words.forEach((w, i) => { if (got.has(w) || got.has(w + 's')) { hits[i]++; n++; } }); rounds++; area.disabled = true;
        msg.textContent = `${n} of 12. ` + (rounds < 3 ? 'One round is mostly luck. Two or three more will show the pattern.' : 'Compare the orange bars at the ends with the middle.');
        listEl.textContent = 'The list was: ' + words.join(', ') + '.'; words = []; plot();
      };
      root.append(split(h('div', controls(btn('Show the words', start, 'primary')), stage(screen), area, h('div.row', { style: 'margin-top:.75rem' }, btn('Check', check)), msg, listEl), chart));
      plot();
    }
  };

  /* ---------- Zeigarnik ---------- */
  D.zeigarnik = {
    title: 'Walk away halfway',
    intro: 'Complete a couple of steps, then leave. Come back with progress shown, and again with it hidden. Which version tells you what to do?',
    mount(root) {
      const steps = ['Add your name', 'Choose a photo', 'Pick three topics', 'Invite a colleague (optional)', 'Write a first note'];
      const key = 'demo-zeigarnik'; const saved = Store.get(key, null); const done = new Set(Array.isArray(saved) ? saved : [0]); let shown = true, away = false;
      const box = h('div.setup'), msg = say();
      const draw = () => {
        const need = [0, 1, 2, 4], n = need.filter((i) => done.has(i)).length, next = need.find((i) => !done.has(i));
        const act = (label, fn, c) => btn(label, () => { fn(); draw(); (box.querySelector('.btn') || box.querySelector('input')).focus(); }, c);
        if (away) box.replaceChildren(h('h3', 'Your other work'), h('p', 'Some time passes. Emails, a meeting, lunch.'), act('Go back to setup', () => { away = false; }, 'primary'));
        else if (shown) box.replaceChildren(h('h3', n === 4 ? 'You’re all set' : `${n} of 4 steps done`), h('div.bar', { role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 4, 'aria-valuenow': n, 'aria-label': 'Setup progress' }, h('i', { style: `width:${n * 25}%` })),
          h('div', steps.map((s, i) => { const l = toggle(s, done.has(i), (v) => { v ? done.add(i) : done.delete(i); Store.set(key, [...done]); draw(); box.querySelectorAll('input')[i].focus(); }); return l; })),
          n < 4 ? h('p.small', h('strong', 'Next: '), steps[next]) : h('p.small', 'Finished without the optional step, because it really was optional.'), act('Leave for now', () => { away = true; }));
        else box.replaceChildren(h('h3', 'Setup'), h('p', 'Complete your setup to get the most out of your account.'), h('div.row', btn('Continue', () => { msg.textContent = 'Continue where? You can’t tell what’s done, what’s left or how long it takes.'; }), act('Leave for now', () => { away = true; })));
        msg.textContent = away ? 'What was left to do? If you’re not sure, that’s the point: the product should remember.' : shown ? (n === 4 ? 'The loop is closed. A good product stops asking now.' : 'You can see what’s finished, what’s next and where it ends.') : 'The state is the same as before, but it’s hidden. There’s nothing to pull you back in.';
      };
      root.append(split(stage(box), h('div', controls(seg({ label: 'Progress', options: [['on', 'Shown'], ['off', 'Hidden']], value: 'on', onchange: (v) => { shown = v === 'on'; draw(); } }), btn('Reset the steps', () => { done.clear(); done.add(0); Store.set(key, [0]); away = false; draw(); })), msg, h('p.small.muted', 'Your steps are saved. Reload the page and they’ll still be here.'))));
      draw();
    }
  };

  /* ---------- Peak-end ---------- */
  D.peakend = {
    title: 'Rewrite the memory of a trip',
    intro: 'Seven moments from booking a train journey. Move each one between awful and wonderful, and compare how it was with how it’s likely to be remembered.',
    mount(root) {
      const names = ['Search', 'Choose', 'Pay', 'Travel', 'Delay', 'Arrive', 'Goodbye'];
      const sets = { rough: ['Bad ending', [1, 2, 1, 2, 0, 1, -5]], rescue: ['Same trip, better ending', [1, 2, 1, 2, 0, 1, 4]], flat: ['Pleasant, never special', [1, 1, 1, 1, 1, 1, 1]], hard: ['Terrible delay, kind recovery', [1, 1, 0, 1, -5, 3, 4]] };
      let v = sets.rough[1].slice();
      const chart = h('div.chart'), out = h('div.versus-num'), msg = say();
      const inputs = names.map((n, i) => { const r = range({ label: n, min: -5, max: 5, value: v[i], format: (x) => (x > 0 ? '+' : '') + x, oninput: (x) => { v[i] = x; draw(); } }); return r; });
      const draw = () => {
        const s = board(640, 285, 'Emotional journey: ' + names.map((n, i) => `${n} ${v[i]}`).join(', ')), X = (i) => 40 + i * 93, Y = (x) => 115 - x * 18;
        const peak = v.slice(0, -1).reduce((b, x, i) => Math.abs(x) > Math.abs(v[b]) ? i : b, 0), end = v[6];
        const pk = Math.abs(end) > Math.abs(v[peak]) ? 6 : peak;
        s.append(sv('path', { d: 'M20 115H620', class: 'axis' }), sv('path', { d: v.map((x, i) => (i ? 'L' : 'M') + X(i) + ' ' + Y(x)).join(''), class: 'journey' }));
        v.forEach((x, i) => s.append(sv('circle', { cx: X(i), cy: Y(x), r: i === pk || i === 6 ? 12 : 6, class: i === pk || i === 6 ? 'dot-b' : 'dot-a' }), sv('text', { x: X(i), y: 272, 'text-anchor': 'middle' }, names[i])));
        const tag = (i, t) => s.append(sv('text', { x: Math.min(X(i), 590), y: Y(v[i]) + (v[i] < 0 ? 30 : -20), 'text-anchor': 'middle', class: 'tag' }, t));
        if (pk === 6) tag(6, 'Peak and end'); else { tag(pk, 'Peak'); tag(6, 'End'); }
        chart.replaceChildren(s);
        const avg = mean(v), mem = (v[pk] + end) / 2, f = (x) => (x > 0 ? '+' : '') + x.toFixed(1), g = mem - avg;
        out.replaceChildren(h('p', h('b', f(avg)), 'The average moment'), h('p', h('b', f(mem)), 'The likely memory, from peak and end'));
        msg.textContent = Math.abs(g) < .6 ? 'Lived and remembered experience match. Nothing sticks out enough to bend the memory.' : g > 0 ? 'It will be remembered as better than it was. The strongest moments are doing the talking.' : 'It will be remembered as worse than it was. Most of it was fine, and hardly anyone will mention that.';
      };
      root.append(controls(seg({ label: 'Start from', options: Object.entries(sets).map(([k, x]) => [k, x[0]]), value: 'rough', onchange: (k) => { v = sets[k][1].slice(); inputs.forEach((r, i) => { r.input.value = v[i]; r.querySelector('output').textContent = (v[i] > 0 ? '+' : '') + v[i]; }); draw(); } })), chart, out, msg, h('div.sliders', inputs), h('p.small.muted', 'Taking the mean of peak and end is a simplification used in the research. Real memories are less tidy.'));
      draw();
    }
  };

  /* ---------- Postel ---------- */
  D.postel = {
    title: 'Try to confuse the form',
    intro: 'Type a phone number and a date any way you like: with spaces, dashes, brackets or words. Then switch to the strict version and try the same thing.',
    mount(root) {
      let strict = false;
      const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
      const nice = (y, m, d) => { const x = new Date(y, m, d); return x.getMonth() === m && x.getDate() === d ? x.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : null; };
      const phone = (s) => { if (!s.trim()) return null; if (strict) return /^\d{10}$/.test(s) ? { ok: s } : { err: 'Invalid format.' };
        if (/[a-z]{3,}/i.test(s.replace(/(tel|phone|mobile)/ig, ''))) return { err: 'That looks like words. We’re expecting a phone number, such as 98765 43210.' };
        const d = s.replace(/\D/g, ''); const n = d.length === 12 && d.startsWith('91') ? d.slice(2) : d.length === 13 && d.startsWith('091') ? d.slice(3) : d.length === 14 && d.startsWith('0091') ? d.slice(4) : d.length === 11 && d[0] === '0' ? d.slice(1) : d;
        return n.length === 10 ? { ok: `+91 ${n.slice(0, 5)} ${n.slice(5)}` } : { err: `That has ${n.length} ${n.length === 1 ? 'digit' : 'digits'}. An Indian mobile number has 10. Is something ${n.length < 10 ? 'missing' : 'extra'}?` }; };
      const date = (raw) => { const s = raw.trim().toLowerCase(); if (!s) return null; const now = new Date(), Y = now.getFullYear();
        if (strict) return /^\d{4}-\d{2}-\d{2}$/.test(raw) && nice(+raw.slice(0, 4), +raw.slice(5, 7) - 1, +raw.slice(8)) ? { ok: raw } : { err: 'Invalid format.' };
        const rel = { today: 0, tomorrow: 1, yesterday: -1 }[s]; const done = (y, m, d) => { const t = nice(y, m, d); return t ? { ok: t } : { err: 'That date doesn’t exist. Check the day and the month.' }; };
        if (rel != null) return done(...((x) => [x.getFullYear(), x.getMonth(), x.getDate()])(new Date(Y, now.getMonth(), now.getDate() + rel)));
        const yr = (y) => y == null ? Y : y.length === 2 ? 2000 + +y : +y; let m;
        if ((m = s.match(/^(\d{4})[-/. ](\d{1,2})[-/. ](\d{1,2})$/))) return done(+m[1], m[2] - 1, +m[3]);
        const mi = months.findIndex((x) => { const w = (s.match(/[a-z]{3,}/g) || []).find((w) => x.startsWith(w)); return !!w; });
        if (mi >= 0) { const nums = s.match(/\d+/g) || []; const y = nums.find((x) => x.length === 4), d = nums.find((x) => x.length <= 2); const y2 = !y && nums.filter((x) => x.length <= 2)[1]; return d ? done(yr(y || y2 || null), mi, +d) : { err: 'We found the month. Which day?' }; }
        if ((m = s.match(/^(\d{1,2})[-/. ](\d{1,2})(?:[-/. ](\d{2}|\d{4}))?$/))) { const a = +m[1], b = +m[2], y = yr(m[3]); if (a > 12) return done(y, b - 1, a); if (b > 12) return done(y, a - 1, b); if (a === b) return done(y, b - 1, a); const o = [nice(y, b - 1, a), nice(y, a - 1, b)]; return o[0] && o[1] ? { ask: o } : { err: 'That date doesn’t exist. Check the day and the month.' }; }
        return { err: 'We couldn’t read that as a date. Try “6 March” or “6/3/2027”.' }; };
      const field = (label, parse, tries) => {
        const id = U.id('pf'), out = h('div.understood', { id, role: 'status' }), input = h('input.input', { autocomplete: 'off', 'aria-describedby': id });
        const run = () => { const r = parse(input.value); out.className = 'understood' + (r && r.err ? ' err' : '');
          out.replaceChildren(...(!r ? [h('span.muted', strict ? '' : 'We’ll show you how we read it.')] : r.ok ? [icon('check'), h('span', strict ? 'Accepted' : 'Understood as ' + r.ok)] : r.ask ? [h('span', 'Which did you mean?'), h('div.row', r.ask.map((t) => btn(t, () => { out.replaceChildren(icon('check'), h('span', 'Understood as ' + t)); })))] : [icon('warn'), h('span', r.err)])); };
        input.addEventListener('input', run);
        const el = h('div.pf', h('label.field', h('span', label), input), out, h('div.row.tries', h('span.small.muted', 'Try:'), tries.map((t) => h('button.chip', { type: 'button', onclick: () => { input.value = t; run(); } }, t))));
        el.run = run; run(); return el;
      };
      const fs = [field('Phone number', phone, ['98765 43210', '+91-9876543210', '(098765) 43210', '98765']), field('Date', date, ['6 March 2027', 'tomorrow', '03/04/2027', '31 feb'])];
      const msg = say();
      const talk = () => { msg.textContent = strict ? 'The strict form only takes ten bare digits, and dates as YYYY-MM-DD. It doesn’t say so, of course.' : 'The forgiving form accepts what it can, shows how it understood you, and asks when there are two honest readings.'; };
      root.append(controls(seg({ label: 'The form is', options: [['f', 'Forgiving'], ['s', 'Strict']], value: 'f', onchange: (v) => { strict = v === 's'; fs.forEach((f) => f.run()); talk(); } })), msg, split(fs[0], fs[1]));
      talk();
    }
  };

  /* ---------- Pareto ---------- */
  D.pareto = {
    title: 'You have time for three fixes',
    intro: 'Ten usability issues from an imaginary shop, with the number of support contacts each one causes in a month. Choose three to fix and see how much trouble goes away.',
    mount(root) {
      const issues = [['Footer links hard to read', 6], ['Discount code rejected without a reason', 212], ['Slow product photos', 38], ['No order confirmation email', 164], ['Size guide opens in a new tab', 14], ['Search ignores typos', 57], ['Can’t edit address after ordering', 71], ['Icons not aligned in the menu', 3], ['Wishlist needs an account', 22], ['Old logo in the app', 2]];
      const total = issues.reduce((a, i) => a + i[1], 0); const pick = new Set(); let sorted = false;
      const listEl = h('div.bars', { role: 'group', 'aria-label': 'Issues' }), msg = say();
      const draw = (focus) => {
        const o = sorted ? issues.slice().sort((a, b) => b[1] - a[1]) : issues; let run = 0;
        listEl.replaceChildren(...o.map((i) => { run += i[1]; const on = pick.has(i[0]);
          return h('label.barrow', { class: on ? 'on' : '' }, h('input', { type: 'checkbox', checked: on, disabled: !on && pick.size >= 3, 'data-k': i[0], onchange: () => { on ? pick.delete(i[0]) : pick.add(i[0]); draw(i[0]); } }), h('span.bl', i[0]), h('span.bt', { 'aria-hidden': 'true' }, h('i', { style: `width:${Math.max(1, i[1] / 212 * 100)}%` })), h('span.bn', i[1], h('span.sr', ' contacts')), sorted && h('span.bc', `${Math.round(run / total * 100)}% so far`)); }));
        if (focus) listEl.querySelector(`[data-k="${focus}"]`).focus();
        const got = [...pick].reduce((a, k) => a + issues.find((i) => i[0] === k)[1], 0), pc = Math.round(got / total * 100);
        msg.textContent = !pick.size ? `${total} contacts a month. Choose up to three issues.` : `${pick.size} of 3 chosen. Contacts would fall by ${got}, or ${pc}%.` + (pick.size === 3 ? (pc >= 75 ? ' That’s the best three. Seven issues remain, and most of the trouble is gone.' : pc >= 45 ? ' Good, though a different three would do more. Sort the list to check.' : ' Useful work, but hardly anyone would notice. Sort the list and try again.') : '');
      };
      root.append(controls(toggle('Sort by contacts and add up the share', false, (v) => { sorted = v; draw(); }), btn('Clear choices', () => { pick.clear(); draw(); })), msg, listEl, h('p.small.muted', 'Sample data. In real work, also weigh severity: an issue with few contacts can still lock someone out entirely.'));
      draw();
    }
  };

  /* ================= Heuristics: the same task, broken and fixed ================= */
  const flip = (build, notes) => (root) => {
    const area = h('div'), msg = say(); let gen = 0;
    const show = (good) => { gen++; const g = gen; area.replaceChildren(); msg.textContent = notes[good ? 1 : 0]; build(area, good, (t) => { if (g === gen) msg.textContent = t; }, () => g === gen); };
    root.append(split(h('div', stage(area)), h('div', controls(seg({ label: 'Version', options: [['bad', 'With the violation'], ['good', 'Fixed']], value: 'bad', onchange: (v) => show(v === 'good') })), msg)));
    show(false);
  };

  D.h1 = { title: 'Upload a file', intro: 'Start the upload in each version. Both take exactly the same time.',
    mount: flip((a, good, say, alive) => {
      const bar = h('i', { style: 'width:0' }), st = h('p', { role: 'status' }, 'site-visit.pdf, 8 MB');
      const b = btn('Upload', () => {
        if (b.dataset.on) { say('Pressed again. In a real product, that might be a second upload.'); return; }
        b.dataset.on = 1; let p = 0; if (good) { b.disabled = true; }
        const tick = setInterval(() => { if (!alive()) return clearInterval(tick); p += 5; if (good) { bar.style.width = p + '%'; if (p % 25 === 0) st.textContent = `Uploading, ${p}%`; } if (p >= 100) { clearInterval(tick); delete b.dataset.on; if (good) { st.textContent = 'site-visit.pdf uploaded'; b.disabled = false; b.textContent = 'Upload another'; say('You always knew where you stood, including the end.'); } else say('It finished a moment ago. Did you notice? Nothing told you.'); } }, 200);
      }, 'primary');
      a.append(h('div.stack', h('h3', 'Attach a document'), st, good && h('div.bar', { 'aria-hidden': 'true' }, bar), b));
    }, ['Press “Upload” and wait. Is it working?', 'The same upload, with its state visible throughout.']) };

  D.h2 = { title: 'Choose where the money comes from', intro: 'The same form in the system’s language and in the customer’s.',
    mount: flip((a, good, say) => {
      const o = good ? ['Pay from', ['Everyday account, ending 4417', 'Savings, ending 0932'], 'When', ['Today', 'On a date'], 'Send money'] : ['Debit instrument', ['CASA-INR-4417-ACT', 'SB-INR-0932-ACT'], 'Value date mode', ['T+0', 'FWD-DT'], 'Execute mandate'];
      const sel = (l, x) => h('label.field', h('span', l), h('select.input', x.map((t) => h('option', t))));
      a.append(h('div.stack', sel(o[0], o[1]), sel(o[2], o[3]), btn(o[4], () => say(good ? 'You could act without decoding anything.' : 'You’ve executed a mandate. Are you sure what that means?'), 'primary')));
    }, ['Which account is your savings account? What is T+0?', 'Same options, same data. Only the words have changed.']) };

  D.h3 = { title: 'Delete the wrong message', intro: 'Delete any message, then try to get it back.',
    mount: flip((a, good, say) => {
      const listEl = h('ul.mail'), bar = h('div.undo', { role: 'status' }); let items = ['Lease agreement, signed copy', 'Lunch on Friday?', 'Your parcel is on its way'];
      const draw = () => listEl.replaceChildren(...items.map((t) => h('li', h('span', t), h('button.btn', { type: 'button', 'aria-label': 'Delete ' + t, onclick: () => { const i = items.indexOf(t), before = items.slice(); items.splice(i, 1); draw(); if (good) { const u = btn('Undo', () => { items = before; draw(); bar.replaceChildren(); say('Restored. The mistake cost you one click.'); listEl.querySelector('button').focus(); }); bar.replaceChildren(h('span', 'Message deleted.'), u); u.focus(); say('It’s gone, but not for good.'); } else say(`“${t}” is gone. There’s no undo, no bin and no way back.`); } }, 'Delete'))));
      draw(); a.append(listEl, bar);
    }, ['Delete a message. Imagine it was the lease.', 'No “Are you sure?” is needed when there’s a way back.']) };

  D.h4 = { title: 'Save three things in a row', intro: 'Three dialogs from the same product. Save in each one as quickly as you can.',
    mount: flip((a, good, say) => {
      const v = good ? [['Edit profile', 'Cancel', 'Save'], ['Edit address', 'Cancel', 'Save'], ['Edit alerts', 'Cancel', 'Save']] : [['Edit profile', 'Cancel', 'Save'], ['Edit address', 'Apply', 'Dismiss', 1], ['Edit alerts', 'Go back', 'Commit']];
      let i = 0, wrong = 0; const box = h('div.stack');
      const draw = (f) => { if (i > 2) { box.replaceChildren(h('h3', 'All saved'), btn('Again', () => { i = 0; wrong = 0; draw(1); })); say(good ? `Three saves, ${wrong} wrong. After the first one, you didn’t need to read.` : `Three saves, ${wrong} wrong. You had to read every button, every time.`); box.querySelector('button').focus(); return; }
        const [t, l, r, swap] = v[i], ok = swap ? l : r; const mk = (x, c) => btn(x, () => { if (x === ok) { i++; draw(1); } else { wrong++; say(`“${x}” discards your changes.`); } }, c);
        box.replaceChildren(h('p.small.muted', `Dialog ${i + 1} of 3`), h('h3', t), h('div.row', mk(l), mk(r, 'primary'))); if (f) box.querySelector('button').focus(); };
      draw(); a.append(box);
    }, ['Save, Apply or Commit? And which side is it on?', 'One word, one place, one style.']) };

  D.h5 = { title: 'Pick a stay', intro: 'Try to choose dates that make no sense.',
    mount: flip((a, good, say) => {
      const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), t = new Date(), plus = (d, n) => iso(new Date(new Date(d + 'T12:00').getTime() + n * 864e5));
      const today = iso(t), i1 = h('input.input', { type: 'date' }), i2 = h('input.input', { type: 'date' });
      if (good) { i1.min = today; i1.value = plus(today, 7); i2.min = plus(i1.value, 1); i2.value = plus(i1.value, 2); i1.addEventListener('change', () => { if (!i1.value) return; i2.min = plus(i1.value, 1); if (i2.value <= i1.value) { i2.value = plus(i1.value, 1); say('Check-out moved to the next day, because it can’t come before check-in.'); } }); }
      a.append(h('div.stack', h('label.field', h('span', 'Check in'), i1), h('label.field', h('span', 'Check out'), i2), good && h('p.small.muted', 'At least one night. Two nights is already filled in.'),
        btn('Search', () => { if (!i1.value || !i2.value) return say(good ? 'Choose both dates to search.' : 'Error 412.'); if (i1.value < today || i2.value <= i1.value) { if (good) say('Those dates don’t work. Check-in must be today or later, and check-out must come after it.'); else { i1.value = i2.value = ''; say('Invalid range. The form has been cleared. Please start again.'); } } else say(good ? 'Nothing went wrong, because it was hard to go wrong.' : 'Lucky. Now try checking out before you check in.'); }, 'primary')));
    }, ['Try a check-out before the check-in.', 'The calendar only offers dates that can work, and starts with a sensible guess.']) };

  D.h6 = { title: 'Reopen yesterday’s report', intro: 'You worked on a file yesterday, called something like “north region”. Open it.',
    mount: flip((a, good, say) => {
      if (good) a.append(h('div.stack', h('h3', 'Open a file'), h('p.label', 'Recent'), ['Q3 North Region v2', 'Budget draft', 'Hiring plan'].map((t, i) => h('button.dish', { type: 'button', style: 'width:100%', onclick: () => say(i ? 'A different file, but you can see that. The one you want is in the same list.' : 'You recognised it. You could never have recalled “Q3” and “v2”.') }, t, h('span.small.muted', { style: 'display:block' }, ['Yesterday', 'Monday', 'Last week'][i])))));
      else { const i = h('input.input'); a.append(h('form.stack', { onsubmit: (e) => { e.preventDefault(); say(/^q3 north region v2$/i.test(i.value.trim()) ? 'Correct! Now, how did you know that?' : `No file called “${i.value || ' '}”. Names must match exactly.`); } }, h('h3', 'Open a file'), h('label.field', h('span', 'Exact file name'), i), h('button.btn.primary', { type: 'submit' }, 'Open'))); }
    }, ['Do you remember the exact name?', 'Now you only need to recognise it.']) };

  D.h7 = { title: 'Archive eight messages', intro: 'Do the same chore as a newcomer would, and as somebody who does it every day.',
    mount: flip((a, good, say) => {
      let left = Array.from({ length: 8 }, (_, i) => `Newsletter ${i + 1}`), clicks = 0, sel = new Set(); const box = h('div');
      const fin = () => say(left.length ? `${clicks} ${clicks === 1 ? 'action' : 'actions'} so far, ${left.length} messages left.` : `Done in ${clicks} actions.${good ? ' The single buttons are still there for anyone who prefers them.' : ' Now picture two hundred.'}`);
      const draw = () => { box.replaceChildren(good && left.length ? h('div.row', { style: 'margin-bottom:.75rem' }, toggle('Select all', sel.size === left.length, (v) => { clicks++; sel = new Set(v ? left : []); draw(); box.querySelector('input').focus(); fin(); }), h('button.btn.primary', { type: 'button', disabled: !sel.size, onclick: arch }, `Archive ${sel.size || ''}`, h('kbd', 'E'))) : '',
        h('ul.mail.tight', left.map((t) => h('li', good ? toggle(t, sel.has(t), (v) => { clicks++; v ? sel.add(t) : sel.delete(t); draw(); fin(); }) : h('span', t), h('button.btn', { type: 'button', 'aria-label': 'Archive ' + t, onclick: () => { clicks++; left = left.filter((x) => x !== t); sel.delete(t); draw(); fin(); (box.querySelector('.mail button') || again).focus(); } }, 'Archive')))), left.length ? '' : again); };
      const arch = () => { if (!sel.size) return; clicks++; left = left.filter((x) => !sel.has(x)); sel.clear(); draw(); fin(); (box.querySelector('input') || again).focus(); };
      const again = btn('Start over', () => { left = Array.from({ length: 8 }, (_, i) => `Newsletter ${i + 1}`); clicks = 0; draw(); fin(); });
      if (good) box.addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 'e' && !e.metaKey && !e.ctrlKey) { e.preventDefault(); arch(); } });
      draw(); a.append(box);
    }, ['One at a time is the only way.', 'Select all, then press Archive, or the E key. The slow way still works.']) };

  D.h8 = { title: 'Find the price', intro: 'What does the 09:15 cost, in total? Find it in each version.',
    mount: flip((a, good, say) => {
      const opts = h('div.row', { style: 'margin-top:1rem' }, ['₹4,199', '₹5,349', '₹6,999'].map((p) => btn(p, () => say(p === '₹5,349' ? (good ? 'Right, and it took one look.' : 'Right, but how long did that take?') : `${p} is ${p === '₹4,199' ? 'the fare before fees' : 'the crossed-out “old” price'}. Look again.`))));
      a.append(good ? h('div.fare', h('div', h('b', '09:15 to 11:40'), h('p.small.muted', 'Direct, 2 h 25 min')), h('div', h('b', '₹5,349'), h('p.small.muted', 'Total, with one bag')))
        : h('div.fare.noisy', h('span', 'BEST DEAL!'), h('span', 'Only 3 left'), h('b', '09:15 to 11:40'), h('span', 'Offer ends 04:59'), h('s', '₹6,999'), h('strong', '₹4,199*'), h('span', 'You save 40%'), h('em', '*plus fees, incl. bag ₹5,349'), h('span', '12 people are looking'), h('span', 'Earn 210 points')), h('p.label', { style: 'margin-top:1.5rem' }, 'The total is'), opts);
    }, ['Everything here wanted your attention.', 'The same flight, with only what’s needed to decide.']) };

  D.h9 = { title: 'A payment that fails', intro: 'Press “Pay” and see how much the message helps you.',
    mount: flip((a, good, say) => {
      const i = h('input.input', { inputmode: 'numeric' }); i.value = '4000 0000 0000 0002'; const err = h('div', { id: 'pay-err', role: 'alert' });
      const pay = btn('Pay ₹1,250', () => {
        if (good) { i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', 'pay-err'); err.className = 'errbox'; err.replaceChildren(icon('warn'), h('div', h('p', h('strong', 'Your bank declined this card.')), h('p', 'You haven’t been charged. This often means the card is blocked for online use.'), h('div.row', { style: 'margin-top:.75rem' }, btn('Use a different card', () => { i.value = ''; i.removeAttribute('aria-invalid'); err.replaceChildren(); err.className = ''; i.focus(); say('It said what happened, whether money moved, and what to do.'); })))); }
        else { i.value = ''; err.className = 'errbox'; err.replaceChildren(h('p', 'Error: transaction failed (code 05). Please try again.')); say('Were you charged? What is code 05? And your card number has been wiped.'); }
      }, 'primary');
      a.append(h('div.stack', h('label.field', h('span', 'Card number (sample)'), i), err, pay));
    }, ['Press “Pay”. This sample card will be declined.', 'The same failure, explained.']) };

  D.h10 = { title: 'Get help with a tax field', intro: 'You’ve reached a field you don’t understand. Look for help in each version.',
    mount: flip((a, good, say) => {
      const help = h('div'); const b = h('button.btn', { type: 'button', 'aria-expanded': 'false', onclick: () => {
        const open = !help.firstChild; b.setAttribute('aria-expanded', open); if (!open) return help.replaceChildren();
        help.replaceChildren(good ? h('div.tip', h('p', 'The number that identifies your business for GST. It has 15 characters and starts with your state code.'), h('p', h('strong', 'Where to find it: '), 'on your registration certificate, or at the top of any invoice you’ve issued.'), h('p', h('strong', 'Not registered? '), 'Leave this empty.'))
          : h('div.tip', h('ol', { style: 'padding-left:1.4em' }, ['Foreword', 'About this manual', 'System requirements', 'Module overview', 'Appendix C: Field definitions (p. 61)'].map((t) => h('li', t)))));
        say(good ? 'Three short answers, in the place where the question came up.' : 'It’s in there somewhere. Page 61, perhaps.'); } }, good ? 'What is this?' : 'User manual');
      a.append(h('div.stack', h('label.field', h('span', good ? 'GST number (GSTIN), if you have one' : 'GSTIN'), h('input.input')), b, help));
    }, ['What goes in this box? Open the help.', 'Help that answers the question you actually have.']) };
})();
