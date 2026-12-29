// Regenerates the thin HTML shells from the content registry. Run after adding or renaming a principle:
//   node tools/build-pages.mjs
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const content = readdirSync(join(root, 'js/content')).filter((f) => f.endsWith('.js')).sort();
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(readFileSync(join(root, 'js/content.js'), 'utf8'), ctx);
ctx.UXP = ctx.window.UXP;
content.forEach((f) => vm.runInContext(readFileSync(join(root, 'js/content', f), 'utf8'), ctx));
const { chapters, principles, heuristics } = ctx.UXP;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const scripts = ['utils', 'content', ...content.map((f) => 'content/' + f.replace('.js', '')), 'progress', 'navigation', 'figures', 'interactions'];

function shell({ file, page, id = '', title, description }) {
  const up = '../'.repeat(file.split('/').length - 1);
  const js = [...scripts, ...(page === 'audit' ? ['audit'] : []), 'app'];
  writeFileSync(join(root, file), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="icon" href="${up}assets/favicon.svg" type="image/svg+xml">
<script>try{var t=JSON.parse(localStorage.getItem('uxp:theme'))}catch(e){}document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')</script>
<link rel="stylesheet" href="${up}css/tokens.css">
<link rel="stylesheet" href="${up}css/global.css">
<link rel="stylesheet" href="${up}css/components.css">
<link rel="stylesheet" href="${up}css/responsive.css">
</head>
<body data-page="${page}" data-id="${id}" data-root="${up}">
<main id="main" tabindex="-1"><noscript><h1>${esc(title)}</h1><p>${esc(description)}</p><p>This playbook needs JavaScript to show its content and demonstrations.</p></noscript></main>
${js.map((s) => `<script src="${up}js/${s}.js"></script>`).join('\n')}
</body>
</html>
`);
}

['chapters', 'laws', 'toolkit'].forEach((d) => mkdirSync(join(root, d), { recursive: true }));
shell({ file: 'index.html', page: 'home', title: 'The UX Playbook', description: 'Understand the psychology. Master the principles. Design better experiences.' });
chapters.forEach((c) => shell({ file: 'chapters/' + c.file, page: 'chapter', id: c.id, title: `${c.title}, chapter ${c.number} of The UX Playbook`, description: c.summary }));
[...principles, ...heuristics].forEach((p) => shell({ file: `laws/${p.id}.html`, page: 'law', id: p.id, title: `${p.title}, The UX Playbook`, description: p.line }));
shell({ file: 'toolkit/usability-audit.html', page: 'audit', title: 'Usability audit toolkit, The UX Playbook', description: 'Review an interface against Nielsen’s ten usability heuristics and export a ranked report.' });
console.log(`Wrote ${2 + chapters.length + principles.length + heuristics.length} pages.`);
