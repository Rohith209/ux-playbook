/* Small DOM helpers shared by every other script. */
(function () {
  'use strict';
  const U = {};

  /** h('button.btn.primary', { type: 'button', onclick: fn }, 'Text', node, [nodes]) */
  U.h = function (tag, attrs, ...kids) {
    const parts = tag.split('.');
    const el = document.createElement(parts[0] || 'div');
    if (parts.length > 1) el.className = parts.slice(1).join(' ');
    if (attrs != null && (typeof attrs !== 'object' || attrs instanceof Node || Array.isArray(attrs))) { kids.unshift(attrs); attrs = null; }
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'html') el.innerHTML = v;                       // trusted, authored strings only
      else if (k === 'class') el.className += ' ' + v;
      else if (k === 'value' || k === 'checked' || k === 'disabled') el[k] = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    kids.flat(Infinity).forEach((kid) => { if (kid != null && kid !== false) el.append(kid); });
    return el;
  };

  U.svg = function (inner, box) {
    const d = document.createElement('div');
    d.innerHTML = `<svg viewBox="${box || '0 0 24 24'}" aria-hidden="true" focusable="false">${inner}</svg>`;
    return d.firstChild;
  };

  const line = (d) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ICONS = {
    search: line('M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5 21 21'),
    list: line('M4 7h16M4 12h16M4 17h10'),
    close: line('M5 5l14 14M19 5 5 19'),
    plus: line('M12 4v16M4 12h16'),
    check: line('M4 13l5 5L20 6'),
    cross: line('M6 6l12 12M18 6 6 18'),
    warn: line('M12 4 2.8 20h18.4L12 4ZM12 10v5M12 17.6v.1'),
    sun: line('M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19'),
    moon: line('M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z'),
    clipboard: line('M8 5H5v16h14V5h-3M8 3h8v4H8V3ZM8 13l3 3 5-5')
  };
  U.icon = (name) => U.svg(ICONS[name]);

  let uid = 0;
  U.id = (p) => `${p || 'u'}-${++uid}`;

  /** Labelled slider with a live value. The explicit "for" matters: <output> is labelable too. */
  U.range = function ({ label, min, max, step, value, format, oninput }) {
    const fmt = format || String;
    const out = U.h('output', fmt(value));
    const id = U.id('range');
    const input = U.h('input', { id, type: 'range', min, max, step: step || 1, 'aria-valuetext': fmt(value) });
    input.value = value;
    input.addEventListener('input', () => {
      out.textContent = fmt(+input.value);
      input.setAttribute('aria-valuetext', fmt(+input.value));
      oninput(+input.value);
    });
    const el = U.h('label.range', { for: id }, U.h('span.range-top', U.h('span', label), out), input);
    el.input = input;
    return el;
  };

  /** Segmented radio group. options: [[value, label], ...] */
  U.seg = function ({ label, options, value, onchange, hideLabel }) {
    const name = U.id('seg');
    return U.h('fieldset', U.h('legend', { class: hideLabel ? 'sr' : 'label' }, label),
      U.h('div.seg', options.map(([v, text]) => U.h('label',
        U.h('input', { type: 'radio', name, value: v, checked: v === value, onchange: () => onchange(v) }),
        U.h('span', text)))));
  };

  U.toggle = (label, checked, onchange) => U.h('label.switch',
    U.h('input', { type: 'checkbox', checked, onchange: (e) => onchange(e.target.checked) }), U.h('span', label));

  U.btn = (label, onclick, cls) => U.h('button.btn', { type: 'button', class: cls || '', onclick }, label);

  U.shuffle = function (a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  U.calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  U.secs = (ms) => (ms / 1000).toFixed(2) + ' s';
  U.root = () => document.body.dataset.root || '';
  U.url = (item) => U.root() + 'laws/' + item.id + '.html';
  U.chapterUrl = (c) => U.root() + 'chapters/' + c.file;

  /* Lookups over the content registry */
  U.items = (c) => c.id === 'usability-heuristics' ? UXP.heuristics : UXP.principles.filter((p) => p.chapter === c.id);
  U.all = () => UXP.principles.concat(UXP.heuristics);
  U.find = (id) => U.all().find((x) => x.id === id);
  U.chapterOf = (item) => UXP.chapters.find((c) => c.id === (item.chapter || 'usability-heuristics'));
  U.name = (item) => item.short || item.title;

  window.U = U;
})();
